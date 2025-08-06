const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  orderType: { type: String, enum: ['Chick', 'Feed'], required: true },
  amountPaid: { type: Number, required: true },
  amountDue: { type: Number },
  datePaid: { type: Date, default: Date.now },
  status: { type: String, enum: ['Pending', 'Complete'], default: 'Pending' },
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
