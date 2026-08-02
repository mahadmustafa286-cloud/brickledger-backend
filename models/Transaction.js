const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    category: { type: String, default: 'Uncategorized', trim: true },
    amount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['Paid', 'Pending', 'Approved', 'Flagged'],
      default: 'Pending',
    },
    method: { type: String, default: '', trim: true },
    note: { type: String, default: '', trim: true },
    receiptUrl: { type: String, default: '' },
    receiptPublicId: { type: String, default: '' },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Transaction', transactionSchema);
