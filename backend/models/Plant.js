const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  species: { type: String, required: true },
  location: { type: String },
  wateringFrequency: { type: Number, required: true }, // in days
  fertilizerFrequency: { type: Number, required: true }, // in days
  sunlightRequirement: { type: String },
  imageURL: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Plant', plantSchema);
