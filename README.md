# Server Health Monitoring System (SHMS)

Sistem monitoring kesehatan server menggunakan Node.js, MongoDB, Socket.io, dan Nodemailer.

## 📋 Deskripsi

SHMS adalah sistem backend untuk memonitor kesehatan server secara real-time. Sistem ini menerima data metrics (CPU, RAM, Disk) dari agent, menyimpannya ke database, mengirimkan update real-time via WebSocket, dan mengirim email alert ketika threshold terlampaui.

## 🛠️ Technology Stack

- **Node.js** - Runtime environment
- **Express.js** - HTTP server framework
- **MongoDB** - Database NoSQL
- **Mongoose** - MongoDB ODM
- **Socket.io** - Real-time communication
- **Nodemailer** - Email service (SMTP)
- **Axios** - HTTP client untuk dummy agent

## 📁 Struktur Folder

```
/src
 ├── app.js                     # Express app configuration
 ├── server.js                  # Server entry point
 ├── config/
 │    ├── db.js                 # MongoDB connection
 │    └── mail.js               # Nodemailer configuration
 ├── routes/
 │    └── metrics.routes.js     # API routes untuk metrics
 ├── controllers/
 │    └── metrics.controller.js # Business logic untuk metrics
 ├── services/
 │    ├── alert.service.js      # Alert management & threshold checking
 │    ├── socket.service.js     # Socket.io event management
 │    └── email.service.js      # Email sending service
 ├── models/
 │    ├── Server.js             # Server schema
 │    ├── Metric.js             # Metric schema
 │    └── Alert.js              # Alert schema
 ├── dummy-agent/
 │    └── agent.js              # Dummy agent untuk simulasi
 └── scripts/
      └── create-sample-server.js # Setup helper

/frontend
 ├── src/
 │    ├── components/           # React components
 │    ├── pages/                # Dashboard page
 │    ├── services/             # Socket.io & API services
 │    └── App.jsx               # Main app
 ├── package.json
 └── vite.config.js
```

## 🚀 Instalasi

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup MongoDB

Pastikan MongoDB sudah terinstall dan berjalan di komputer Anda.

**Windows:**
```bash
# Jalankan MongoDB sebagai service
net start MongoDB
```

**Linux/Mac:**
```bash
# Jalankan MongoDB
sudo systemctl start mongod
# atau
mongod
```

### 3. Setup Environment Variables

Copy file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Edit file `.env` dan sesuaikan konfigurasi:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/shms_db

# Server Configuration
PORT=3000

# Email Configuration (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=SHMS Alert <your-email@gmail.com>
EMAIL_TO=admin@example.com

# Threshold Configuration
THRESHOLD_CPU=80
THRESHOLD_RAM=85
THRESHOLD_DISK=10
```

**Cara mendapatkan App Password Gmail:**
1. Buka Google Account Settings
2. Security → 2-Step Verification (aktifkan jika belum)
3. App passwords → Generate new app password
4. Pilih "Mail" dan "Other" → Copy password
5. Paste ke `EMAIL_PASSWORD` di file `.env`

### 4. Setup Server di Database

Sebelum menjalankan dummy agent, Anda harus membuat data server terlebih dahulu di MongoDB.

**Cara 1: Menggunakan MongoDB Compass (GUI)**
1. Install MongoDB Compass
2. Connect ke `mongodb://localhost:27017`
3. Buat database `shms_db`
4. Buat collection `servers`
5. Insert document:
```json
{
  "name": "Web Server 01",
  "ip": "192.168.1.100",
  "location": "Jakarta - Data Center A",
  "status": "online"
}
```
6. Copy `_id` yang di-generate

**Cara 2: Menggunakan MongoDB Shell**
```bash
mongosh

use shms_db

db.servers.insertOne({
  name: "Web Server 01",
  ip: "192.168.1.100",
  location: "Jakarta - Data Center A",
  status: "online"
})

# Copy ObjectId yang ditampilkan
```

### 5. Konfigurasi Dummy Agent

Edit file `src/dummy-agent/agent.js` dan masukkan SERVER_ID:

```javascript
const SERVER_ID = '675xxxxxxxxxxxxx'; // Ganti dengan ObjectId dari step 4
```

## ▶️ Menjalankan Aplikasi

### 1. Start SHMS Server

```bash
npm start
```

atau dengan auto-reload (development):

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### 2. Start Dummy Agent

Di terminal terpisah:

```bash
npm run agent
```

Agent akan mulai mengirim data metrics setiap 5 detik.

### 3. Start Frontend Dashboard (NEW!)

Di terminal terpisah:

```bash
cd frontend
npm install  # Hanya sekali untuk install dependencies
npm run dev
```

Dashboard akan berjalan di `http://localhost:5173`

Buka browser dan akses `http://localhost:5173` untuk melihat real-time monitoring dashboard!

## 📡 API Endpoints

### POST /api/metrics
Menerima data metric dari agent

**Request Body:**
```json
{
  "serverId": "675xxxxxxxxxxxxx",
  "cpu": 70,
  "ram": 65,
  "disk": 40
}
```

**Response:**
```json
{
  "success": true,
  "message": "Metric created successfully",
  "data": {
    "_id": "...",
    "serverId": "...",
    "cpu": 70,
    "ram": 65,
    "disk": 40,
    "timestamp": "2024-12-14T10:30:00.000Z"
  }
}
```

### GET /api/metrics/latest
Mengambil metric terbaru untuk semua server

**Response:**
```json
{
  "success": true,
  "count": 1,
  "data": [...]
}
```

### GET /api/metrics/history
Mengambil histori metrics dengan filter

**Query Parameters:**
- `serverId` (optional) - Filter by server ID
- `startTime` (optional) - Filter start time
- `endTime` (optional) - Filter end time
- `limit` (optional) - Limit results (default: 100)

### GET /api/metrics/server/:serverId
Mengambil metrics untuk server tertentu

### GET /api/metrics/stats/:serverId
Mengambil statistik metrics (average, min, max)

**Query Parameters:**
- `hours` (optional) - Time range in hours (default: 24)

## 🔌 Socket.io Events

### Events yang di-emit oleh server:

**`server:update`**
Dikirim setiap ada data metric baru
```javascript
{
  serverId: "...",
  cpu: 70,
  ram: 65,
  disk: 40,
  timestamp: "..."
}
```

**`server:alert`**
Dikirim ketika threshold terlampaui
```javascript
{
  serverId: "...",
  serverName: "Web Server 01",
  type: "cpu",
  value: 85,
  threshold: 80,
  timestamp: "..."
}
```

**`server:status-change`**
Dikirim ketika status server berubah
```javascript
{
  serverId: "...",
  oldStatus: "online",
  newStatus: "warning",
  timestamp: "..."
}
```

### Subscribe ke server tertentu:
```javascript
socket.emit('subscribe:server', serverId);
socket.emit('unsubscribe:server', serverId);
```

## 📧 Email Alert System

Email alert akan dikirim otomatis ketika:
- CPU > 80%
- RAM > 85%
- Disk < 10%

Alert yang sama tidak akan dikirim lagi dalam 5 menit untuk menghindari spam.

Email berisi:
- Nama server
- IP server
- Lokasi server
- Jenis alert (CPU/RAM/Disk)
- Nilai aktual
- Threshold
- Timestamp

## 🗄️ Database Schema

### Server Collection
```javascript
{
  name: String,
  ip: String,
  location: String,
  status: String, // 'online', 'offline', 'warning', 'critical'
  createdAt: Date,
  updatedAt: Date
}
```

### Metric Collection
```javascript
{
  serverId: ObjectId,
  cpu: Number,    // 0-100
  ram: Number,    // 0-100
  disk: Number,   // 0-100
  timestamp: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Alert Collection
```javascript
{
  serverId: ObjectId,
  type: String,      // 'cpu', 'ram', 'disk'
  value: Number,
  threshold: Number,
  sentEmail: Boolean,
  timestamp: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 🤖 Dummy Agent

Dummy agent mensimulasikan server yang mengirim data health metrics:

**Karakteristik:**
- CPU: Naik-turun perlahan (20-65%), dengan spike sesekali (75-95%)
- RAM: Relatif stabil (40-70%), kadang naik simulasi memory leak (sampai 88%)
- Disk: Jarang berubah, turun sangat perlahan

**Interval:** 5 detik

**Simulasi:**
- CPU spike: 5% chance setiap interval
- Memory leak: 3% chance setiap interval
- Disk cleanup: 0.5% chance setiap interval

## 🧪 Testing

### Test dengan Postman/Thunder Client

**1. Create Metric:**
```
POST http://localhost:3000/api/metrics
Content-Type: application/json

{
  "serverId": "675xxxxxxxxxxxxx",
  "cpu": 85,
  "ram": 90,
  "disk": 5
}
```

**2. Get Latest Metrics:**
```
GET http://localhost:3000/api/metrics/latest
```

**3. Get Metric History:**
```
GET http://localhost:3000/api/metrics/history?serverId=675xxxxxxxxxxxxx&limit=50
```

### Test Socket.io dengan Client

Buat file `test-socket.html`:
```html
<!DOCTYPE html>
<html>
<head>
  <title>SHMS Socket Test</title>
  <script src="https://cdn.socket.io/4.6.0/socket.io.min.js"></script>
</head>
<body>
  <h1>SHMS Socket.io Test</h1>
  <div id="output"></div>
  
  <script>
    const socket = io('http://localhost:3000');
    const output = document.getElementById('output');
    
    socket.on('connect', () => {
      output.innerHTML += '<p>✅ Connected to server</p>';
    });
    
    socket.on('server:update', (data) => {
      output.innerHTML += `<p>📊 Update: CPU=${data.cpu}%, RAM=${data.ram}%, Disk=${data.disk}%</p>`;
    });
    
    socket.on('server:alert', (data) => {
      output.innerHTML += `<p>🚨 Alert: ${data.type} = ${data.value}% (threshold: ${data.threshold}%)</p>`;
    });
  </script>
</body>
</html>
```

## ⚙️ Threshold Configuration

Default threshold dapat diubah di file `.env`:

```env
THRESHOLD_CPU=80    # CPU > 80% akan trigger alert
THRESHOLD_RAM=85    # RAM > 85% akan trigger alert
THRESHOLD_DISK=10   # Disk < 10% akan trigger alert
```

## 📝 Catatan Penting

1. **MongoDB harus running** sebelum start server
2. **Email configuration** harus valid untuk mengirim alert
3. **SERVER_ID** di dummy agent harus sesuai dengan data di MongoDB
4. Untuk production, gunakan environment variables yang aman
5. Alert email memiliki cooldown 5 menit untuk menghindari spam

## 🐛 Troubleshooting

**Server tidak bisa connect ke MongoDB:**
- Pastikan MongoDB service running
- Cek MONGODB_URI di .env
- Coba: `mongosh` untuk test koneksi

**Email tidak terkirim:**
- Cek EMAIL_USER dan EMAIL_PASSWORD di .env
- Pastikan menggunakan App Password untuk Gmail
- Cek "Less secure app access" jika menggunakan SMTP biasa

**Dummy agent error "SERVER_ID not configured":**
- Pastikan sudah membuat server di MongoDB
- Copy ObjectId yang benar ke agent.js

**Socket.io tidak connect:**
- Pastikan server sudah running
- Cek CORS configuration
- Test dengan test-socket.html

## 👨‍💻 Author

Tugas Akhir - Pemrograman Jaringan
Semester 5

## 📄 License

ISC
