const mongoose = require('mongoose');

const sensorDataSchema = new mongoose.Schema(
  {
    temperature: {
      type: Number,
      required: true,
    },
    humidity: {
      type: Number,
      required: true,
    },
    coolingActive: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['normal', 'warning', 'critical'],
      default: 'normal',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SensorData', sensorDataSchema);