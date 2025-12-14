# QUICK START GUIDE - SHMS

Panduan singkat untuk menjalankan Server Health Monitoring System

## 🚀 Langkah-langkah Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment Variables
```bash
# Copy .env.example ke .env
copy .env.example .env

# Edit .env dan sesuaikan dengan konfigurasi Anda
# Terutama bagian EMAIL configuration
```

### 3. Pastikan MongoDB Running
```bash
# Windows
net start MongoDB

# Linux/Mac
sudo systemctl start mongod
```

### 4. Buat Sample Server di Database
```bash
npm run setup
```
Output akan menampilkan Server ID. **Copy ID tersebut!**

### 5. Edit Dummy Agent
Buka file `src/dummy-agent/agent.js` dan paste Server ID:
```javascript
const SERVER_ID = 'paste_id_disini'; // Line 9
```

### 6. Jalankan SHMS Server
```bash
npm start
```

### 7. Jalankan Dummy Agent (Terminal Baru)
```bash
npm run agent
```

### 8. Monitor Real-time (Optional)
Buka file `test-socket.html` di browser untuk melihat monitoring real-time.

## 📋 Checklist

- [ ] MongoDB sudah terinstall dan running
- [ ] Dependencies sudah terinstall (`npm install`)
- [ ] File `.env` sudah dibuat dan dikonfigurasi
- [ ] Email configuration sudah benar (Gmail App Password)
- [ ] Sample server sudah dibuat (`npm run setup`)
- [ ] Server ID sudah di-paste ke `agent.js`
- [ ] SHMS server running (`npm start`)
- [ ] Dummy agent running (`npm run agent`)

## ✅ Verifikasi

Jika semua berjalan dengan baik, Anda akan melihat:

**Terminal 1 (SHMS Server):**
```
🚀 Server Health Monitoring System Started
📡 HTTP Server: http://localhost:3000
🔌 Socket.io: ws://localhost:3000
📊 MongoDB: Connected
✉️  Email Service: Configured
Ready to receive metrics from agents...
```

**Terminal 2 (Dummy Agent):**
```
🤖 SHMS Dummy Agent Started
Sending metrics every 5 seconds...
[10:30:15] 📊 Metrics sent:
  CPU:    45% 🟢
  RAM:    52% 🟢
  Disk:   65% 🟢
```

## 🐛 Troubleshooting Cepat

**MongoDB connection error:**
- Cek MongoDB service: `mongosh` (test koneksi)
- Pastikan MONGODB_URI di .env benar

**Email tidak terkirim:**
- Pastikan menggunakan Gmail App Password
- Cek EMAIL_USER dan EMAIL_PASSWORD di .env

**Agent error "SERVER_ID not configured":**
- Jalankan `npm run setup` untuk buat server
- Copy ID dan paste ke agent.js line 9

**Socket.io tidak connect:**
- Pastikan server sudah running di port 3000
- Buka test-socket.html di browser

## 📞 Support

Baca README.md lengkap untuk dokumentasi detail.
