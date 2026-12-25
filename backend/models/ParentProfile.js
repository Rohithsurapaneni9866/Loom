const mongoose = require('mongoose');

const parentProfileSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    // Linked children (by student User IDs)
    children: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    // Optionally link via student email strings during bulk upload
    childEmails: [{ type: String }],
    occupation: { type: String, default: '' },
    relationship: { type: String, enum: ['Father', 'Mother', 'Guardian', 'Other'], default: 'Guardian' },
    address: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('ParentProfile', parentProfileSchema);
