const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    company: { type: String, default: '', trim: true },
    phone: { type: String, default: '', trim: true },
    role: {
      type: String,
      enum: ['CONTRACTOR', 'SUPPLIER', 'VENDOR', 'CONTACT'],
      default: 'CONTACT',
    },
    avatarUrl: { type: String, default: '' },
    totalDisbursed: { type: Number, default: 0 },
    lastPayment: { type: String, default: '' },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Contact', contactSchema);
