const mongoose = require('mongoose');

const feedStocksSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  feedType: { type: String, required: true },
  numberOfBags: { type: Number, required: true },
  amountPaid: { type: Number, default: 0 },
  amountDue: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['Pending', 'Delivered', 'Canceled'],
    default: 'Pending'
  },
}, { timestamps: true });

// ✅ Prevent OverwriteModelError
module.exports = mongoose.models.FeedStocks || mongoose.model('FeedStocks', feedStocksSchema);
