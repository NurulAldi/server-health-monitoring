# 🎯 PANDUAN LENGKAP - FULL STACK SHMS

Panduan menjalankan Server Health Monitoring System dengan Frontend Dashboard

---

## 📋 OVERVIEW

Project ini terdiri dari 3 komponen:

1. **Backend Server** - Node.js + Express + Socket.io
2. **Dummy Agent** - Simulasi server yang mengirim metrics
3. **Frontend Dashboard** - React + Tailwind + Recharts

Ketiga komponen harus berjalan bersamaan untuk demo lengkap.

---

## 🚀 QUICK START (3 Terminal)

### Terminal 1: Backend Server

```bash
# Di root folder project
npm start
```

**Output yang diharapkan:**
```
🚀 Server Health Monitoring System Started
📡 HTTP Server: http://localhost:3000
🔌 Socket.io: ws://localhost:3000
📊 MongoDB: Connected
✉️  Email Service: Configured
```

### Terminal 2: Dummy Agent

```bash
# Di root folder project
npm run agent
```

**Output yang diharapkan:**
```
🤖 SHMS Dummy Agent Started
[10:30:15] 📊 Metrics sent:
  CPU:    45% 🟢
  RAM:    52% 🟢
  Disk:   65% 🟢
```

### Terminal 3: Frontend Dashboard

```bash
# Pindah ke folder frontend
cd frontend

# Install dependencies (hanya sekali)
npm install

# Jalankan dev server
npm run dev
```

**Output yang diharapkan:**
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Buka Browser

Akses: **http://localhost:5173**

Anda akan melihat dashboard real-time dengan:
- Server cards dengan metrics
- Real-time charts
- Alert panel
- Connection status indicator

---

## 📦 SETUP LENGKAP (First Time)

Jika belum pernah setup sama sekali:

### 1. Setup Backend

```bash
# Install backend dependencies
npm install

# Setup environment variables
copy .env.example .env
# Edit .env dengan konfigurasi email Anda

# Setup MongoDB
# Pastikan MongoDB running!

# Create sample servers
npm run setup
# Copy SERVER_ID yang muncul
```

### 2. Konfigurasi Dummy Agent

Edit `src/dummy-agent/agent.js` line 9:
```javascript
const SERVER_ID = 'paste_server_id_disini';
```

### 3. Setup Frontend

```bash
cd frontend
npm install
```

**SELESAI!** Sekarang ikuti Quick Start di atas.

---

## 🎨 FITUR DASHBOARD

### 1. Real-time Server Cards
- Status indicator (Online/Warning/Critical)
- CPU, RAM, Disk metrics dengan progress bar
- Color-coded berdasarkan threshold
- Last update timestamp
- Glow effect untuk status critical
- **Click card untuk lihat charts**

### 2. Interactive Charts
- Line chart untuk CPU, RAM, Disk
- Update otomatis setiap 5 detik
- Smooth animations
- Hover untuk detail nilai
- Auto-scroll dengan data baru

### 3. Alert Monitor Panel
- Real-time alert notifications
- Color-coded severity (Warning/Critical)
- Auto-scroll ke alert terbaru
- Show current value vs threshold
- Relative timestamp (e.g., "5s ago")

### 4. Connection Indicator
- Green dot dengan pulse animation saat connected
- Red dot saat disconnected
- Auto-reconnect jika koneksi terputus

### 5. Toast Notifications
- Alert baru muncul sebagai toast
- Success notification saat connected
- Error notification saat disconnected
- Auto-dismiss setelah 3 detik

---

## 🧪 TESTING ALERT SYSTEM

Untuk test alert system secara manual:

### Cara 1: Trigger dari Agent

Edit `src/dummy-agent/agent.js`:
```javascript
// Force CPU spike
const metrics = {
  serverId: SERVER_ID,
  cpu: 95,   // > 80 threshold
  ram: 90,   // > 85 threshold
  disk: 5,   // < 10 threshold
};
```

### Cara 2: Gunakan curl/Postman

```bash
curl -X POST http://localhost:3000/api/metrics \
  -H "Content-Type: application/json" \
  -d '{
    "serverId": "YOUR_SERVER_ID",
    "cpu": 95,
    "ram": 90,
    "disk": 5
  }'
```

**Yang akan terjadi:**
1. ✅ Backend menyimpan metric
2. ✅ Socket.io emit update
3. ✅ Dashboard update metrics
4. ✅ Alert panel menampilkan alert baru
5. ✅ Toast notification muncul
6. ✅ Email alert terkirim (jika configured)
7. ✅ Server card berubah warna (Warning/Critical)

---

## 🎯 DEMO UNTUK DOSEN

### Persiapan Demo:

1. **Before demo:**
   - Pastikan ketiga terminal running
   - Buka dashboard di browser
   - Pastikan koneksi indicator green
   - Minimize terminal windows

2. **Saat demo:**
   - Tunjukkan dashboard di browser (full screen)
   - Jelaskan: "Ini monitoring system yang menampilkan kondisi server real-time"
   - Tunjukkan server cards yang update otomatis
   - Click salah satu server → tunjukkan charts
   - Tunggu alert muncul (agent akan trigger spike)
   - Tunjukkan alert panel dan toast notification

3. **Highlight Points:**
   - ✅ Real-time tanpa refresh (Socket.io)
   - ✅ Visual yang jelas (color-coded)
   - ✅ Alert system yang urgent (pulse animation)
   - ✅ Professional UI (dark theme, modern)
   - ✅ Full stack integration (Backend + Frontend)

### Script Demo (30 detik):

> "Ini adalah Server Health Monitoring System. Dashboard ini menampilkan kondisi server secara real-time menggunakan Socket.io. Setiap server ditampilkan dengan metrics CPU, RAM, dan Disk yang update otomatis setiap 5 detik tanpa perlu refresh."
>
> *[Click server card]*
>
> "Saat saya pilih server, muncul chart real-time yang menunjukkan pergerakan metrics. Dan di sini ada alert panel yang akan menampilkan notifikasi urgent saat ada threshold yang terlampaui."
>
> *[Tunjukkan alert jika ada]*
>
> "Alert ini muncul real-time, dengan color-coding berdasarkan severity. System juga otomatis mengirim email notification."

**DONE!** Simple, jelas, impresif.

---

## 📊 MONITORING SELAMA DEMO

### Yang Dilihat Dosen:

**Browser (Dashboard):**
```
┌─────────────────────────────────────────┐
│ SHMS Dashboard        🟢 Connected      │
├─────────────────────────────────────────┤
│ Server Overview                         │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│ │ Server 1 │ │ Server 2 │ │ Server 3 │ │
│ │ CPU: 45% │ │ CPU: 52% │ │ CPU: 38% │ │
│ │ RAM: 62% │ │ RAM: 58% │ │ RAM: 71% │ │
│ │ Disk: 65%│ │ Disk: 48%│ │ Disk: 52%│ │
│ └──────────┘ └──────────┘ └──────────┘ │
│                                         │
│ Real-time Charts    │  Alert Monitor   │
│ ─────────────────  │  ──────────────  │
│  [Line Chart]      │  🚨 CPU Alert    │
│                    │  🚨 RAM Alert    │
└─────────────────────────────────────────┘
```

**Terminal (Background):**
- Backend: Logs update metrics
- Agent: Shows data sent every 5 seconds
- Frontend: Vite dev server logs

---

## 🔧 TROUBLESHOOTING

### Dashboard tidak connect

**Symptom:** Status indicator merah "Disconnected"

**Solution:**
1. Cek backend running di port 3000
2. Cek browser console untuk errors
3. Cek CORS settings di backend
4. Refresh browser

### Metrics tidak update

**Symptom:** Angka di card tidak bergerak

**Solution:**
1. Cek dummy agent masih running
2. Cek browser console untuk Socket.io events
3. Cek SERVER_ID di agent.js sudah benar

### Chart kosong

**Symptom:** "No data available"

**Solution:**
1. Tunggu 10-15 detik (data perlu terkumpul dulu)
2. Click ulang server card
3. Refresh browser

### Alert tidak muncul

**Symptom:** Alert panel kosong meski metrics tinggi

**Solution:**
1. Cek threshold di `.env`
2. Tunggu data exceed threshold
3. Atau force trigger dengan curl

### Styling berantakan

**Symptom:** Dashboard tanpa warna/layout rusak

**Solution:**
```bash
cd frontend
rm -rf node_modules
npm install
npm run dev
```

---

## 💡 TIPS & TRICKS

### 1. Force Dark Mode
Browser sudah otomatis dark mode dari Tailwind config.

### 2. Adjust Update Speed
Edit agent interval di `src/dummy-agent/agent.js`:
```javascript
const INTERVAL = 3000; // 3 detik (lebih cepat)
```

### 3. More Dramatic Alerts
Edit threshold di `.env`:
```env
THRESHOLD_CPU=60  # Lebih rendah = lebih sering alert
THRESHOLD_RAM=70
THRESHOLD_DISK=20
```

### 4. Multiple Servers
Run `npm run setup` lagi untuk add more servers, atau manual insert di MongoDB.

### 5. Full Screen Demo
Tekan `F11` di browser untuk full screen demo.

---

## 📱 RESPONSIVE TEST

Dashboard responsive untuk semua ukuran layar:

**Desktop (1920x1080):**
- 3 kolom server cards
- Chart + Alert side by side

**Tablet (768x1024):**
- 2 kolom server cards
- Chart full width
- Alert di bawah

**Mobile (375x667):**
- 1 kolom server cards
- Chart scrollable
- Compact alert panel

Test dengan `Ctrl + Shift + I` → Toggle device toolbar di Chrome.

---

## 🎓 PENJELASAN TEKNIS (Untuk Dosen)

### Architecture:
```
Dummy Agent
    ↓ (HTTP POST)
Backend Server
    ↓ (Save to MongoDB)
    ↓ (Socket.io emit)
Frontend Dashboard
    ↓ (Update UI real-time)
User
```

### Technologies:
- **Backend:** Node.js, Express, Socket.io, MongoDB, Nodemailer
- **Frontend:** React, Vite, Tailwind CSS, Recharts, Socket.io Client
- **Communication:** REST API (initial load) + WebSocket (real-time updates)

### Why This Stack:
- **Real-time:** Socket.io for bi-directional communication
- **Modern:** React hooks, Vite build tool, Tailwind utilities
- **Professional:** Recharts for data visualization
- **Scalable:** Clean architecture, separation of concerns

---

## ✅ PRE-DEMO CHECKLIST

- [ ] MongoDB running
- [ ] Backend server running (port 3000)
- [ ] Dummy agent running and sending data
- [ ] Frontend dashboard running (port 5173)
- [ ] Browser open at http://localhost:5173
- [ ] Connection indicator is GREEN
- [ ] At least one server card visible
- [ ] Metrics updating every 5 seconds
- [ ] Chart displaying when server selected
- [ ] No console errors in browser
- [ ] Full screen mode ready (F11)

---

## 🎬 READY TO DEMO!

Semua komponen running → Dashboard connected → Metrics updating → DEMO READY! 🚀

**Good luck dengan presentasi!**

---

*Panduan dibuat: 14 Desember 2024*
