# 📸 SCREENSHOT GUIDE - SHMS Dashboard

Panduan untuk mengambil screenshot yang bagus untuk dokumentasi dan presentasi.

---

## 🎯 SCREENSHOT YANG HARUS DIAMBIL

### 1. Dashboard Overview (Full Page)

**View:** Full dashboard dengan semua komponen visible

**Apa yang terlihat:**
- Header dengan connection status (green)
- 3 server cards dengan metrics
- Real-time chart
- Alert panel

**Setting:**
- Browser: Chrome/Edge full screen (F11)
- Resolution: 1920x1080
- Zoom: 100%

**Timing:** Saat ada data metrics dan beberapa alerts

**File name:** `dashboard-overview.png`

---

### 2. Server Cards (Close-up)

**View:** Zoom in ke server cards section

**Apa yang terlihat:**
- Server cards dengan status berbeda (Online, Warning, Critical)
- Progress bars dengan warna berbeda
- Metrics values yang jelas

**Setting:**
- Browser DevTools: Responsive mode
- View: Desktop 1280px
- Zoom: 125%

**File name:** `server-cards.png`

---

### 3. Real-time Chart

**View:** Chart section saat ada data

**Apa yang terlihat:**
- Line chart dengan CPU, RAM, Disk
- Legend dengan warna berbeda
- Tooltip hover showing values
- Server name di header

**Timing:** Setelah agent running 1-2 menit (minimal 10 data points)

**File name:** `realtime-chart.png`

---

### 4. Alert Panel (Active Alerts)

**View:** Alert panel dengan beberapa alerts

**Apa yang terlihat:**
- Multiple alerts dengan warna berbeda
- Alert details (server, type, value, threshold)
- Timestamp
- Severity badges (WARNING/CRITICAL)

**Timing:** Trigger beberapa alerts dulu (CPU > 80%, RAM > 85%)

**File name:** `alert-panel.png`

---

### 5. Toast Notification

**View:** Dashboard dengan toast notification muncul

**Apa yang terlihat:**
- Toast di top-right corner
- Alert message
- Icon dan warna sesuai severity

**Timing:** Screenshot immediately saat toast muncul (3 detik window!)

**File name:** `toast-notification.png`

---

### 6. Connection Status

**View:** Header dengan connection indicator

**Apa yang terlihat:**
- Logo dan title
- Green dot dengan pulse animation
- "Connected" text

**File name:** `connection-status.png`

---

### 7. Mobile View

**View:** Dashboard di mobile size

**Setting:**
- Chrome DevTools: iPhone 12 Pro (390x844)
- Portrait mode
- Show all components stacked

**Apa yang terlihat:**
- Responsive layout (1 column)
- Server cards stacked
- Chart full width
- Alert panel di bawah

**File name:** `mobile-view.png`

---

### 8. Terminal Output (Backend)

**View:** Terminal showing backend running

**Apa yang terlihat:**
```
🚀 Server Health Monitoring System Started
📡 HTTP Server: http://localhost:3000
🔌 Socket.io: ws://localhost:3000
📊 MongoDB: Connected
✉️  Email Service: Configured
```

**Tool:** Windows Terminal / PowerShell with good theme

**File name:** `backend-terminal.png`

---

### 9. Terminal Output (Agent)

**View:** Terminal showing dummy agent sending data

**Apa yang terlihat:**
```
🤖 SHMS Dummy Agent Started
[10:30:15] 📊 Metrics sent:
  CPU:    45% 🟢
  RAM:    52% 🟢
  Disk:   65% 🟢
```

**File name:** `agent-terminal.png`

---

### 10. All Terminals Side-by-Side

**View:** 3 terminals arranged (Backend | Agent | Frontend)

**Apa yang terlihat:**
- Backend logs di kiri
- Agent logs di tengah
- Vite dev server di kanan

**Tool:** Windows Terminal with panes atau screenshot editing

**File name:** `all-terminals.png`

---

## 🎨 TIPS UNTUK SCREENSHOT BAGUS

### 1. Clean Browser
- Tutup semua tab lain
- Hide bookmarks bar (Ctrl+Shift+B)
- Clear address bar (about:blank)
- Disable extensions yang muncul di toolbar

### 2. Timing
- **Dashboard:** Tunggu data ada minimal 10 entries
- **Alerts:** Trigger manually untuk consistency
- **Charts:** Tunggu chart populated dengan data
- **Toast:** Be ready! Toast cuma 3 detik

### 3. Data Preparation
Sebelum screenshot:
```javascript
// Edit agent.js untuk trigger specific values
cpu: 75,  // Warning level
ram: 88,  // Critical level
disk: 8,  // Critical level
```

### 4. Browser DevTools Shortcuts
- `F12` - Toggle DevTools
- `Ctrl+Shift+M` - Toggle device toolbar (responsive)
- `Ctrl+Shift+P` → "Capture screenshot" - Full page screenshot
- `F11` - Full screen

### 5. Screenshot Tools

**Windows:**
- `Win+Shift+S` - Snipping tool
- `Snagit` - Professional tool
- `Greenshot` - Free, good quality

**Chrome Built-in:**
1. Open DevTools (F12)
2. `Ctrl+Shift+P`
3. Type "screenshot"
4. Choose:
   - "Capture full size screenshot" - Full page
   - "Capture screenshot" - Visible area
   - "Capture node screenshot" - Specific element

### 6. Editing
- Crop untuk remove unnecessary parts
- Add subtle shadow untuk depth
- Annotate dengan arrows/text jika perlu
- Consistent aspect ratio

---

## 📝 CAPTION SUGGESTIONS

### Dashboard Overview
> "Server Health Monitoring System - Real-time dashboard menampilkan kondisi server dengan metrics CPU, RAM, dan Disk yang update otomatis setiap 5 detik via Socket.io"

### Server Cards
> "Server overview cards dengan color-coded status indicators dan real-time metrics visualization"

### Real-time Chart
> "Interactive line chart menunjukkan pergerakan metrics dalam 5 menit terakhir dengan smooth animation"

### Alert Panel
> "Alert monitoring panel dengan real-time notifications, severity indicators, dan auto-scroll ke latest alerts"

### Toast Notification
> "Non-intrusive toast notification untuk real-time event updates"

---

## 🎬 UNTUK VIDEO DEMO

Jika mau record video demo:

### Recording Settings
- Resolution: 1920x1080
- FPS: 30 fps minimum
- Tool: OBS Studio / Loom / Camtasia
- Duration: 1-2 menit

### Script:
```
[0:00-0:10] Show dashboard overview
[0:10-0:20] Click server card → chart appears
[0:20-0:30] Show metrics updating real-time
[0:30-0:40] Trigger alert → show notification
[0:40-0:50] Show alert panel update
[0:50-1:00] Show terminal logs
```

### Editing:
- Add transitions (fade/slide)
- Add background music (subtle, professional)
- Add text overlays untuk highlight features
- Speed up boring parts (1.5x)
- Slow down important moments (0.75x)

---

## 📊 SCREENSHOT CHECKLIST

Untuk dokumentasi lengkap, minimal screenshot:

- [ ] Dashboard overview (full page)
- [ ] Server cards (close-up)
- [ ] Real-time chart with data
- [ ] Alert panel with alerts
- [ ] Toast notification
- [ ] Mobile responsive view
- [ ] Backend terminal output
- [ ] Agent terminal output
- [ ] Browser console showing Socket.io connection
- [ ] MongoDB Compass showing data

---

## 💡 BONUS: GIF ANIMATIONS

Untuk dokumentasi yang lebih hidup, buat GIF:

### 1. Metrics Update Animation
- Record 15 detik
- Show metrics changing
- Loop seamlessly

### 2. Alert Appearing
- Record alert trigger moment
- Show toast + alert panel update
- 5-10 seconds

### 3. Chart Growing
- Record chart update
- Show line extending
- 10 seconds

**Tool:** ScreenToGif (Windows) / Gifox (Mac)

---

**Ready untuk dokumentasi visual yang professional! 📸**

*Guide dibuat: 14 Desember 2024*
