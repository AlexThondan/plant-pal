const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  plantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Plant', required: true },
  type: { type: String, enum: ['water', 'fertilize', 'repot'], required: true },
  scheduledTime: { type: Date, required: true },
  isSent: { type: Boolean, default: false }
});

module.exports = mongoose.model('Notification', notificationSchema);
