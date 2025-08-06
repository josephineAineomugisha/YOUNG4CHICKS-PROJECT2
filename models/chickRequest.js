const mongoose = require('mongoose');

const chickRequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, required: true },
  chickType: { type: String, required: true }, 
  quantity: { type: Number, required: true, min: 1 },
  status: {
    type: String,
    enum: ['pending', 'approved', 'dispatched', 'canceled'],
    default: 'pending'
  },
  dateRequests: { type: Date, default: Date.now },
  approvedDate: { type: Date },
  canceledDate: { type: Date },
  rejectionReason: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('ChickRequest', chickRequestSchema);
