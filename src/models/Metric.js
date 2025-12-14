const mongoose = require('mongoose');

/**
 * Schema untuk Metric
 * Menyimpan data health monitoring dari setiap server
 */
const metricSchema = new mongoose.Schema(
  {
    serverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Server',
      required: true,
    },
    cpu: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    ram: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    disk: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Index untuk query yang lebih cepat
metricSchema.index({ serverId: 1, timestamp: -1 });

module.exports = mongoose.model('Metric', metricSchema);
