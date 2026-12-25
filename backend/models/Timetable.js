const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
    className: { type: String, required: true },
    section: { type: String, required: true },
    day: { type: String, required: true },
    subject: { type: String, required: true },
    timeStart: { type: String, required: true },
    timeEnd: { type: String, required: true },
    teacherEmail: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Timetable', timetableSchema);
