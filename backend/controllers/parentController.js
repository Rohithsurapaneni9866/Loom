const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const ParentProfile = require('../models/ParentProfile');

// GET /api/parent/my-children
// Returns the logged-in parent's linked children with their student profile details
exports.getMyChildren = async (req, res) => {
    try {
        // req.user is set by the auth middleware from the JWT token
        const parentUserId = req.user?.id || req.user?._id;
        if (!parentUserId) return res.status(401).json({ message: 'Unauthorized' });

        const profile = await ParentProfile.findOne({ user: parentUserId })
            .populate('children', 'name email phone createdAt');

        if (!profile) return res.status(200).json([]);

        // Enrich each child with their StudentProfile data
        const childData = await Promise.all((profile.children || []).map(async (child) => {
            const studentProfile = await StudentProfile.findOne({ user: child._id });
            return {
                id: child._id,
                name: child.name,
                email: child.email,
                phone: child.phone,
                currentClass: studentProfile?.currentClass || '',
                section: studentProfile?.section || '',
                rollNumber: studentProfile?.rollNumber || '',
                bloodGroup: studentProfile?.bloodGroup || '',
                enrolledSubjects: studentProfile?.enrolledSubjects || [],
                admittedSince: child.createdAt
            };
        }));

        res.status(200).json(childData);
    } catch (error) {
        console.error('getMyChildren error:', error);
        res.status(500).json({ message: 'Error fetching children', error: error.message });
    }
};
