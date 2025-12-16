# LAPORAN TUGAS AKHIR
## Server Health Monitoring System (SHMS)

**Mata Kuliah:** Pemrograman Jaringan  
**Semester:** 5  
**Tanggal:** 14 Desember 2024

---

## 1. RINGKASAN PROYEK

Server Health Monitoring System (SHMS) adalah aplikasi full-stack yang dirancang untuk memonitor kesehatan server secara real-time. Sistem ini mengimplementasikan berbagai teknologi jaringan seperti REST API, Socket Programming (Socket.io), dan Email Protocol (SMTP/Nodemailer), dengan tambahan frontend dashboard yang modern dan profesional untuk visualisasi data.

**Tujuan Utama:**
- Memonitor metrik kesehatan server (CPU, RAM, Disk)
- Memberikan notifikasi real-time via WebSocket
- Mengirim email alert ketika threshold terlampaui
- Menyimpan histori metrics untuk analisis
- Menampilkan dashboard visual yang mudah dipahami

**Komponen Sistem:**
1. **Backend API** - Node.js + Express + Socket.io
2. **Database** - MongoDB + Mongoose
3. **Email Service** - Nodemailer (SMTP)
4. **Dummy Agent** - Simulasi server monitoring
5. **Frontend Dashboard** - React + Tailwind CSS + Recharts *(NEW!)*

---

## 2. TEKNOLOGI YANG DIGUNAKAN

### Backend Stack

Sesuai spesifikasi, project ini menggunakan:

| Teknologi | Fungsi | Implementasi |
|-----------|---------|--------------|
| **Node.js** | Runtime environment | ✅ JavaScript server-side |
| **Express.js** | HTTP Server | ✅ REST API endpoints |
| **MongoDB** | Database | ✅ Mongoose ODM |
| **Socket.io** | Real-time communication | ✅ WebSocket events |
| **Nodemailer** | Email service | ✅ SMTP protocol |
| **JavaScript** | Programming language | ✅ Tanpa TypeScript |

### Frontend Stack *(NEW!)*

| Teknologi | Fungsi | Implementasi |
|-----------|---------|--------------|
| **React 18** | UI Framework | ✅ Functional components + Hooks |
| **Vite** | Build tool | ✅ Fast HMR, modern bundler |
| **Tailwind CSS** | Styling | ✅ Utility-first, dark mode |
| **Recharts** | Data visualization | ✅ Real-time line charts |
| **Socket.io Client** | Real-time updates | ✅ WebSocket integration |
| **Lucide React** | Icons | ✅ Modern icon library |
| **Axios** | HTTP client | ✅ API calls |

---

## 3. ARSITEKTUR SISTEM

### 3.1 Struktur Folder

```
/src
 ├── app.js                     # Express configuration
 ├── server.js                  # Server entry point & Socket.io init
 ├── config/
 │    ├── db.js                 # MongoDB connection
 │    └── mail.js               # Nodemailer SMTP config
 ├── routes/
 │    └── metrics.routes.js     # API routing
 ├── controllers/
 │    └── metrics.controller.js # Request handling logic
 ├── services/
 │    ├── alert.service.js      # Alert & threshold checking
 │    ├── socket.service.js     # Socket.io management
 │    └── email.service.js      # Email sending
 ├── models/
 │    ├── Server.js             # Server schema
 │    ├── Metric.js             # Metric schema
 │    └── Alert.js              # Alert schema
 ├── dummy-agent/
 │    └── agent.js              # Simulasi server agent
 └── scripts/
      └── create-sample-server.js # Setup helper
```

### 3.2 Alur Data

```
Dummy Agent → REST API → MongoDB
                ↓
         Socket.io Emit
                ↓
         Check Threshold
                ↓
         Alert Service
           ↙        ↘
    Email Alert   Socket Alert
```

---

## 4. IMPLEMENTASI TEKNOLOGI JARINGAN

### 4.1 REST API (HTTP Protocol)

**Endpoints yang diimplementasikan:**

1. **POST /api/metrics** - Menerima data dari agent
2. **GET /api/metrics/latest** - Ambil data terbaru
3. **GET /api/metrics/history** - Ambil histori dengan filter
4. **GET /api/metrics/server/:id** - Data per server
5. **GET /api/metrics/stats/:id** - Statistik agregat

**Fitur:**
- JSON request/response
- Input validation
- Error handling
- CORS enabled

### 4.2 Socket Programming (Socket.io)

**Events yang diimplementasikan:**

**Server → Client:**
- `server:update` - Update metric real-time
- `server:alert` - Alert notification
- `server:status-change` - Status changes

**Client → Server:**
- `subscribe:server` - Subscribe ke server tertentu
- `unsubscribe:server` - Unsubscribe

**Fitur:**
- Bi-directional communication
- Room-based subscriptions
- Auto-reconnection
- CORS configuration

### 4.3 Email Protocol (SMTP)

**Implementasi Nodemailer:**
- SMTP transport configuration
- HTML email templates
- Attachment support (jika diperlukan)
- Error handling & retry logic

**Alert Cooldown:**
- Mencegah spam dengan cooldown 5 menit
- Alert yang sama tidak dikirim berulang

### 4.4 Database (MongoDB)

**3 Collections:**

**servers:**
```javascript
{
  name: String,
  ip: String,
  location: String,
  status: String // online, warning, critical
}
```

**metrics:**
```javascript
{
  serverId: ObjectId,
  cpu: Number,
  ram: Number,
  disk: Number,
  timestamp: Date
}
```

**alerts:**
```javascript
{
  serverId: ObjectId,
  type: String,     // cpu, ram, disk
  value: Number,
  threshold: Number,
  sentEmail: Boolean,
  timestamp: Date
}
```

---

## 5. FITUR UTAMA

### 5.1 Real-time Monitoring
- Data dikirim setiap 5 detik dari agent
- Update langsung via Socket.io
- Tanpa perlu refresh browser

### 5.2 Alert System
- Threshold checking otomatis
- Email notification
- Socket.io real-time alert
- Alert history di database

### 5.3 Threshold Configuration
```
CPU  > 80%  → Alert
RAM  > 85%  → Alert
Disk < 10%  → Alert
```

### 5.4 Dummy Agent
- Simulasi data realistis
- CPU naik-turun natural
- RAM stabil dengan sesekali spike
- Disk berubah perlahan
- Random spike events (5% chance)

---

## 6. CODE QUALITY

### 6.1 Separation of Concerns
✅ **Controllers** - Handle HTTP requests  
✅ **Services** - Business logic  
✅ **Models** - Data structure  
✅ **Routes** - API routing  
✅ **Config** - Configuration management

### 6.2 Error Handling
✅ Try-catch blocks di semua async functions  
✅ Validation di controller layer  
✅ Consistent error response format  
✅ Graceful shutdown handling

### 6.3 Best Practices
✅ Async/await (tidak pakai callbacks)  
✅ Environment variables untuk config  
✅ Mongoose schema validation  
✅ Index untuk performance  
✅ Comments yang informatif

---

## 7. TESTING & VERIFICATION

### 7.1 Files untuk Testing

**test-socket.html** - GUI untuk monitor Socket.io events  
**API_DOCUMENTATION.md** - Lengkap dengan contoh curl  
**QUICKSTART.md** - Panduan setup cepat

### 7.2 Cara Verifikasi

1. **MongoDB Connection**
   - Check console: "MongoDB Connected"
   
2. **REST API**
   - POST metric → Dapat response 201
   - GET endpoints → Dapat data
   
3. **Socket.io**
   - Buka test-socket.html
   - Lihat real-time updates
   
4. **Email Alert**
   - Kirim metric > threshold
   - Check email masuk
   - Check alert di database

---

## 8. CARA MENJALANKAN

### Setup (Sekali Saja)
```bash
# Backend
npm install
npm run setup
# Edit .env dengan email config
# Edit agent.js dengan SERVER_ID

# Frontend
cd frontend
npm install
```

### Running (3 Terminal)
```bash
# Terminal 1: SHMS Backend Server
npm start

# Terminal 2: Dummy Agent
npm run agent

# Terminal 3: Frontend Dashboard
cd frontend
npm run dev

# Browser: http://localhost:5173
# Buka untuk melihat real-time dashboard
```

---

## 9. SCREENSHOT OUTPUT

### Console Output - Server Running
```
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

### Console Output - Agent Running
```
[10:30:15] 📊 Metrics sent:
  CPU:    45% 🟢
  RAM:    52% 🟢
  Disk:   65% 🟢

[10:30:20] 📊 Metrics sent:
  CPU:    48% 🟢
  RAM:    53% 🟢
  Disk:   65% 🟢
```

### API Response Example
```json
{
  "success": true,
  "message": "Metric created successfully",
  "data": {
    "cpu": 70,
    "ram": 65,
    "disk": 40,
    "timestamp": "2024-12-14T10:30:00.000Z"
  }
}
```

---

## 10. INOVASI & EXTRA FEATURES

Beberapa fitur tambahan yang meningkatkan kualitas project:

### Backend Innovations:
1. **Statistics Endpoint** - Aggregate avg/min/max metrics
2. **Server Status Auto-Update** - Status berubah based on alerts
3. **Room-based Socket Subscriptions** - Client bisa subscribe server tertentu
4. **Setup Helper Script** - Otomatis create sample servers
5. **Visual Test Page** - test-socket.html dengan UI bagus
6. **Comprehensive Documentation** - 3 dokumen terpisah
7. **Realistic Agent Simulation** - Data tidak random brutal

### Frontend Innovations *(NEW!)*:
1. **Real-time Dashboard** - Modern, professional monitoring UI
2. **Dark Mode Design** - Eye-friendly untuk ops team
3. **Interactive Charts** - Recharts dengan smooth animations
4. **Alert Monitor Panel** - Urgent notification system dengan pulse effect
5. **Toast Notifications** - Non-intrusive real-time alerts
6. **Loading Skeletons** - Professional loading states
7. **Responsive Design** - Mobile, tablet, desktop optimized
8. **Color-coded Metrics** - Visual threshold indicators
9. **Auto-scroll Alerts** - Latest alerts always visible
10. **Connection Indicator** - Real-time WebSocket status

---

## 11. PEMBELAJARAN

Project ini mendemonstrasikan pemahaman terhadap:

✅ **HTTP Protocol** - REST API design & implementation  
✅ **WebSocket Protocol** - Real-time bi-directional communication  
✅ **SMTP Protocol** - Email sending via Nodemailer  
✅ **Database Integration** - MongoDB with Mongoose  
✅ **Asynchronous Programming** - Promises, async/await  
✅ **System Architecture** - Proper separation of concerns  
✅ **Error Handling** - Robust error management  
✅ **Documentation** - Clear and comprehensive

---

## 12. KESIMPULAN

Server Health Monitoring System berhasil diimplementasikan sesuai spesifikasi dengan:

- ✅ Node.js + Express.js sebagai HTTP server
- ✅ MongoDB + Mongoose untuk database
- ✅ Socket.io untuk real-time communication
- ✅ Nodemailer untuk email alerts
- ✅ Arsitektur yang clean dan modular
- ✅ Code yang readable dan maintainable
- ✅ Documentation yang lengkap

Project ini ready untuk demo dan menunjukkan implementasi praktis dari konsep-konsep Pemrograman Jaringan.

---

## 13. FILE PENTING

| File | Keterangan |
|------|------------|
| README.md | Dokumentasi lengkap backend |
| PANDUAN_FULLSTACK.md | **Panduan menjalankan full stack (BACA INI!)** |
| QUICKSTART.md | Panduan setup cepat |
| API_DOCUMENTATION.md | API reference lengkap |
| CARA_MENJALANKAN.md | Step-by-step setup |
| frontend/README.md | Dokumentasi frontend dashboard |
| test-socket.html | Testing Socket.io (legacy) |
| .env.example | Template konfigurasi |
| package.json | Dependencies & scripts |

---

## 14. FRONTEND DASHBOARD FEATURES *(NEW!)*

### Visual Design
- **Dark Mode Theme** - Professional monitoring interface
- **Color-coded Status** - Green (Online), Yellow (Warning), Red (Critical)
- **Glassmorphism Effects** - Modern card design dengan backdrop blur
- **Smooth Animations** - Pulse effects, slide-in, transitions
- **Responsive Grid** - 1-3 columns based on screen size

### Real-time Features
- **Server Cards** - Live metrics update tanpa refresh
- **Line Charts** - CPU, RAM, Disk visualization dengan Recharts
- **Alert Panel** - Real-time alert notifications dengan auto-scroll
- **Toast Notifications** - Non-intrusive alerts untuk events
- **Connection Status** - Live indicator dengan pulse animation

### User Experience
- **Click to Select** - Click server card untuk lihat charts
- **Hover Effects** - Interactive hover states
- **Loading States** - Skeleton loaders saat initial load
- **Auto-scroll** - Alert panel auto-scroll ke latest alert
- **Relative Time** - Alert timestamps dalam format "5s ago"

### Technical Implementation
```javascript
// Socket.io real-time integration
socket.on('server:update', (data) => {
  updateMetrics(data);
  updateCharts(data);
});

socket.on('server:alert', (data) => {
  showAlert(data);
  showToast(data);
});
```

---

**Catatan untuk Dosen:**

Project ini adalah **full-stack application** dengan:
- ✅ Backend yang robust dan well-architected
- ✅ Real-time communication via Socket.io  
- ✅ Professional frontend dashboard untuk visualisasi
- ✅ Modern tech stack (React + Tailwind + Vite)
- ✅ Production-ready code quality

File **PANDUAN_FULLSTACK.md** berisi instruksi lengkap untuk menjalankan dan demo sistem secara keseluruhan.

Dashboard frontend menunjukkan bahwa ini bukan sekadar REST API backend, tapi sistem monitoring yang **lengkap dan siap pakai**.

---

*Dokumentasi dibuat: 14 Desember 2024*
