const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema({
    // Link to the main User schema (which holds Name, Email, Phone, Password)
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    // Basic Details
    studentId: { type: String, unique: true, sparse: true }, // e.g., Admission Number
    dateOfBirth: { type: Date },
    bloodGroup: { type: String },
    residentialAddress: { type: String },
    profilePhoto: { type: String, default: '' }, // URL to image

    // Academic Placement
    currentClass: { type: String }, // e.g., 'Grade 10'
    section: { type: String }, // e.g., 'A'
    rollNumber: { type: String },

    // Academic Records
    academicRecords: [{
        term: { type: String }, // e.g., 'Mid-Term', 'Final'
        academicYear: { type: String }, // e.g., '2025-2026'
        subjects: [{
            subjectName: { type: String },
            internalMarks: { type: Number, default: 0 },
            examMarks: { type: Number, default: 0 },
            totalMarks: { type: Number, default: 0 },
            grade: { type: String }
        }],
        overallGrade: { type: String },
        performanceSummary: { type: String }
    }],

    // Timetable & Schedule (Links to assigned subjects/teachers)
    // Detailed Timetable might be its own independent database collection linked to 'currentClass',
    // but we can store personalized electives or subjects here.
    enrolledSubjects: [{ type: String }],

    // Sports Activities
    sportsActivities: [{
        game: { type: String }, // e.g., 'Cricket', 'Football', 'Athletics'
        participationLevel: { type: String, enum: ['School', 'Inter-School', 'District', 'State', 'National', 'None'], default: 'None' },
        achievements: { type: String }, // e.g., '1st Place in 100m Dash'
        dateOfParticipation: { type: Date }
    }],

    // Extracurricular Involvement
    extracurriculars: [{
        activityType: { type: String }, // e.g., 'Cultural Program', 'Debate', 'Music', 'Dance'
        leadershipRole: { type: String }, // e.g., 'Club President', 'Team Captain', 'Participant'
        achievements: { type: String },
        dateOfParticipation: { type: Date }
    }],

    // Parents / Guardians Reference (Could link to Parent role Users later)
    parentsReference: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]

}, { timestamps: true });

module.exports = mongoose.model('StudentProfile', studentProfileSchema);
