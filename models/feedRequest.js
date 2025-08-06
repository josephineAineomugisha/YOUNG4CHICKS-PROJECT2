const mongoose = require('mongoose');

const feedRequestSchema = new mongoose.Schema({
  farmer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  feedType: {
    type: String,
    required: true,
    enum: ['Starter', 'Grower', 'Finisher', 'Layers Mash', 'Broiler Concentrate']
  },
  numberOfBags: {
    type: Number,
    required: true,
    min: 1
  },
  amountPaid: {
    type: Number,
    default: 0,
    min: 0
  },
  amountDue: {
    type: Number,
    default: 0,
    min: 0
  },
  dateRequested: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Delivered', 'Canceled'],
    default: 'Pending'
  },
  salesRep: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User' // If a sales rep is assigned to fulfill the order
  }
}, { timestamps: true });

module.exports = mongoose.model('FeedRequest', feedRequestSchema);
