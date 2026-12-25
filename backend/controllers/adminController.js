const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const TeacherProfile = require('../models/TeacherProfile');
const ParentProfile = require('../models/ParentProfile');
const Timetable = require('../models/Timetable');
const FeeRecord = require('../models/FeeRecord');
const SalaryRecord = require('../models/SalaryRecord');
const bcrypt = require('bcrypt');
const xlsx = require('xlsx');

exports.addSingleStudent = async (req, res) => {
    try {
        const { name, email, phone, password, currentClass, section } = req.body;

        if (!name || !email || !phone) {
            return res.status(400).json({ message: 'Name, email, and phone are required.' });
        }

        let user = await User.findOne({ $or: [{ email }, { phone }] });
        if (user) {
            return res.status(400).json({ message: 'User with this email or phone already exists.' });
        }

        const hashedPassword = await bcrypt.hash(password || 'student123', 10);

        user = new User({ name, email, phone, password: hashedPassword, role: 'student', isVerified: true });
        await user.save();

        const studentProfile = new StudentProfile({
            user: user._id,
            currentClass: currentClass || '',
            section: section || ''
        });
        await studentProfile.save();

        res.status(201).json({ message: 'Student added successfully!', student: { name: user.name, email: user.email } });
    } catch (error) {
        res.status(500).json({ message: 'Error adding student', error: error.message });
    }
};

exports.addMultipleStudents = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload an Excel or CSV file.' });
        }

        // Parse the Excel/CSV file into JSON array
        const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

        const addedStudents = [];
        const errors = [];

        // Iterate through each student record found in the file
        for (const [index, row] of data.entries()) {
            try {
                const { name, email, phone, currentClass, section, password } = row;

                if (!name || !email || !phone) {
                    errors.push(`Row ${index + 2}: Missing required fields (name, email, phone)`);
                    continue;
                }

                let user = await User.findOne({ $or: [{ email }, { phone: String(phone) }] });
                if (user) {
                    errors.push(`Row ${index + 2}: User with email ${email} or phone ${phone} already exists.`);
                    continue;
                }

                const hashedPassword = await bcrypt.hash(String(password || 'student123'), 10);

                user = new User({
                    name,
                    email,
                    phone: String(phone),
                    password: hashedPassword,
                    role: 'student',
                    isVerified: true
                });
                await user.save();

                const studentProfile = new StudentProfile({
                    user: user._id,
                    currentClass: currentClass || '',
                    section: section || ''
                });
                await studentProfile.save();

                addedStudents.push(user.email);
            } catch (err) {
                errors.push(`Row ${index + 2}: ${err.message}`);
            }
        }

        res.status(200).json({
            message: `Processed ${data.length} records. Added ${addedStudents.length} students.`,
            added: addedStudents,
            errors
        });

    } catch (error) {
        res.status(500).json({ message: 'Error processing file', error: error.message });
    }
};

exports.getRecentStudents = async (req, res) => {
    try {
        // Find 10 most recent students
        const students = await User.find({ role: 'student' })
            .sort({ createdAt: -1 })
            .limit(5)
            .select('name createdAt');

        // Map their profile classes
        const studentData = await Promise.all(students.map(async (student) => {
            const profile = await StudentProfile.findOne({ user: student._id }).select('currentClass section');
            return {
                id: student._id,
                name: student.name,
                currentClass: profile?.currentClass || 'N/A',
                section: profile?.section || '',
                createdAt: student.createdAt,
                status: 'Admitted'
            };
        }));

        res.status(200).json(studentData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching recent students', error: error.message });
    }
};

exports.getAllStudents = async (req, res) => {
    try {
        const students = await User.find({ role: 'student' }).sort({ createdAt: -1 }).select('-password');
        const studentData = await Promise.all(students.map(async (student) => {
            const profile = await StudentProfile.findOne({ user: student._id });
            return {
                id: student._id,
                name: student.name,
                email: student.email,
                phone: student.phone,
                currentClass: profile?.currentClass || 'N/A',
                section: profile?.section || '',
                createdAt: student.createdAt,
                status: 'Admitted'
            };
        }));
        res.status(200).json(studentData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching students', error: error.message });
    }
};

exports.getDashboardStats = async (req, res) => {
    try {
        const totalStudents = await User.countDocuments({ role: 'student' });
        const totalTeachers = await User.countDocuments({ role: 'teacher' });

        res.status(200).json({
            totalStudents,
            totalTeachers,
            feeCollection: '85%', // Temporarily static placeholder
            systemAlerts: 3 // Temporarily static placeholder
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stats', error: error.message });
    }
};

exports.deleteStudents = async (req, res) => {
    try {
        const { studentIds } = req.body;

        if (!studentIds || !Array.isArray(studentIds) || studentIds.length === 0) {
            return res.status(400).json({ message: 'No student IDs provided for deletion.' });
        }

        // Delete from User collection
        await User.deleteMany({ _id: { $in: studentIds }, role: 'student' });
        // Delete from StudentProfile collection
        await StudentProfile.deleteMany({ user: { $in: studentIds } });

        res.status(200).json({ message: 'Selected students successfully removed.' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting students', error: error.message });
    }
};

exports.addSingleTeacher = async (req, res) => {
    try {
        const { name, email, phone, password, employeeId, subjectSpecialization } = req.body;

        if (!name || !email || !phone) {
            return res.status(400).json({ message: 'Name, email, and phone are required.' });
        }

        let user = await User.findOne({ $or: [{ email }, { phone }] });
        if (user) {
            return res.status(400).json({ message: 'User with this email or phone already exists.' });
        }

        const hashedPassword = await bcrypt.hash(password || 'teacher123', 10);

        user = new User({ name, email, phone, password: hashedPassword, role: 'teacher', isVerified: true });
        await user.save();

        const teacherProfile = new TeacherProfile({
            user: user._id,
            employeeId: employeeId || '',
            subjectSpecialization: subjectSpecialization || ''
        });
        await teacherProfile.save();

        res.status(201).json({ message: 'Teacher added successfully!', teacher: { name: user.name, email: user.email } });
    } catch (error) {
        res.status(500).json({ message: 'Error adding teacher', error: error.message });
    }
};

exports.addMultipleTeachers = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload an Excel or CSV file.' });
        }

        const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

        const addedTeachers = [];
        const errors = [];

        for (const [index, row] of data.entries()) {
            try {
                const { name, email, phone, employeeId, subjectSpecialization, password } = row;

                if (!name || !email || !phone) {
                    errors.push(`Row ${index + 2}: Missing required fields (name, email, phone)`);
                    continue;
                }

                let user = await User.findOne({ $or: [{ email }, { phone: String(phone) }] });
                if (user) {
                    errors.push(`Row ${index + 2}: User with email ${email} already exists.`);
                    continue;
                }

                const hashedPassword = await bcrypt.hash(String(password || 'teacher123'), 10);

                user = new User({
                    name, email, phone: String(phone), password: hashedPassword, role: 'teacher', isVerified: true
                });
                await user.save();

                const teacherProfile = new TeacherProfile({
                    user: user._id,
                    employeeId: employeeId || '',
                    subjectSpecialization: subjectSpecialization || ''
                });
                await teacherProfile.save();

                addedTeachers.push(user.email);
            } catch (err) {
                errors.push(`Row ${index + 2}: ${err.message}`);
            }
        }

        res.status(200).json({
            message: `Processed ${data.length} records. Added ${addedTeachers.length} teachers.`,
            added: addedTeachers,
            errors
        });

    } catch (error) {
        res.status(500).json({ message: 'Error processing file', error: error.message });
    }
};

// --- TEACHER LISTING ---
exports.getAllTeachers = async (req, res) => {
    try {
        const teachers = await User.find({ role: 'teacher' }).sort({ createdAt: -1 }).select('-password');
        const teacherData = await Promise.all(teachers.map(async (teacher) => {
            const profile = await TeacherProfile.findOne({ user: teacher._id });
            return {
                id: teacher._id,
                name: teacher.name,
                email: teacher.email,
                phone: teacher.phone,
                employeeId: profile?.employeeId || 'N/A',
                subjectSpecialization: profile?.subjectSpecialization || 'N/A',
                designation: profile?.currentDesignation || 'Subject Teacher',
                createdAt: teacher.createdAt,
            };
        }));
        res.status(200).json(teacherData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching teachers', error: error.message });
    }
};

// --- TIMETABLE ---
exports.addSingleTimetable = async (req, res) => {
    try {
        const { className, section, day, subject, timeStart, timeEnd, teacherEmail } = req.body;
        if (!className || !section || !day || !subject || !timeStart || !timeEnd) {
            return res.status(400).json({ message: 'All fields are required.' });
        }
        const entry = new Timetable({ className, section, day, subject, timeStart, timeEnd, teacherEmail });
        await entry.save();
        res.status(201).json({ message: 'Timetable entry added successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error adding timetable entry', error: error.message });
    }
};

exports.addMultipleTimetables = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'Please upload an Excel or CSV file.' });

        const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
        const data = xlsx.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);

        const added = [];
        const errors = [];

        for (const [i, row] of data.entries()) {
            const { className, section, day, subject, timeStart, timeEnd, teacherEmail } = row;
            if (!className || !section || !day || !subject || !timeStart || !timeEnd) {
                errors.push(`Row ${i + 2}: Missing required fields.`);
                continue;
            }
            try {
                await Timetable.create({ className: String(className), section, day, subject, timeStart, timeEnd, teacherEmail: teacherEmail || '' });
                added.push(`${className}-${section} ${day} ${subject}`);
            } catch (err) {
                errors.push(`Row ${i + 2}: ${err.message}`);
            }
        }
        res.status(200).json({ message: `Processed ${data.length} records. Added ${added.length} timetable entries.`, added, errors });
    } catch (error) {
        res.status(500).json({ message: 'Error processing timetable file', error: error.message });
    }
};

exports.getAllTimetables = async (req, res) => {
    try {
        const entries = await Timetable.find().sort({ className: 1, day: 1, timeStart: 1 });
        res.status(200).json(entries);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching timetables', error: error.message });
    }
};

// --- PARENT MANAGEMENT ---
exports.addSingleParent = async (req, res) => {
    try {
        const { name, email, phone, password, relationship, occupation, childEmail } = req.body;
        if (!name || !email || !phone) {
            return res.status(400).json({ message: 'Name, email, and phone are required.' });
        }
        let user = await User.findOne({ $or: [{ email }, { phone }] });
        if (user) return res.status(400).json({ message: 'User with this email or phone already exists.' });

        const hashedPassword = await bcrypt.hash(password || 'parent123', 10);
        user = new User({ name, email, phone, password: hashedPassword, role: 'parent', isVerified: true });
        await user.save();

        // Try to link child by email
        let childIds = [];
        if (childEmail) {
            const child = await User.findOne({ email: childEmail, role: 'student' });
            if (child) childIds = [child._id];
        }

        const profile = new ParentProfile({
            user: user._id,
            children: childIds,
            childEmails: childEmail ? [childEmail] : [],
            relationship: relationship || 'Guardian',
            occupation: occupation || ''
        });
        await profile.save();

        res.status(201).json({ message: 'Parent account created successfully!', parent: { name: user.name, email: user.email } });
    } catch (error) {
        res.status(500).json({ message: 'Error adding parent', error: error.message });
    }
};

exports.addMultipleParents = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'Please upload an Excel or CSV file.' });

        const workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
        const data = xlsx.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { defval: '' });

        const added = [];
        const errors = [];

        for (const [i, row] of data.entries()) {
            // Force all values to strings to handle xlsx numeric coercion
            const name = String(row.name || '').trim();
            const email = String(row.email || '').trim();
            const phone = String(row.phone || '').trim();
            const relationship = String(row.relationship || 'Guardian').trim();
            const occupation = String(row.occupation || '').trim();
            const childEmail = String(row.childEmail || '').trim();
            const password = String(row.password || 'parent123').trim();

            if (!name || !email || !phone) {
                errors.push(`Row ${i + 2}: Missing required fields (name, email, phone).`);
                continue;
            }
            try {
                let user = await User.findOne({ $or: [{ email }, { phone }] });
                if (user) { errors.push(`Row ${i + 2}: User with email ${email} already exists.`); continue; }

                const hashedPassword = await bcrypt.hash(password, 10);
                user = new User({ name, email, phone, password: hashedPassword, role: 'parent', isVerified: true });
                await user.save();

                let childIds = [];
                if (childEmail) {
                    const child = await User.findOne({ email: childEmail, role: 'student' });
                    if (child) childIds = [child._id];
                }

                await ParentProfile.create({
                    user: user._id,
                    children: childIds,
                    childEmails: childEmail ? [childEmail] : [],
                    relationship,
                    occupation
                });
                added.push(email);
            } catch (err) {
                console.error(`Row ${i + 2} error:`, err.message);
                errors.push(`Row ${i + 2}: ${err.message}`);
            }
        }
        res.status(200).json({
            message: `Processed ${data.length} records. Added ${added.length} parent accounts.`,
            added,
            errors
        });
    } catch (error) {
        console.error('addMultipleParents outer error:', error);
        res.status(500).json({ message: 'Error processing file', error: error.message });
    }
};

exports.getAllParents = async (req, res) => {
    try {
        const parents = await User.find({ role: 'parent' }).sort({ createdAt: -1 }).select('-password');
        const parentData = await Promise.all(parents.map(async (parent) => {
            const profile = await ParentProfile.findOne({ user: parent._id }).populate('children', 'name email');
            return {
                id: parent._id,
                name: parent.name,
                email: parent.email,
                phone: parent.phone,
                relationship: profile?.relationship || 'Guardian',
                occupation: profile?.occupation || 'N/A',
                children: profile?.children || [],
                childEmails: profile?.childEmails || [],
                createdAt: parent.createdAt
            };
        }));
        res.status(200).json(parentData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching parents', error: error.message });
    }
};

// Bidirectional sync: link ParentProfile.children ↔ StudentProfile.parentsReference
exports.syncParentChildLinks = async (req, res) => {
    try {
        const allParentProfiles = await ParentProfile.find();
        let linked = 0;
        let skipped = 0;

        for (const profile of allParentProfiles) {
            if (!profile.childEmails || profile.childEmails.length === 0) { skipped++; continue; }

            const resolvedChildIds = [];

            for (const email of profile.childEmails) {
                if (!email || !email.trim()) continue;
                const studentUser = await User.findOne({ email: email.trim(), role: 'student' });
                if (!studentUser) continue;

                resolvedChildIds.push(studentUser._id);

                // Update StudentProfile.parentsReference (add parent if not already there)
                await StudentProfile.findOneAndUpdate(
                    { user: studentUser._id },
                    { $addToSet: { parentsReference: profile.user } }
                );
            }

            if (resolvedChildIds.length > 0) {
                // Update ParentProfile.children (replace with resolved IDs)
                profile.children = resolvedChildIds;
                await profile.save();
                linked++;
            }
        }

        res.status(200).json({
            message: `Sync complete. Linked ${linked} parent(s). Skipped ${skipped} without childEmails.`,
            linked, skipped
        });
    } catch (error) {
        console.error('syncParentChildLinks error:', error);
        res.status(500).json({ message: 'Error syncing parent-child links', error: error.message });
    }
};

// ===================== FEE MANAGEMENT =====================

// Auto-generate monthly fee records for all students
exports.generateFeeRecords = async (req, res) => {
    try {
        const { month, amount, feeType, dueDate } = req.body;
        if (!month || !amount || !dueDate) {
            return res.status(400).json({ message: 'month, amount, and dueDate are required.' });
        }
        const students = await User.find({ role: 'student' });
        const created = [];
        for (const student of students) {
            const profile = await StudentProfile.findOne({ user: student._id });
            const existing = await FeeRecord.findOne({ student: student._id, month, feeType: feeType || 'Tuition' });
            if (existing) continue;
            const record = await FeeRecord.create({
                student: student._id,
                studentName: student.name,
                className: profile?.currentClass || '',
                section: profile?.section || '',
                feeType: feeType || 'Tuition',
                amount: Number(amount),
                month,
                dueDate: new Date(dueDate),
                status: 'due'
            });
            created.push(record._id);
        }
        res.status(200).json({ message: `Generated ${created.length} fee records for ${month}.` });
    } catch (error) {
        res.status(500).json({ message: 'Error generating fee records', error: error.message });
    }
};

exports.getAllFeeRecords = async (req, res) => {
    try {
        const { status } = req.query;
        const filter = status ? { status } : {};
        const records = await FeeRecord.find(filter).sort({ dueDate: 1, studentName: 1 });
        res.status(200).json(records);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching fee records', error: error.message });
    }
};

exports.markFeePaid = async (req, res) => {
    try {
        const { recordId, paymentMethod } = req.body;
        const record = await FeeRecord.findByIdAndUpdate(
            recordId,
            { status: 'paid', paidDate: new Date(), paymentMethod: paymentMethod || 'Cash' },
            { new: true }
        );
        if (!record) return res.status(404).json({ message: 'Fee record not found.' });
        res.status(200).json({ message: 'Fee marked as paid.', record });
    } catch (error) {
        res.status(500).json({ message: 'Error updating fee record', error: error.message });
    }
};

// ===================== SALARY MANAGEMENT =====================

exports.generateSalaryRecords = async (req, res) => {
    try {
        const { month } = req.body;
        if (!month) return res.status(400).json({ message: 'month is required.' });

        const teachers = await User.find({ role: 'teacher' });
        const created = [];

        for (const teacher of teachers) {
            const profile = await TeacherProfile.findOne({ user: teacher._id });
            const existing = await SalaryRecord.findOne({ employee: teacher._id, month });
            if (existing) continue;

            // Default Indian school salary structure
            const basicSalary = 30000;
            const hra = Math.round(basicSalary * 0.40);   // 40% HRA
            const da = Math.round(basicSalary * 0.17);    // 17% DA
            const ta = 1500;
            const otherAllowances = 2000;
            const grossSalary = basicSalary + hra + da + ta + otherAllowances;
            const pf = Math.round(basicSalary * 0.12);    // 12% PF
            const tds = Math.round(grossSalary * 0.05);   // 5% TDS estimate
            const netSalary = grossSalary - pf - tds;

            await SalaryRecord.create({
                employee: teacher._id,
                employeeName: teacher.name,
                employeeId: profile?.employeeId || '',
                designation: profile?.currentDesignation || 'Subject Teacher',
                subjectSpecialization: profile?.subjectSpecialization || '',
                basicSalary, hra, da, ta, otherAllowances,
                pf, tds, otherDeductions: 0,
                grossSalary, netSalary,
                month, status: 'pending'
            });
            created.push(teacher.name);
        }
        res.status(200).json({ message: `Generated ${created.length} salary records for ${month}.`, created });
    } catch (error) {
        res.status(500).json({ message: 'Error generating salary records', error: error.message });
    }
};

exports.getAllSalaryRecords = async (req, res) => {
    try {
        const { month } = req.query;
        const filter = month ? { month } : {};
        const records = await SalaryRecord.find(filter).sort({ employeeName: 1 });
        res.status(200).json(records);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching salary records', error: error.message });
    }
};

exports.markSalaryPaid = async (req, res) => {
    try {
        const { recordId } = req.body;
        const record = await SalaryRecord.findByIdAndUpdate(
            recordId,
            { status: 'paid', paidDate: new Date() },
            { new: true }
        );
        if (!record) return res.status(404).json({ message: 'Salary record not found.' });
        res.status(200).json({ message: 'Salary marked as paid.', record });
    } catch (error) {
        res.status(500).json({ message: 'Error updating salary record', error: error.message });
    }
};

