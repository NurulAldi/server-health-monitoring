# API Documentation - SHMS

Base URL: `http://localhost:3000`

## Endpoints

### 1. Health Check

**GET /** 

Check if API is running

**Response:**
```json
{
  "message": "Server Health Monitoring System API",
  "version": "1.0.0",
  "status": "running",
  "timestamp": "2024-12-14T10:30:00.000Z"
}
```

---

### 2. Create Metric

**POST /api/metrics**

Submit new server health metric

**Request Body:**
```json
{
  "serverId": "675abc123def456789",
  "cpu": 70.5,
  "ram": 65.2,
  "disk": 45.8
}
```

**Validation Rules:**
- `serverId`: Required, valid MongoDB ObjectId
- `cpu`: Required, Number 0-100
- `ram`: Required, Number 0-100
- `disk`: Required, Number 0-100

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Metric created successfully",
  "data": {
    "_id": "675xyz789abc123456",
    "serverId": {
      "_id": "675abc123def456789",
      "name": "Web Server 01",
      "ip": "192.168.1.100",
      "location": "Jakarta - Data Center A",
      "status": "online"
    },
    "cpu": 70.5,
    "ram": 65.2,
    "disk": 45.8,
    "timestamp": "2024-12-14T10:30:00.000Z",
    "createdAt": "2024-12-14T10:30:00.000Z",
    "updatedAt": "2024-12-14T10:30:00.000Z"
  }
}
```

**Side Effects:**
- Emit Socket.io event `server:update`
- Check thresholds and trigger alerts if exceeded
- Emit Socket.io event `server:alert` if threshold exceeded
- Send email notification if threshold exceeded
- Update server status if necessary

**Error Responses:**

400 Bad Request:
```json
{
  "success": false,
  "message": "Missing required fields: serverId, cpu, ram, disk"
}
```

404 Not Found:
```json
{
  "success": false,
  "message": "Server not found"
}
```

---

### 3. Get Latest Metrics

**GET /api/metrics/latest**

Get the most recent metric for each server

**Response (200 OK):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "675xyz789abc123456",
      "serverId": {
        "_id": "675abc123def456789",
        "name": "Web Server 01",
        "ip": "192.168.1.100",
        "location": "Jakarta - Data Center A",
        "status": "online"
      },
      "cpu": 70.5,
      "ram": 65.2,
      "disk": 45.8,
      "timestamp": "2024-12-14T10:30:00.000Z"
    },
    ...
  ]
}
```

---

### 4. Get Metric History

**GET /api/metrics/history**

Get historical metrics with optional filters

**Query Parameters:**
- `serverId` (optional): Filter by specific server ID
- `startTime` (optional): ISO date string for start time
- `endTime` (optional): ISO date string for end time  
- `limit` (optional): Max number of results (default: 100)

**Examples:**

Get all metrics (last 100):
```
GET /api/metrics/history
```

Get metrics for specific server:
```
GET /api/metrics/history?serverId=675abc123def456789
```

Get metrics within time range:
```
GET /api/metrics/history?startTime=2024-12-14T00:00:00.000Z&endTime=2024-12-14T23:59:59.000Z
```

Get last 50 metrics for a server:
```
GET /api/metrics/history?serverId=675abc123def456789&limit=50
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 50,
  "data": [
    {
      "_id": "675xyz789abc123456",
      "serverId": {
        "_id": "675abc123def456789",
        "name": "Web Server 01",
        "ip": "192.168.1.100",
        "location": "Jakarta - Data Center A",
        "status": "online"
      },
      "cpu": 70.5,
      "ram": 65.2,
      "disk": 45.8,
      "timestamp": "2024-12-14T10:30:00.000Z"
    },
    ...
  ]
}
```

---

### 5. Get Metrics by Server

**GET /api/metrics/server/:serverId**

Get all metrics for a specific server

**URL Parameters:**
- `serverId`: MongoDB ObjectId of the server

**Query Parameters:**
- `limit` (optional): Max number of results (default: 50)

**Example:**
```
GET /api/metrics/server/675abc123def456789?limit=100
```

**Response (200 OK):**
```json
{
  "success": true,
  "server": {
    "id": "675abc123def456789",
    "name": "Web Server 01",
    "ip": "192.168.1.100",
    "location": "Jakarta - Data Center A",
    "status": "online"
  },
  "count": 100,
  "data": [
    {
      "_id": "675xyz789abc123456",
      "serverId": { ... },
      "cpu": 70.5,
      "ram": 65.2,
      "disk": 45.8,
      "timestamp": "2024-12-14T10:30:00.000Z"
    },
    ...
  ]
}
```

**Error Responses:**

404 Not Found:
```json
{
  "success": false,
  "message": "Server not found"
}
```

---

### 6. Get Metric Statistics

**GET /api/metrics/stats/:serverId**

Get statistical summary of metrics for a server

**URL Parameters:**
- `serverId`: MongoDB ObjectId of the server

**Query Parameters:**
- `hours` (optional): Time range in hours (default: 24)

**Example:**
```
GET /api/metrics/stats/675abc123def456789?hours=12
```

**Response (200 OK):**
```json
{
  "success": true,
  "server": {
    "id": "675abc123def456789",
    "name": "Web Server 01"
  },
  "timeRange": {
    "hours": 12,
    "from": "2024-12-14T00:00:00.000Z",
    "to": "2024-12-14T12:00:00.000Z"
  },
  "stats": {
    "_id": null,
    "avgCpu": 55.3,
    "avgRam": 62.1,
    "avgDisk": 45.7,
    "minCpu": 25,
    "minRam": 45,
    "minDisk": 40,
    "maxCpu": 95,
    "maxRam": 88,
    "maxDisk": 50,
    "count": 144
  }
}
```

**Notes:**
- `count`: Number of data points in the time range
- All percentage values are rounded to 1 decimal place
- If no data available, `stats` will be `null`

---

## Socket.io Events

Connect to: `ws://localhost:3000`

### Client → Server Events

**subscribe:server**
Subscribe to updates for a specific server
```javascript
socket.emit('subscribe:server', serverId);
```

**unsubscribe:server**
Unsubscribe from server updates
```javascript
socket.emit('unsubscribe:server', serverId);
```

### Server → Client Events

**server:update**
Emitted when new metric is received
```javascript
socket.on('server:update', (data) => {
  // data: { serverId, cpu, ram, disk, timestamp }
});
```

**server:alert**
Emitted when threshold is exceeded
```javascript
socket.on('server:alert', (data) => {
  // data: { serverId, serverName, type, value, threshold, timestamp }
});
```

**server:status-change**
Emitted when server status changes
```javascript
socket.on('server:status-change', (data) => {
  // data: { serverId, oldStatus, newStatus, timestamp }
});
```

---

## Error Handling

All endpoints return consistent error format:

**500 Internal Server Error:**
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Detailed error message (development only)"
}
```

**404 Not Found (Invalid Endpoint):**
```json
{
  "success": false,
  "message": "Endpoint not found"
}
```

---

## Threshold Configuration

Default thresholds (configurable in `.env`):

- **CPU**: Alert if > 80%
- **RAM**: Alert if > 85%
- **Disk**: Alert if < 10% (low disk space)

**Alert Cooldown**: 5 minutes
- Same alert type won't be sent again within 5 minutes
- Prevents email spam

---

## Rate Limiting

Currently no rate limiting implemented.
For production, consider adding:
- Express rate limiter
- Request throttling per IP
- Agent authentication

---

## Testing with curl

**Create metric:**
```bash
curl -X POST http://localhost:3000/api/metrics \
  -H "Content-Type: application/json" \
  -d '{
    "serverId": "675abc123def456789",
    "cpu": 85,
    "ram": 90,
    "disk": 5
  }'
```

**Get latest metrics:**
```bash
curl http://localhost:3000/api/metrics/latest
```

**Get metric history:**
```bash
curl "http://localhost:3000/api/metrics/history?serverId=675abc123def456789&limit=10"
```

**Get stats:**
```bash
curl "http://localhost:3000/api/metrics/stats/675abc123def456789?hours=24"
```
