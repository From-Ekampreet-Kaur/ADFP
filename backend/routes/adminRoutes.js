const express = require('express');
const { body, param } = require('express-validator');
const protect = require('../middleware/auth');
const { isAdmin } = require('../middleware/role');
const validate = require('../middleware/validate');
const {
    dashboard,
    listStudents,
    setStudentStatus,
    listAdmissions,
    reviewAdmission,
    listFees,
    updateFee,
    listCourses,
    createCourse,
    updateCourse,
    softDeleteCourse,
    getReports,
    getDocuments,
    verifyDocument,
    sendNotification,
} = require('../controllers/adminController');

const router = express.Router();

router.use(protect, isAdmin);
router.get('/dashboard', dashboard);
router.get('/students', listStudents);
router.put('/students/:id', [
    param('id').isMongoId().withMessage('Invalid student account'),
    body('status').optional().isIn(['active', 'inactive', 'suspended']).withMessage('Invalid status'),
    body('isActive').optional().isBoolean().withMessage('Status must be true or false'),
    validate,
], setStudentStatus);
router.patch('/students/:userId/status', [
    param('userId').isMongoId().withMessage('Invalid student account'),
    body('isActive').isBoolean().withMessage('Status must be true or false'),
    validate,
], setStudentStatus);
router.get('/admissions', listAdmissions);
router.put('/admissions/:id', [
    param('id').isMongoId().withMessage('Invalid admission'),
    body('status').optional().isIn(['draft', 'submitted', 'under_review', 'document_pending', 'approved', 'rejected']).withMessage('Invalid admission status'),
    body('reviewNote').optional().trim().isLength({ max: 500 }).withMessage('Review note must be 500 characters or fewer'),
    validate,
], reviewAdmission);
router.patch('/admissions/:id', [
    param('id').isMongoId().withMessage('Invalid admission'),
    body('status').optional().isIn(['draft', 'submitted', 'under_review', 'document_pending', 'approved', 'rejected']).withMessage('Invalid admission status'),
    body('reviewNote').optional().trim().isLength({ max: 500 }).withMessage('Review note must be 500 characters or fewer'),
    validate,
], reviewAdmission);
router.get('/fees', listFees);
router.put('/fees/:id', [
    param('id').isMongoId().withMessage('Invalid fee record'),
    body('total').optional().isFloat({ min: 0 }).withMessage('Total amount must be zero or greater'),
    body('paid').optional().isFloat({ min: 0 }).withMessage('Paid amount must be zero or greater'),
    body('dueDate').optional({ checkFalsy: true }).isISO8601().withMessage('Enter a valid due date'),
    validate,
], updateFee);
router.get('/courses', listCourses);
router.post('/courses', [
    body('name').trim().notEmpty().withMessage('Course name is required'),
    body('code').trim().notEmpty().withMessage('Course code is required'),
    body('department').trim().notEmpty().withMessage('Department is required'),
    body('duration').trim().notEmpty().withMessage('Duration is required'),
    body('seats').isInt({ min: 0 }).withMessage('Seats must be a positive number'),
    body('feeAmount').isFloat({ min: 0 }).withMessage('Fee amount must be a positive number'),
    validate,
], createCourse);
router.put('/courses/:id', [
    param('id').isMongoId().withMessage('Invalid course'),
    body('name').optional().trim().notEmpty().withMessage('Course name cannot be empty'),
    body('code').optional().trim().notEmpty().withMessage('Course code cannot be empty'),
    body('department').optional().trim().notEmpty().withMessage('Department cannot be empty'),
    body('duration').optional().trim().notEmpty().withMessage('Duration cannot be empty'),
    body('seats').optional().isInt({ min: 0 }).withMessage('Seats must be a positive number'),
    body('feeAmount').optional().isFloat({ min: 0 }).withMessage('Fee amount must be a positive number'),
    validate,
], updateCourse);
router.delete('/courses/:id', [
    param('id').isMongoId().withMessage('Invalid course'),
    validate,
], softDeleteCourse);
router.get('/reports', getReports);
router.get('/documents', getDocuments);
router.put('/documents/:id', [
    param('id').isMongoId().withMessage('Invalid document id'),
    body('status').optional().isIn(['pending', 'verified', 'rejected']).withMessage('Invalid document status'),
    validate,
], verifyDocument);
router.post('/notifications', [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
    body('audience').optional().isIn(['all', 'students', 'admins', 'individual']).withMessage('Invalid audience'),
    body('recipient').optional({ nullable: true, checkFalsy: true }).isMongoId().withMessage('Invalid recipient id'),
    validate,
], sendNotification);

module.exports = router;
