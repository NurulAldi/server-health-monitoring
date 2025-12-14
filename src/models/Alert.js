const mongoose = require('mongoose');

/**
 * Schema untuk Alert
 * Menyimpan riwayat alert yang dikirim ketika threshold terlampaui
 */
const alertSchema = new mongoose.Schema(
  {
    serverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Server',
      required: true,
    },
    type: {
      type: String,
      enum: ['cpu', 'ram', 'disk'],
      required: true,
    },
    value: {
      type: Number,
      required: true,
    },
    threshold: {
      type: Number,
      required: true,
    },
    sentEmail: {
      type: Boolean,
      default: false,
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

// Index untuk query alert berdasarkan server dan waktu
alertSchema.index({ serverId: 1, timestamp: -1 });

module.exports = mongoose.model('Alert', alertSchema);
