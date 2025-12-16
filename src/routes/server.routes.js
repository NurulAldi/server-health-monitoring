const express = require('express');
const router = express.Router();
const serverController = require('../controllers/server.controller');

// PUT /api/servers/:id/mode - Toggle server mode (AUTO/MANUAL)
router.put('/:id/mode', serverController.toggleMode);

// POST /api/servers/:id/manual-metrics - Inject manual health metrics
router.post('/:id/manual-metrics', serverController.injectManualMetrics);

// GET /api/servers - Get all servers
router.get('/', serverController.getAllServers);

// GET /api/servers/:id - Get server by ID
router.get('/:id', serverController.getServerById);

module.exports = router;
