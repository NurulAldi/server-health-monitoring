const mongoose = require('mongoose');

/**
 * Schema untuk Server
 * Menyimpan informasi dasar tentang server yang dimonitor
 */
const serverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    ip: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['online', 'offline', 'warning', 'critical'],
      default: 'online',
    },
    mode: {
      type: String,
      enum: ['AUTO', 'MANUAL'],
      default: 'AUTO',
    },
  },
  {
    timestamps: true, // Otomatis menambahkan createdAt dan updatedAt
  }
);

module.exports = mongoose.model('Server', serverSchema);
