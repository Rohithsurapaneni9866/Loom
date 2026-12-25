const express = require('express');
const router = express.Router();
const multer = require('multer');
const adminController = require('../controllers/adminController');

// Multer in-memory storage configuration
// This stores uploaded files temporarily in RAM so we can pass the buffer directly to xlsx
const upload = multer({ storage: multer.memoryStorage() });

// Add a single student
router.post('/students/single', adminController.addSingleStudent);

// Add multiple students via Excel or CSV
router.post('/students/bulk', upload.single('file'), adminController.addMultipleStudents);

// Add a single teacher
router.post('/teachers/single', adminController.addSingleTeacher);

// Add multiple teachers via Excel or CSV
router.post('/teachers/bulk', upload.single('file'), adminController.addMultipleTeachers);

// Get all students
router.get('/students', adminController.getAllStudents);

// Get recent students
router.get('/students/recent', adminController.getRecentStudents);

// Get global stats
router.get('/dashboard-stats', adminController.getDashboardStats);

// Delete selected students
router.post('/students/delete', adminController.deleteStudents);

// Get all teachers
router.get('/teachers', adminController.getAllTeachers);

// Timetable routes
router.post('/timetable/single', adminController.addSingleTimetable);
router.post('/timetable/bulk', upload.single('file'), adminController.addMultipleTimetables);
router.get('/timetable', adminController.getAllTimetables);

// Parent routes
router.post('/parents/single', adminController.addSingleParent);
router.post('/parents/bulk', upload.single('file'), adminController.addMultipleParents);
router.get('/parents', adminController.getAllParents);
router.post('/parents/sync-links', adminController.syncParentChildLinks);

// Fee Management routes
router.post('/fees/generate', adminController.generateFeeRecords);
router.get('/fees', adminController.getAllFeeRecords);
router.post('/fees/mark-paid', adminController.markFeePaid);

// Salary Management routes
router.post('/salary/generate', adminController.generateSalaryRecords);
router.get('/salary', adminController.getAllSalaryRecords);
router.post('/salary/mark-paid', adminController.markSalaryPaid);

module.exports = router;
