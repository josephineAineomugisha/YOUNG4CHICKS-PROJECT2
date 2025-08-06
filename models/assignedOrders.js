const mongoose = require('mongoose');

const assignedOrderSchema = new mongoose.Schema({
  salesRep: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  orderType: String, // chick or feed
  category: String,
  quantity: Number,
  farmerType: String,
  status: { type: String, enum: ['pending', 'dispatched', 'completed'], default: 'pending' },
  dateAssigned: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AssignedOrder', assignedOrderSchema);
