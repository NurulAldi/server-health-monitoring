const Metric = require('../models/Metric');
const Server = require('../models/Server');
const alertService = require('../services/alert.service');
const socketService = require('../services/socket.service');

/**
 * Controller untuk handle metrics endpoints
 */
class MetricsController {
  /**
   * POST /api/metrics
   * Menerima data metric dari agent dan simpan ke database
   */
  async createMetric(req, res) {
    try {
      const { serverId, cpu, ram, disk } = req.body;

      // Validasi input
      if (!serverId || cpu === undefined || ram === undefined || disk === undefined) {
        return res.status(400).json({
          success: false,
          message: 'Missing required fields: serverId, cpu, ram, disk',
        });
      }

      // Validasi range nilai
      if (cpu < 0 || cpu > 100 || ram < 0 || ram > 100 || disk < 0 || disk > 100) {
        return res.status(400).json({
          success: false,
          message: 'CPU, RAM, and Disk values must be between 0 and 100',
        });
      }

      // Cek apakah server exists
      const server = await Server.findById(serverId);
      if (!server) {
        return res.status(404).json({
          success: false,
          message: 'Server not found',
        });
      }

      // Buat metric baru
      const metric = new Metric({
        serverId,
        cpu,
        ram,
        disk,
        timestamp: new Date(),
      });

      // Simpan ke database
      await metric.save();

      // Populate server data untuk response
      await metric.populate('serverId', 'name ip location status');

      // Emit socket event untuk real-time update
      socketService.emitServerUpdate({
        _id: metric._id,
        serverId: metric.serverId,
        cpu: metric.cpu,
        ram: metric.ram,
        disk: metric.disk,
        timestamp: metric.timestamp,
      });

      // Cek threshold dan trigger alert jika perlu
      await alertService.checkThresholds(metric);

      // Response success
      res.status(201).json({
        success: true,
        message: 'Metric created successfully',
        data: metric,
      });
    } catch (error) {
      console.error('Error creating metric:', error.message);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message,
      });
    }
  }

  /**
   * GET /api/metrics/latest
   * Ambil metric terbaru untuk setiap server
   */
  async getLatestMetrics(req, res) {
    try {
      // Ambil semua server
      const servers = await Server.find();

      const latestMetrics = [];

      // Untuk setiap server, ambil metric terakhir
      for (const server of servers) {
        const metric = await Metric.findOne({ serverId: server._id })
          .sort({ timestamp: -1 })
          .populate('serverId', 'name ip location status');

        if (metric) {
          latestMetrics.push(metric);
        }
      }

      res.status(200).json({
        success: true,
        count: latestMetrics.length,
        data: latestMetrics,
      });
    } catch (error) {
      console.error('Error fetching latest metrics:', error.message);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message,
      });
    }
  }

  /**
   * GET /api/metrics/history
   * Ambil histori metrics dengan filter optional
   * Query params: serverId, startTime, endTime, limit
   */
  async getMetricHistory(req, res) {
    try {
      const { serverId, startTime, endTime, limit = 100 } = req.query;

      // Build query
      const query = {};

      if (serverId) {
        query.serverId = serverId;
      }

      // Filter berdasarkan time range
      if (startTime || endTime) {
        query.timestamp = {};
        if (startTime) {
          query.timestamp.$gte = new Date(startTime);
        }
        if (endTime) {
          query.timestamp.$lte = new Date(endTime);
        }
      }

      // Execute query
      const metrics = await Metric.find(query)
        .populate('serverId', 'name ip location status')
        .sort({ timestamp: -1 })
        .limit(parseInt(limit));

      res.status(200).json({
        success: true,
        count: metrics.length,
        data: metrics,
      });
    } catch (error) {
      console.error('Error fetching metric history:', error.message);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message,
      });
    }
  }

  /**
   * GET /api/metrics/server/:serverId
   * Ambil metrics untuk server tertentu
   */
  async getMetricsByServer(req, res) {
    try {
      const { serverId } = req.params;
      const { limit = 50 } = req.query;

      // Cek server exists
      const server = await Server.findById(serverId);
      if (!server) {
        return res.status(404).json({
          success: false,
          message: 'Server not found',
        });
      }

      // Ambil metrics
      const metrics = await Metric.find({ serverId })
        .populate('serverId', 'name ip location status')
        .sort({ timestamp: -1 })
        .limit(parseInt(limit));

      res.status(200).json({
        success: true,
        server: {
          id: server._id,
          name: server.name,
          ip: server.ip,
          location: server.location,
          status: server.status,
        },
        count: metrics.length,
        data: metrics,
      });
    } catch (error) {
      console.error('Error fetching metrics by server:', error.message);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message,
      });
    }
  }

  /**
   * GET /api/metrics/stats/:serverId
   * Ambil statistik metrics untuk server (average, min, max)
   */
  async getMetricStats(req, res) {
    try {
      const { serverId } = req.params;
      const { hours = 24 } = req.query;

      // Cek server exists
      const server = await Server.findById(serverId);
      if (!server) {
        return res.status(404).json({
          success: false,
          message: 'Server not found',
        });
      }

      // Hitung waktu mulai
      const startTime = new Date(Date.now() - hours * 60 * 60 * 1000);

      // Aggregate stats
      const stats = await Metric.aggregate([
        {
          $match: {
            serverId: server._id,
            timestamp: { $gte: startTime },
          },
        },
        {
          $group: {
            _id: null,
            avgCpu: { $avg: '$cpu' },
            avgRam: { $avg: '$ram' },
            avgDisk: { $avg: '$disk' },
            minCpu: { $min: '$cpu' },
            minRam: { $min: '$ram' },
            minDisk: { $min: '$disk' },
            maxCpu: { $max: '$cpu' },
            maxRam: { $max: '$ram' },
            maxDisk: { $max: '$disk' },
            count: { $sum: 1 },
          },
        },
      ]);

      res.status(200).json({
        success: true,
        server: {
          id: server._id,
          name: server.name,
        },
        timeRange: {
          hours: parseInt(hours),
          from: startTime,
          to: new Date(),
        },
        stats: stats.length > 0 ? stats[0] : null,
      });
    } catch (error) {
      console.error('Error fetching metric stats:', error.message);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message,
      });
    }
  }
}

module.exports = new MetricsController();
