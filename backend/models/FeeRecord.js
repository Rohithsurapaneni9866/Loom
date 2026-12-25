const mongoose = require('mongoose');

const feeRecordSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentName: { type: String, required: true },
    className: { type: String, default: '' },
    section: { type: String, default: '' },
    feeType: { type: String, enum: ['Tuition', 'Transport', 'Exam', 'Library', 'Sports', 'Miscellaneous'], default: 'Tuition' },
    amount: { type: Number, required: true },
    month: { type: String, required: true }, // e.g. "March 2026"
    dueDate: { type: Date, required: true },
    paidDate: { type: Date, default: null },
    status: { type: String, enum: ['paid', 'due', 'overdue'], default: 'due' },
    paymentMethod: { type: String, enum: ['Cash', 'UPI', 'Bank Transfer', 'Cheque', ''], default: '' },
    remarks: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('FeeRecord', feeRecordSchema);
