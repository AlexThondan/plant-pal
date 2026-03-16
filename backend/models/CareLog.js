const mongoose = require('mongoose');

const careLogSchema = new mongoose.Schema({
  plantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Plant', required: true },
  actionType: { type: String, enum: ['water', 'fertilize', 'repot', 'note'], required: true },
  date: { type: Date, default: Date.now },
  note: { type: String }
});

module.exports = mongoose.model('CareLog', careLogSchema);
