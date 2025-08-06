const mongoose = require('mongoose');

const chickStockSchema = new mongoose.Schema({
  category: { type: String, enum: ['Local', 'Exotic'], required: true },
  type: { type: String, enum: ['Layer', 'Broiler'], required: true },
  quantity: { type: Number, required: true },
  dateAdded: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('ChickStock', chickStockSchema);
