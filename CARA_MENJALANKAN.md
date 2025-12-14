# 🚀 PANDUAN MENJALANKAN PROJECT
## Server Health Monitoring System (SHMS)

---

## ⚠️ PRASYARAT

Pastikan sudah terinstall:
- ✅ Node.js (v14 atau lebih baru)
- ✅ MongoDB (Community Edition)
- ✅ Git (optional)
- ✅ Code editor (VS Code recommended)

---

## 📥 STEP 1: INSTALL DEPENDENCIES

Buka terminal di folder project, kemudian jalankan:

```bash
npm install
```

**Output yang diharapkan:**
```
added 150 packages, and audited 151 packages in 10s
```

**Jika error:**
- Pastikan Node.js sudah terinstall: `node --version`
- Pastikan npm sudah terinstall: `npm --version`
- Jalankan sebagai Administrator jika di Windows

---

## 🗄️ STEP 2: SETUP MONGODB

### Windows:

**Opsi 1: MongoDB sebagai Service**
```bash
# Start MongoDB service
net start MongoDB

# Verifikasi
mongosh
```

**Opsi 2: Manual**
```bash
# Buka terminal baru
mongod

# Terminal ini jangan ditutup selama development
```

### Linux/Mac:

```bash
# Start MongoDB
sudo systemctl start mongod

# Verifikasi status
sudo systemctl status mongod

# Test connection
mongosh
```

**Verifikasi MongoDB Berjalan:**
```bash
mongosh

# Jika berhasil, akan muncul:
# Current Mongosh Log ID: ...
# Connecting to: mongodb://127.0.0.1:27017
# ...
```

Ketik `exit` untuk keluar dari mongosh.

---

## ⚙️ STEP 3: KONFIGURASI ENVIRONMENT

File `.env` sudah dibuat secara otomatis. Anda perlu mengubah email configuration.

**Edit file `.env`:**

```env
# MongoDB Configuration (sudah benar, jangan diubah)
MONGODB_URI=mongodb://localhost:27017/shms_db

# Server Configuration (sudah benar, jangan diubah)
PORT=3000

# ⚠️ UBAH BAGIAN INI dengan email Anda
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com          # ← UBAH INI
EMAIL_PASSWORD=your-app-password         # ← UBAH INI
EMAIL_FROM=SHMS Alert <your-email@gmail.com>  # ← UBAH INI
EMAIL_TO=admin@example.com              # ← UBAH INI (email penerima alert)

# Threshold Configuration (opsional, bisa diubah nanti)
THRESHOLD_CPU=80
THRESHOLD_RAM=85
THRESHOLD_DISK=10
```

### 📧 Cara Mendapatkan Gmail App Password:

1. Buka https://myaccount.google.com/
2. Pilih **Security** di menu kiri
3. Di bagian "How you sign in to Google", aktifkan **2-Step Verification**
4. Setelah aktif, cari **App passwords**
5. Pilih "Mail" dan "Other (Custom name)" → Ketik "SHMS"
6. Klik **Generate**
7. Copy password 16 karakter yang muncul
8. Paste ke `EMAIL_PASSWORD` di file `.env`

**⚠️ PENTING:**
- Jangan gunakan password login Gmail biasa
- HARUS menggunakan App Password
- Jangan share App Password ke orang lain

**Jika tidak ingin setup email sekarang:**
- Email alert akan gagal kirim tapi system tetap berjalan
- Alert tetap tersimpan di database
- Socket.io tetap berfungsi

---

## 🗃️ STEP 4: SETUP DATABASE & CREATE SERVER

Jalankan script untuk membuat sample server:

```bash
npm run setup
```

**Output yang diharapkan:**
```
Connected to MongoDB
✅ Sample servers created successfully!

============================================================

1. Web Server 01
   ID: 675abc123def456789012345
   IP: 192.168.1.100
   Location: Jakarta - Data Center A
   Status: online

2. Database Server
   ID: 675abc123def456789012346
   IP: 192.168.1.101
   Location: Jakarta - Data Center A
   Status: online

3. API Server
   ID: 675abc123def456789012347
   IP: 192.168.1.102
   Location: Surabaya - Data Center B
   Status: online

============================================================

📝 Copy salah satu ID di atas dan paste ke SERVER_ID di file:
   src/dummy-agent/agent.js

Contoh:
   const SERVER_ID = '675abc123def456789012345';
```

**⚠️ PENTING: Copy salah satu ID di atas!**

---

## 🤖 STEP 5: KONFIGURASI DUMMY AGENT

Buka file `src/dummy-agent/agent.js`

**Cari baris ke-9:**
```javascript
const SERVER_ID = ''; // ← MASIH KOSONG
```

**Ubah menjadi:**
```javascript
const SERVER_ID = '675abc123def456789012345'; // ← PASTE ID dari step 4
```

**⚠️ Ganti dengan ID yang sebenarnya dari output step 4!**

**Save file!**

---

## ▶️ STEP 6: JALANKAN SHMS SERVER

Buka terminal di folder project:

```bash
npm start
```

**Output yang diharapkan:**
```
Connected to MongoDB
MongoDB Connected: localhost
Database Name: shms_db
Email server is ready to send messages
Socket.io initialized
==================================================
🚀 Server Health Monitoring System Started
==================================================
📡 HTTP Server: http://localhost:3000
🔌 Socket.io: ws://localhost:3000
📊 MongoDB: Connected
✉️  Email Service: Configured
==================================================
Ready to receive metrics from agents...
```

**Jika muncul error:**

❌ **"Error connecting to MongoDB"**
- MongoDB tidak running
- Jalankan: `net start MongoDB` (Windows) atau `sudo systemctl start mongod` (Linux)

❌ **"Email server connection failed"**
- Email config salah di .env
- Atau biarkan saja, system tetap berjalan tanpa email

❌ **"Port 3000 already in use"**
- Ada aplikasi lain di port 3000
- Ubah PORT di .env ke 3001 atau lainnya

**✅ Jika berhasil, biarkan terminal ini tetap terbuka!**

---

## 🤖 STEP 7: JALANKAN DUMMY AGENT

**Buka terminal BARU** (jangan tutup terminal server):

```bash
npm run agent
```

**Output yang diharapkan:**
```
==================================================
🤖 SHMS Dummy Agent Started
==================================================
API Endpoint: http://localhost:3000/api/metrics
Interval: 5 seconds

Server ID: 675abc123def456789012345
Sending metrics every 5 seconds...
Press Ctrl+C to stop
==================================================

[10:30:15] 📊 Metrics sent:
  CPU:    45% 🟢
  RAM:    52% 🟢
  Disk:   65% 🟢

[10:30:20] 📊 Metrics sent:
  CPU:    48% 🟢
  RAM:    53% 🟢
  Disk:   65% 🟢

[10:30:25] 📊 Metrics sent:
  CPU:    47% 🟢
  RAM:    54% 🟢
  Disk:   65% 🟢
```

**Jika muncul error:**

❌ **"SERVER_ID not configured"**
- SERVER_ID masih kosong di agent.js
- Kembali ke STEP 5, paste SERVER_ID

❌ **"Cannot connect to SHMS API"**
- SHMS server belum running
- Kembali ke STEP 6, jalankan `npm start`

❌ **"Server not found"**
- SERVER_ID salah
- Jalankan `npm run setup` lagi dan copy ID yang benar

**✅ Jika berhasil, biarkan kedua terminal tetap terbuka!**

---

## 🎨 STEP 8: MONITOR REAL-TIME (OPTIONAL)

Untuk melihat monitoring secara visual:

1. Buka file `test-socket.html` di browser
2. Buka dengan double-click atau drag ke browser
3. Lihat real-time updates dari Socket.io

**Yang akan terlihat:**
- Latest Metrics (CPU, RAM, Disk dengan bar chart)
- Recent Alerts (jika ada threshold exceeded)
- Activity Log (semua events real-time)

**Atau test dengan browser:**
```
http://localhost:3000
```
Akan menampilkan JSON:
```json
{
  "message": "Server Health Monitoring System API",
  "version": "1.0.0",
  "status": "running"
}
```

---

## 🧪 STEP 9: TEST FUNCTIONALITY

### Test 1: Cek Database
```bash
mongosh
use shms_db
db.servers.find()
db.metrics.find().limit(5)
db.alerts.find()
```

### Test 2: Test API dengan curl/Postman

**Get Latest Metrics:**
```bash
curl http://localhost:3000/api/metrics/latest
```

**Get Metric History:**
```bash
curl "http://localhost:3000/api/metrics/history?limit=10"
```

### Test 3: Trigger Alert

Buat file `test-alert.js`:
```javascript
const axios = require('axios');

axios.post('http://localhost:3000/api/metrics', {
  serverId: '675abc123def456789012345', // GANTI dengan ID Anda
  cpu: 95,  // CPU tinggi → trigger alert
  ram: 90,  // RAM tinggi → trigger alert
  disk: 5   // Disk rendah → trigger alert
})
.then(res => console.log('Success:', res.data))
.catch(err => console.error('Error:', err.message));
```

Jalankan:
```bash
node test-alert.js
```

**Yang akan terjadi:**
1. Alert tersimpan di database
2. Email alert dikirim (jika email configured)
3. Socket.io emit alert event
4. Console log di server menunjukkan alert

---

## 🎯 VERIFIKASI LENGKAP

✅ **Terminal 1:** SHMS Server running  
✅ **Terminal 2:** Dummy Agent sending data  
✅ **Browser:** test-socket.html menampilkan real-time updates  
✅ **MongoDB:** Data tersimpan di database  
✅ **Email:** Alert terkirim saat threshold exceeded  

---

## 🛑 CARA STOP

### Stop Dummy Agent:
- Tekan `Ctrl+C` di terminal agent

### Stop SHMS Server:
- Tekan `Ctrl+C` di terminal server
- Server akan shutdown gracefully

### Stop MongoDB (optional):
```bash
# Windows
net stop MongoDB

# Linux/Mac
sudo systemctl stop mongod
```

---

## 🔄 RESTART / RUN AGAIN

Setelah setup awal selesai, untuk menjalankan lagi:

**Terminal 1:**
```bash
npm start
```

**Terminal 2:**
```bash
npm run agent
```

**Browser:**
- Buka test-socket.html

**Selesai!** Tidak perlu setup database lagi.

---

## 🐛 TROUBLESHOOTING UMUM

### Problem: "Cannot find module 'express'"
**Solusi:**
```bash
npm install
```

### Problem: MongoDB connection timeout
**Solusi:**
```bash
# Cek MongoDB running
mongosh

# Jika error, start MongoDB
net start MongoDB  # Windows
sudo systemctl start mongod  # Linux
```

### Problem: Email tidak terkirim
**Solusi:**
- System tetap berjalan, hanya email yang gagal
- Cek EMAIL_PASSWORD di .env
- Pastikan menggunakan App Password, bukan password biasa
- Atau disable untuk sementara

### Problem: Port 3000 already in use
**Solusi:**
```bash
# Ubah di .env
PORT=3001

# Atau kill process yang pakai port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <pid> /F

# Linux:
lsof -ti:3000 | xargs kill -9
```

### Problem: Agent cannot connect
**Solusi:**
1. Pastikan server running dulu
2. Cek SERVER_ID di agent.js sudah diisi
3. Cek console server ada error atau tidak

---

## 📞 SUPPORT

Jika masih ada masalah:
1. Baca README.md untuk dokumentasi lengkap
2. Baca CHECKLIST.md untuk verifikasi setup
3. Cek console error message
4. Cek MongoDB logs
5. Cek file .env configuration

---

## 🎓 SETELAH BERHASIL

Project sudah running! Anda bisa:

1. **Demo ke dosen** - Tunjukkan real-time monitoring
2. **Test API** - Gunakan Postman/curl
3. **Cek Database** - Lihat data di MongoDB Compass
4. **Test Alert** - Trigger threshold exceeded
5. **Modify Code** - Pelajari dan modifikasi

---

## 📚 NEXT STEPS

- Baca API_DOCUMENTATION.md untuk detail API
- Baca LAPORAN.md untuk pemahaman system
- Explore code di src/ folder
- Try modify threshold di .env
- Add more servers dengan script

---

**Good luck! 🚀**

*Panduan dibuat: 14 Desember 2024*
