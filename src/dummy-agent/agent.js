const axios = require('axios');

/**
 * Dummy Agent untuk simulasi server monitoring
 * Mengirim data health metrics ke SHMS API setiap 5 detik
 * HANYA mengirim data jika server dalam mode AUTO
 */

// Konfigurasi
const API_URL = 'http://localhost:3000/api/metrics';
const SERVER_API_URL = 'http://localhost:3000/api/servers';
const INTERVAL = 5000; // 5 detik
const SERVER_ID = ''; // Akan diisi setelah server dibuat

// State untuk simulasi data yang realistis
let currentState = {
  cpu: 25,
  ram: 45,
  disk: 60,
  cpuTrend: 'stable',
  ramTrend: 'stable',
};

/**
 * Generate data CPU yang realistis
 * CPU naik-turun perlahan, sesekali spike
 */
function generateCPU() {
  const random = Math.random();

  // 5% chance untuk spike (mendekati atau melewati threshold)
  if (random < 0.05) {
    currentState.cpu = 75 + Math.random() * 20; // 75-95%
    currentState.cpuTrend = 'spike';
    console.log('⚠️  CPU Spike detected!');
    return Math.round(currentState.cpu);
  }

  // Normal fluctuation
  if (currentState.cpuTrend === 'spike') {
    // Turun perlahan setelah spike
    currentState.cpu -= 5 + Math.random() * 10;
    if (currentState.cpu < 40) {
      currentState.cpuTrend = 'stable';
    }
  } else {
    // Fluktuasi normal antara 20-60%
    const change = (Math.random() - 0.5) * 8; // -4 sampai +4
    currentState.cpu += change;
    
    // Keep dalam range normal
    if (currentState.cpu < 20) currentState.cpu = 20;
    if (currentState.cpu > 65) currentState.cpu = 65;
  }

  return Math.round(currentState.cpu);
}

/**
 * Generate data RAM yang realistis
 * RAM relatif stabil, naik perlahan
 */
function generateRAM() {
  const random = Math.random();

  // RAM biasanya stabil, naik perlahan
  // 3% chance untuk memory leak simulation (naik tinggi)
  if (random < 0.03 && currentState.ram < 80) {
    currentState.ramTrend = 'rising';
  }

  if (currentState.ramTrend === 'rising') {
    currentState.ram += 1 + Math.random() * 3; // Naik 1-4%
    
    // Jika sudah tinggi, turun drastis (simulasi restart service)
    if (currentState.ram > 88) {
      currentState.ram = 40 + Math.random() * 10;
      currentState.ramTrend = 'stable';
      console.log('🔄 RAM reset (simulated service restart)');
    }
  } else {
    // Fluktuasi kecil
    const change = (Math.random() - 0.5) * 3; // -1.5 sampai +1.5
    currentState.ram += change;
    
    // Keep dalam range
    if (currentState.ram < 40) currentState.ram = 40;
    if (currentState.ram > 70) currentState.ram = 70;
  }

  return Math.round(currentState.ram);
}

/**
 * Generate data Disk yang realistis
 * Disk jarang berubah, turun sangat perlahan
 */
function generateDisk() {
  const random = Math.random();

  // Disk turun sangat perlahan (1% chance turun)
  if (random < 0.01) {
    currentState.disk -= 0.1 + Math.random() * 0.5;
  }

  // 0.5% chance untuk cleanup (naik sedikit)
  if (random > 0.995) {
    currentState.disk += 2 + Math.random() * 5;
    console.log('🗑️  Disk cleanup performed');
  }

  // Keep dalam range
  if (currentState.disk < 5) currentState.disk = 5; // Sangat rendah
  if (currentState.disk > 80) currentState.disk = 80;

  return Math.round(currentState.disk * 10) / 10; // 1 desimal
}

/**
 * Kirim data metrics ke API (hanya jika server dalam mode AUTO)
 */
async function sendMetrics(serverId) {
  try {
    // Check server mode terlebih dahulu
    const serverResponse = await axios.get(`${SERVER_API_URL}/${serverId}`);
    const server = serverResponse.data.data;

    // Skip jika server dalam mode MANUAL
    if (server.mode === 'MANUAL') {
      console.log('⏸️  Server in MANUAL mode - skipping auto metrics');
      return;
    }

    const metrics = {
      serverId: serverId,
      cpu: generateCPU(),
      ram: generateRAM(),
      disk: generateDisk(),
    };

    const response = await axios.post(API_URL, metrics);

    // Display metrics
    const timestamp = new Date().toLocaleTimeString('id-ID');
    console.log(`[${timestamp}] 📊 Metrics sent (AUTO mode):`);
    console.log(`  CPU:  ${metrics.cpu.toString().padStart(5)}% ${metrics.cpu > 80 ? '🔴' : metrics.cpu > 60 ? '🟡' : '🟢'}`);
    console.log(`  RAM:  ${metrics.ram.toString().padStart(5)}% ${metrics.ram > 85 ? '🔴' : metrics.ram > 70 ? '🟡' : '🟢'}`);
    console.log(`  Disk: ${metrics.disk.toString().padStart(5)}% ${metrics.disk < 10 ? '🔴' : metrics.disk < 20 ? '🟡' : '🟢'}`);
    console.log('');

    if (!response.data.success) {
      console.error('API Error:', response.data.message);
    }
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.error('❌ Cannot connect to SHMS API. Make sure the server is running.');
    } else if (error.response) {
      console.error('API Error:', error.response.data.message);
    } else {
      console.error('Error:', error.message);
    }
  }
}

/**
 * Main function
 */
async function startAgent() {
  console.log('='.repeat(50));
  console.log('🤖 SHMS Dummy Agent Started');
  console.log('='.repeat(50));
  console.log(`API Endpoint: ${API_URL}`);
  console.log(`Interval: ${INTERVAL / 1000} seconds`);
  console.log('');

  // Pastikan SERVER_ID sudah diisi
  if (!SERVER_ID) {
    console.error('❌ ERROR: SERVER_ID not configured!');
    console.log('');
    console.log('Please follow these steps:');
    console.log('1. Start the SHMS server first');
    console.log('2. Create a server in MongoDB or use existing server ID');
    console.log('3. Update SERVER_ID in this file with the MongoDB ObjectId');
    console.log('');
    console.log('Example: const SERVER_ID = "6754a1b2c3d4e5f6g7h8i9j0";');
    console.log('');
    process.exit(1);
  }

  console.log(`Server ID: ${SERVER_ID}`);
  console.log('Sending metrics every 5 seconds...');
  console.log('Press Ctrl+C to stop');
  console.log('='.repeat(50));
  console.log('');

  // Kirim data pertama kali
  await sendMetrics(SERVER_ID);

  // Set interval untuk kirim data berkala
  setInterval(() => {
    sendMetrics(SERVER_ID);
  }, INTERVAL);
}

// Handle shutdown
process.on('SIGINT', () => {
  console.log('\n\n👋 Dummy agent stopped');
  process.exit(0);
});

// Start agent
startAgent();
