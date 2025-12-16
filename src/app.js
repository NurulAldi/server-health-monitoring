const express = require('express');
const cors = require('cors');
const metricsRoutes = require('./routes/metrics.routes');
const serverRoutes = require('./routes/server.routes');

/**
 * Express App Configuration
 */
const app = express();

// Middleware
app.use(cors()); // Enable CORS untuk semua routes
app.use(express.json()); // Parse JSON request body
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Server Health Monitoring System API',
    version: '1.0.0',
    status: 'running',
    timestamp: new Date(),
  });
});

// API Routes
app.use('/api/metrics', metricsRoutes);
app.use('/api/servers', serverRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found',
  });
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

module.exports = app;
