const express = require('express');
const { body, param } = require('express-validator');
const { getCourses, getCourse, createCourse, updateCourse, deleteCourse } = require('../controllers/courseController');
const protect = require('../middleware/auth');
const authorize = require('../middleware/role');
const validate = require('../middleware/validate');

const router = express.Router();

const courseValidation = [
    body('name').trim().notEmpty().withMessage('Course name is required'),
    body('code').trim().notEmpty().withMessage('Course code is required'),
    body('department').trim().notEmpty().withMessage('Department is required'),
    body('duration').trim().notEmpty().withMessage('Duration is required'),
    body('seats').isInt({ min: 0 }).withMessage('Seats must be a positive number'),
    body('feeAmount').isFloat({ min: 0 }).withMessage('Fee amount must be a positive number'),
];

router.get('/', getCourses);
router.get('/:id', [param('id').isMongoId().withMessage('Invalid course id')], validate, getCourse);
router.post('/', protect, authorize('admin'), courseValidation, validate, createCourse);
router.put('/:id', protect, authorize('admin'), [param('id').isMongoId().withMessage('Invalid course id')], validate, updateCourse);
router.delete('/:id', protect, authorize('admin'), [param('id').isMongoId().withMessage('Invalid course id')], validate, deleteCourse);

module.exports = router;
