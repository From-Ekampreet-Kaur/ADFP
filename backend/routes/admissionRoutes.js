const express = require('express');
const { body, param } = require('express-validator');
const {
    getMyAdmission,
    saveMyAdmission,
    getMyApplicationStatus,
    getAdmissions,
    getAdmission,
    updateAdmission,
} = require('../controllers/admissionController');
const protect = require('../middleware/auth');
const authorize = require('../middleware/role');
const validate = require('../middleware/validate');

const router = express.Router();

router.get('/me', protect, authorize('student'), getMyAdmission);
router.post(
    '/me',
    protect,
    authorize('student'),
    [
        body('programType').optional().isIn(['undergraduate', 'postgraduate', 'diploma', 'certificate', '']).withMessage('Invalid program type'),
        body('percentage').optional({ nullable: true, checkFalsy: true }).isFloat({ min: 0, max: 100 }).withMessage('Percentage must be between 0 and 100').custom((value) => value === '' || value === null || value === undefined || Number.isFinite(Number(value))),
        body('course').optional({ nullable: true, checkFalsy: true }).isString().withMessage('Invalid course id').optional({ values: 'falsy' }),
    ],
    validate,
    saveMyAdmission
);
router.get('/me/status', protect, authorize('student'), getMyApplicationStatus);

router.get('/', protect, authorize('admin'), getAdmissions);
router.get('/:id', protect, authorize('admin'), [param('id').isMongoId().withMessage('Invalid admission id')], validate, getAdmission);
router.put(
    '/:id',
    protect,
    authorize('admin'),
    [
        param('id').isMongoId().withMessage('Invalid admission id'),
        body('status').optional().isIn(['draft', 'submitted', 'under_review', 'document_pending', 'approved', 'rejected']).withMessage('Invalid admission status'),
    ],
    validate,
    updateAdmission
);

module.exports = router;
