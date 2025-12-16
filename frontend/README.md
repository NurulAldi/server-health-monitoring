# SHMS Dashboard - Frontend

Dashboard real-time monitoring untuk Server Health Monitoring System.

## 🎨 Features

- ✅ **Real-time Updates** - Socket.io integration tanpa polling
- ✅ **Modern Dark UI** - Professional monitoring dashboard
- ✅ **Live Charts** - Real-time metric visualization
- ✅ **Alert Monitor** - Urgent alert notifications
- ✅ **Responsive Design** - Works on all screen sizes
- ✅ **Smooth Animations** - Professional transitions
- ✅ **Toast Notifications** - Non-intrusive alerts

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS
- **Recharts** - Chart library
- **Socket.io Client** - Real-time communication
- **Lucide React** - Modern icons
- **Axios** - HTTP client

## 📦 Installation

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configuration

Backend API URL sudah dikonfigurasi ke `http://localhost:3000`

Jika backend berjalan di port lain, edit:
- `src/services/socket.js` - Line 3
- `src/services/api.js` - Line 3

### 3. Run Development Server

```bash
npm run dev
```

Dashboard akan berjalan di `http://localhost:5173`

## 🚀 Quick Start

**Pastikan backend sudah running!**

```bash
# Terminal 1: Backend
cd ..
npm start

# Terminal 2: Dummy Agent
npm run agent

# Terminal 3: Frontend
cd frontend
npm run dev
```

Buka browser: `http://localhost:5173`

## 📁 Struktur Folder

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Header dengan status koneksi
│   │   ├── ServerCard.jsx      # Card untuk overview server
│   │   ├── MetricChart.jsx     # Real-time line charts
│   │   ├── AlertPanel.jsx      # Panel untuk alert monitoring
│   │   ├── LoadingSkeleton.jsx # Loading states
│   │   └── Toast.jsx           # Toast notifications
│   ├── pages/
│   │   └── Dashboard.jsx       # Main dashboard page
│   ├── services/
│   │   ├── socket.js           # Socket.io service
│   │   └── api.js              # REST API service
│   ├── App.jsx                 # App component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🎯 Fitur Dashboard

### 1. Header
- Logo & title system
- Real-time connection status indicator
- Animated dot saat connected

### 2. Server Overview
- Grid layout responsive
- Server cards dengan:
  - Status badge (Online/Warning/Critical)
  - CPU, RAM, Disk progress bars
  - Color-coded metrics
  - Last update timestamp
  - Glow effect based on status
  - Click to select for charts

### 3. Real-time Charts
- Line chart untuk CPU, RAM, Disk
- Update otomatis via Socket.io
- Smooth animations
- Custom tooltip
- Shows last 30 data points
- Auto-scroll dengan data baru

### 4. Alert Panel
- Real-time alert notifications
- Color-coded severity (Warning/Critical)
- Auto-scroll ke alert terbaru
- Timestamp dengan relative time
- Current value vs threshold comparison
- Pulse animation untuk urgency

### 5. Toast Notifications
- Non-intrusive alerts
- Auto-dismiss after 3 seconds
- Color-coded by type (success/error/warning)
- Smooth slide-in animation

## 🎨 Design System

### Colors
```javascript
Background: #0a0e1a
Card: #141829
Border: #1e2336
Text: #e2e8f0

Status Colors:
- Online/Normal: #10b981 (Green)
- Warning: #f59e0b (Yellow)
- Critical: #ef4444 (Red)
```

### Typography
- Font: Inter (Google Fonts)
- Sizes: 12px - 24px
- Weights: 300, 400, 500, 600, 700

### Spacing
- Consistent 4px grid system
- Padding: 16px - 24px
- Gaps: 12px - 24px

## 🔌 Socket.io Integration

Dashboard listen ke events:

```javascript
// Connection status
socket.on('connection', callback)

// Server metric updates
socket.on('server:update', callback)

// Alert notifications  
socket.on('server:alert', callback)

// Status changes
socket.on('server:status-change', callback)
```

## 📊 Data Flow

```
Backend Agent → REST API → MongoDB
                    ↓
            Socket.io Emit
                    ↓
          Frontend Dashboard
          ├── Update Metrics
          ├── Update Charts
          └── Show Alerts
```

## 🛠️ Build untuk Production

```bash
npm run build
```

Output di folder `dist/`

Preview build:
```bash
npm run preview
```

## 🐛 Troubleshooting

**Dashboard tidak connect:**
- Pastikan backend running di `http://localhost:3000`
- Cek console browser untuk error
- Cek CORS settings di backend

**Chart tidak update:**
- Pastikan dummy agent running
- Check console untuk Socket.io events
- Refresh browser

**Styling tidak muncul:**
```bash
# Rebuild Tailwind
npm run dev
```

**Port 5173 sudah dipakai:**
Edit `vite.config.js`:
```javascript
server: {
  port: 5174, // Ganti port
}
```

## 📱 Responsive Breakpoints

- Mobile: < 768px (1 column)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3 columns)

## ⚡ Performance

- Lazy loading components
- Memo untuk expensive renders
- Limited chart data points (30)
- Limited alerts (50)
- Optimized re-renders

## 🎓 Untuk Presentasi

Dashboard ini dirancang untuk impress dosen dengan:

1. **Visual Impact** - Dark theme professional
2. **Real-time** - Data bergerak live tanpa refresh
3. **Alert System** - Eye-catching urgent notifications
4. **Clean UX** - Mudah dipahami tanpa penjelasan
5. **Modern Tech** - React, Socket.io, Tailwind

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts](https://recharts.org)
- [Socket.io Client](https://socket.io/docs/v4/client-api/)

## 🤝 Integration dengan Backend

Dashboard ini fully integrated dengan SHMS backend:
- REST API untuk initial data load
- Socket.io untuk real-time updates
- Consistent data format
- Error handling
- Reconnection logic

---

**Dashboard siap untuk demo! 🚀**
