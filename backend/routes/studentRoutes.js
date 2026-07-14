const express = require('express');
const { body } = require('express-validator');
const protect = require('../middleware/auth');
const { isStudent } = require('../middleware/role');
const validate = require('../middleware/validate');
const { uploadProfilePhoto } = require('../middleware/upload');
const {
    getDashboard,
    getProfile,
    updateProfile,
    updateProfilePhoto,
    getAdmission,
    saveAdmission,
    getApplicationStatus,
    getSupportTickets,
    createSupportTicket,
    getFees,
    getPayments,
    createPayment,
    getDocuments,
} = require('../controllers/studentController');

const router = express.Router();

router.use(protect, isStudent);
router.get('/dashboard', getDashboard);
router.get('/profile', getProfile);
router.put('/profile', [
    body('fullName').optional().trim().notEmpty().withMessage('Full name cannot be empty'),
    body('phone').optional({ checkFalsy: true }).trim().isLength({ min: 7, max: 15 }).withMessage('Enter a valid phone number'),
    body('parentPhone').optional({ checkFalsy: true }).trim().isLength({ min: 7, max: 15 }).withMessage('Enter a valid parent phone number'),
    body('percentage').optional({ checkFalsy: true }).isFloat({ min: 0, max: 100 }).withMessage('Percentage must be between 0 and 100'),
    body('cgpa').optional({ checkFalsy: true }).isFloat({ min: 0, max: 10 }).withMessage('CGPA must be between 0 and 10'),
    body('gender').optional({ checkFalsy: true }).isIn(['male', 'female', 'other']).withMessage('Select a valid gender'),
    body('courseInterest').optional({ checkFalsy: true }).isMongoId().withMessage('Select a valid course interest'),
    validate,
], updateProfile);

router.put('/profile/photo', (req, res, next) => {
    uploadProfilePhoto(req, res, (error) => {
        if (error) {
            const message = error.code === 'LIMIT_FILE_SIZE' ? 'Profile photo must be 3MB or smaller' : error.message;
            return res.status(400).json({ message });
        }
        next();
    });
}, updateProfilePhoto);

router.get('/admission', getAdmission);
router.post('/admission', [
    body('programType').optional().isIn(['undergraduate', 'postgraduate', 'diploma', 'certificate', '']).withMessage('Invalid program type'),
    body('percentage').optional({ nullable: true, checkFalsy: true }).isFloat({ min: 0, max: 100 }).withMessage('Percentage must be between 0 and 100'),
    body('course').optional({ nullable: true, checkFalsy: true }).isMongoId().withMessage('Invalid course id'),
    validate,
], saveAdmission);
router.get('/application-status', getApplicationStatus);

router.get('/support', getSupportTickets);
router.post('/support', [
    body('subject').trim().notEmpty().withMessage('Subject is required'),
    body('message').trim().notEmpty().withMessage('Message is required'),
    body('category').optional().trim().notEmpty(),
    validate,
], createSupportTicket);

router.get('/fees', getFees);
router.get('/payments', getPayments);
router.post('/payments', [
    body('amount').isFloat({ min: 0 }).withMessage('Payment amount must be greater than zero'),
    validate,
], createPayment);

router.get('/documents', getDocuments);

module.exports = router;
