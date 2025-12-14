const Alert = require('../models/Alert');
const Server = require('../models/Server');
const emailService = require('./email.service');
const socketService = require('./socket.service');
require('dotenv').config();

/**
 * Service untuk mengelola alert system
 */
class AlertService {
  constructor() {
    // Load threshold dari environment variables
    this.thresholds = {
      cpu: parseInt(process.env.THRESHOLD_CPU) || 80,
      ram: parseInt(process.env.THRESHOLD_RAM) || 85,
      disk: parseInt(process.env.THRESHOLD_DISK) || 10,
    };
  }

  /**
   * Cek apakah metric melampaui threshold
   * @param {Object} metric - Data metric yang akan dicek
   */
  async checkThresholds(metric) {
    const alerts = [];

    // Cek CPU threshold
    if (metric.cpu > this.thresholds.cpu) {
      alerts.push({
        type: 'cpu',
        value: metric.cpu,
        threshold: this.thresholds.cpu,
      });
    }

    // Cek RAM threshold
    if (metric.ram > this.thresholds.ram) {
      alerts.push({
        type: 'ram',
        value: metric.ram,
        threshold: this.thresholds.ram,
      });
    }

    // Cek Disk threshold (berbeda, disk rendah adalah masalah)
    if (metric.disk < this.thresholds.disk) {
      alerts.push({
        type: 'disk',
        value: metric.disk,
        threshold: this.thresholds.disk,
      });
    }

    // Proses setiap alert yang terdeteksi
    if (alerts.length > 0) {
      await this.processAlerts(metric.serverId, alerts);
    }
  }

  /**
   * Proses dan simpan alert, kirim email, emit socket event
   * @param {String} serverId - ID server
   * @param {Array} alerts - Array of alerts yang terdeteksi
   */
  async processAlerts(serverId, alerts) {
    try {
      // Ambil informasi server
      const server = await Server.findById(serverId);
      if (!server) {
        console.error('Server not found:', serverId);
        return;
      }

      for (const alertData of alerts) {
        // Cek apakah alert serupa sudah dikirim dalam 5 menit terakhir
        // Untuk menghindari spam email
        const recentAlert = await this.checkRecentAlert(serverId, alertData.type);
        
        if (recentAlert) {
          console.log(`Alert for ${alertData.type} already sent recently, skipping...`);
          continue;
        }

        // Simpan alert ke database
        const alert = new Alert({
          serverId: server._id,
          type: alertData.type,
          value: alertData.value,
          threshold: alertData.threshold,
          sentEmail: false,
          timestamp: new Date(),
        });

        await alert.save();

        // Kirim email alert
        const emailSent = await emailService.sendAlert(
          server,
          alertData.type,
          alertData.value,
          alertData.threshold
        );

        // Update status email
        if (emailSent) {
          alert.sentEmail = true;
          await alert.save();
        }

        // Emit socket event untuk real-time notification
        socketService.emitAlert({
          serverId: server._id,
          serverName: server.name,
          type: alertData.type,
          value: alertData.value,
          threshold: alertData.threshold,
          timestamp: alert.timestamp,
        });

        // Update server status jika perlu
        await this.updateServerStatus(server, alerts);

        console.log(`Alert processed: ${alertData.type} for server ${server.name}`);
      }
    } catch (error) {
      console.error('Error processing alerts:', error.message);
    }
  }

  /**
   * Cek apakah alert serupa sudah dikirim dalam waktu dekat
   * @param {String} serverId - ID server
   * @param {String} type - Jenis alert
   * @returns {Boolean}
   */
  async checkRecentAlert(serverId, type) {
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    
    const recentAlert = await Alert.findOne({
      serverId,
      type,
      timestamp: { $gte: fiveMinutesAgo },
    });

    return recentAlert !== null;
  }

  /**
   * Update status server berdasarkan severity alerts
   * @param {Object} server - Server object
   * @param {Array} alerts - Array of alerts
   */
  async updateServerStatus(server, alerts) {
    const oldStatus = server.status;
    let newStatus = 'online';

    // Tentukan status berdasarkan jumlah dan jenis alert
    if (alerts.length >= 2) {
      newStatus = 'critical';
    } else if (alerts.length === 1) {
      const alert = alerts[0];
      // Critical jika nilai jauh melampaui threshold
      if (alert.type === 'disk' && alert.value < alert.threshold / 2) {
        newStatus = 'critical';
      } else if (alert.type !== 'disk' && alert.value > alert.threshold * 1.2) {
        newStatus = 'critical';
      } else {
        newStatus = 'warning';
      }
    }

    // Update jika status berubah
    if (oldStatus !== newStatus) {
      server.status = newStatus;
      await server.save();
      
      // Emit status change event
      socketService.emitStatusChange(server._id, oldStatus, newStatus);
      
      console.log(`Server ${server.name} status changed: ${oldStatus} -> ${newStatus}`);
    }
  }

  /**
   * Get alert history
   * @param {String} serverId - Optional server ID filter
   * @param {Number} limit - Limit jumlah results
   */
  async getAlertHistory(serverId = null, limit = 50) {
    try {
      const query = serverId ? { serverId } : {};
      
      const alerts = await Alert.find(query)
        .populate('serverId', 'name ip location')
        .sort({ timestamp: -1 })
        .limit(limit);

      return alerts;
    } catch (error) {
      console.error('Error fetching alert history:', error.message);
      throw error;
    }
  }
}

module.exports = new AlertService();
