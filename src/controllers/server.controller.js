const Server = require('../models/Server');
const Metric = require('../models/Metric');
const alertService = require('../services/alert.service');
const socketService = require('../services/socket.service');

/**
 * Toggle server mode between AUTO and MANUAL
 * PUT /api/servers/:id/mode
 */
exports.toggleMode = async (req, res) => {
  try {
    const { id } = req.params;
    const { mode } = req.body;

    // Validate mode
    if (!mode || !['AUTO', 'MANUAL'].includes(mode)) {
      return res.status(400).json({
        success: false,
        message: 'Mode must be either AUTO or MANUAL'
      });
    }

    // Find and update server
    const server = await Server.findByIdAndUpdate(
      id,
      { mode },
      { new: true }
    );

    if (!server) {
      return res.status(404).json({
        success: false,
        message: 'Server not found'
      });
    }

    // Emit socket event for real-time UI update
    socketService.emitServerUpdate(server);

    res.json({
      success: true,
      message: `Server mode switched to ${mode}`,
      data: server
    });
  } catch (error) {
    console.error('Error toggling server mode:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to toggle server mode',
      error: error.message
    });
  }
};

/**
 * Inject manual health metrics (only works in MANUAL mode)
 * POST /api/servers/:id/manual-metrics
 */
exports.injectManualMetrics = async (req, res) => {
  try {
    const { id } = req.params;
    const { cpu, ram, disk } = req.body;

    // Validate input
    if (cpu === undefined || ram === undefined || disk === undefined) {
      return res.status(400).json({
        success: false,
        message: 'cpu, ram, and disk values are required'
      });
    }

    // Validate ranges (0-100)
    if (cpu < 0 || cpu > 100 || ram < 0 || ram > 100 || disk < 0 || disk > 100) {
      return res.status(400).json({
        success: false,
        message: 'Metric values must be between 0 and 100'
      });
    }

    // Check if server exists and is in MANUAL mode
    const server = await Server.findById(id);
    if (!server) {
      return res.status(404).json({
        success: false,
        message: 'Server not found'
      });
    }

    if (server.mode !== 'MANUAL') {
      return res.status(403).json({
        success: false,
        message: 'Manual metrics injection is only allowed in MANUAL mode. Switch server mode first.'
      });
    }

    // Create metric record (same flow as auto mode)
    const metric = await Metric.create({
      serverId: id,
      cpu,
      ram,
      disk
    });

    // Check thresholds and process alerts (same flow as auto mode)
    await alertService.checkThresholds(metric);

    // Emit socket event for real-time chart update
    socketService.emitServerUpdate(server);

    res.json({
      success: true,
      message: 'Manual metrics injected successfully',
      data: {
        server,
        metric
      }
    });
  } catch (error) {
    console.error('Error injecting manual metrics:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to inject manual metrics',
      error: error.message
    });
  }
};

/**
 * Get all servers
 * GET /api/servers
 */
exports.getAllServers = async (req, res) => {
  try {
    const servers = await Server.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: servers.length,
      data: servers
    });
  } catch (error) {
    console.error('Error fetching servers:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch servers',
      error: error.message
    });
  }
};

/**
 * Get server by ID
 * GET /api/servers/:id
 */
exports.getServerById = async (req, res) => {
  try {
    const { id } = req.params;

    const server = await Server.findById(id);

    if (!server) {
      return res.status(404).json({
        success: false,
        message: 'Server not found'
      });
    }

    res.json({
      success: true,
      data: server
    });
  } catch (error) {
    console.error('Error fetching server:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch server',
      error: error.message
    });
  }
};
