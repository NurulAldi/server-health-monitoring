const mongoose = require('mongoose');
require('dotenv').config();

/**
 * Script untuk membuat sample server di database
 * Jalankan: node src/scripts/create-sample-server.js
 */

const serverData = [
  {
    name: 'Web Server 01',
    ip: '192.168.1.100',
    location: 'Jakarta - Data Center A',
    status: 'online',
  },
  {
    name: 'Database Server',
    ip: '192.168.1.101',
    location: 'Jakarta - Data Center A',
    status: 'online',
  },
  {
    name: 'API Server',
    ip: '192.168.1.102',
    location: 'Surabaya - Data Center B',
    status: 'online',
  },
];

async function createSampleServers() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Import Server model
    const Server = require('../models/Server');

    // Clear existing servers (optional)
    const choice = process.argv[2];
    if (choice === '--clear') {
      await Server.deleteMany({});
      console.log('Existing servers cleared');
    }

    // Create sample servers
    const servers = await Server.insertMany(serverData);
    
    console.log('\n✅ Sample servers created successfully!\n');
    console.log('='.repeat(60));
    
    servers.forEach((server, index) => {
      console.log(`\n${index + 1}. ${server.name}`);
      console.log(`   ID: ${server._id}`);
      console.log(`   IP: ${server.ip}`);
      console.log(`   Location: ${server.location}`);
      console.log(`   Status: ${server.status}`);
    });
    
    console.log('\n' + '='.repeat(60));
    console.log('\n📝 Copy salah satu ID di atas dan paste ke SERVER_ID di file:');
    console.log('   src/dummy-agent/agent.js\n');
    console.log('Contoh:');
    console.log(`   const SERVER_ID = '${servers[0]._id}';\n`);

    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed');
    
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

createSampleServers();
