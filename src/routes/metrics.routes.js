const express = require('express');
const router = express.Router();
const metricsController = require('../controllers/metrics.controller');

/**
 * Routes untuk metrics endpoints
 */

// POST /api/metrics - Create new metric
router.post('/', metricsController.createMetric);

// GET /api/metrics/latest - Get latest metrics for all servers
router.get('/latest', metricsController.getLatestMetrics);

// GET /api/metrics/history - Get metric history with filters
router.get('/history', metricsController.getMetricHistory);

// GET /api/metrics/server/:serverId - Get metrics for specific server
router.get('/server/:serverId', metricsController.getMetricsByServer);

// GET /api/metrics/stats/:serverId - Get statistics for specific server
router.get('/stats/:serverId', metricsController.getMetricStats);

module.exports = router;
