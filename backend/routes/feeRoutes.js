const express = require('express');
const { body, param } = require('express-validator');
const { getStudentFees, getAdminFees, createFee, updateFeeRecord } = require('../controllers/feeController');
const protect = require('../middleware/auth');
const authorize = require('../middleware/role');
const validate = require('../middleware/validate');

const router = express.Router();

router.get('/me', protect, authorize('student'), getStudentFees);
router.get('/', protect, authorize('admin'), getAdminFees);
router.post(
    '/',
    protect,
    authorize('admin'),
    [
        body('student').isMongoId().withMessage('Valid student id is required'),
        body('total').isFloat({ min: 0 }).withMessage('Total fee must be a positive number'),
        body('paid').optional().isFloat({ min: 0 }).withMessage('Paid amount must be a positive number'),
    ],
    validate,
    createFee
);
router.put(
    '/:id',
    protect,
    authorize('admin'),
    [
        param('id').isMongoId().withMessage('Invalid fee id'),
        body('total').optional().isFloat({ min: 0 }).withMessage('Total fee must be a positive number'),
        body('paid').optional().isFloat({ min: 0 }).withMessage('Paid amount must be a positive number'),
    ],
    validate,
    updateFeeRecord
);

module.exports = router;
