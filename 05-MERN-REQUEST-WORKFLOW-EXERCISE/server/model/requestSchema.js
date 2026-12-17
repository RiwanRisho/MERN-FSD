const { Schema, model } = require('mongoose');
const loanTypes = ['HOME', 'PERSONAL', 'EDUCATION', 'VEHICLE'];
const statuses = ['DRAFT', 'PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'];

const schema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  loanType: { type: String, enum: loanTypes, required: true },
  amount: { type: Number, min: 10000, max: 10000000, required: true },
  tenureMonths: {
    type: Number, min: 6, max: 360, required: true,
    validate: [Number.isInteger, 'Tenure must be a whole number']
  },
  purpose: { type: String, trim: true, minlength: 10, maxlength: 200, required: true },
  status: { type: String, enum: statuses, default: 'DRAFT', required: true },
  submittedAt: Date,
  reviewedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  remarks: { type: String, trim: true, maxlength: 300 },
  reviewedAt: Date,
  isDeleted: { type: Boolean, default: false },
  deletedAt: Date
}, { timestamps: true, versionKey: false });

schema.index({ user: 1, isDeleted: 1, createdAt: -1 });
module.exports = model('Request', schema);
