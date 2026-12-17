const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  loanType: { type: String, required: true, enum: ['HOME', 'PERSONAL', 'EDUCATION', 'VEHICLE'] },
  amount: {
    type: Number, required: true,
    min: [10000, 'Amount must be between 10,000 and 10,000,000'],
    max: [10000000, 'Amount must be between 10,000 and 10,000,000'],
    validate: [Number.isInteger, 'Amount must be a whole number']
  },
  tenureMonths: {
    type: Number, required: true, min: 6, max: 360,
    validate: [Number.isInteger, 'Tenure months must be a whole number']
  },
  purpose: { type: String, required: true, trim: true, minlength: 10, maxlength: 200 },
  status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'], default: 'PENDING' },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  remarks: { type: String, trim: true, maxlength: 300 },
  reviewedAt: Date
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model('Request', requestSchema);
