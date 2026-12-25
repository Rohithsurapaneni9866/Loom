const mongoose = require('mongoose');

const salaryRecordSchema = new mongoose.Schema({
    employee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    employeeName: { type: String, required: true },
    employeeId: { type: String, default: '' },
    designation: { type: String, default: 'Subject Teacher' },
    subjectSpecialization: { type: String, default: '' },
    // Salary Structure
    basicSalary: { type: Number, required: true, default: 0 },
    hra: { type: Number, default: 0 },        // House Rent Allowance
    da: { type: Number, default: 0 },         // Dearness Allowance
    ta: { type: Number, default: 0 },         // Travel Allowance
    otherAllowances: { type: Number, default: 0 },
    // Deductions
    pf: { type: Number, default: 0 },         // Provident Fund
    tds: { type: Number, default: 0 },        // Tax Deducted at Source
    otherDeductions: { type: Number, default: 0 },
    // Computed
    grossSalary: { type: Number, default: 0 },
    netSalary: { type: Number, default: 0 },
    // Payment
    month: { type: String, required: true }, // e.g. "March 2026"
    status: { type: String, enum: ['paid', 'pending'], default: 'pending' },
    paidDate: { type: Date, default: null },
    paymentMethod: { type: String, default: 'Bank Transfer' },
}, { timestamps: true });

module.exports = mongoose.model('SalaryRecord', salaryRecordSchema);
