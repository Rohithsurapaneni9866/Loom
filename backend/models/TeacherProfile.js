const mongoose = require('mongoose');

const teacherProfileSchema = new mongoose.Schema({
    // Link to the main User schema (which holds Name, Email, Phone, Password)
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    // Basic Information
    employeeId: { type: String, unique: true, sparse: true },
    residentialAddress: { type: String },
    profilePhoto: { type: String, default: '' }, // URL to image

    // Professional Qualifications
    highestDegree: { type: String }, // e.g., B.Ed, M.Ed, M.Sc, M.A
    subjectSpecialization: { type: String },
    certifications: [{ type: String }], // e.g., NET, SET, CTET
    additionalTraining: [{ type: String }],

    // Experience
    totalYearsExperience: { type: Number, default: 0 },
    previousSchools: [{ type: String }],
    subjectsHandled: [{ type: String }],
    currentClassesAssigned: [{ type: String }], // Optional: could link to a 'Class' model later

    // Service Record (Current School)
    dateOfJoining: { type: Date },
    yearsOfServiceInInstitution: { type: Number, default: 0 },
    currentDesignation: { type: String, enum: ['Primary Teacher', 'Subject Teacher', 'Head of Department', 'Other'], default: 'Subject Teacher' },
    performanceRatings: [{
        rating: { type: Number, min: 1, max: 5 },
        date: { type: Date, default: Date.now },
        feedback: { type: String }
    }]
}, { timestamps: true });

module.exports = mongoose.model('TeacherProfile', teacherProfileSchema);
