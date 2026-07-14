const express = require('express');
const { body, param } = require('express-validator');
const { getNotifications, createNotification, markAsRead, deleteNotification } = require('../controllers/notificationController');
const protect = require('../middleware/auth');
const authorize = require('../middleware/role');
const validate = require('../middleware/validate');

const router = express.Router();

router.get('/', protect, getNotifications);
router.post(
    '/',
    protect,
    authorize('admin'),
    [
        body('title').trim().notEmpty().withMessage('Title is required'),
        body('message').trim().notEmpty().withMessage('Message is required'),
        body('audience').optional().isIn(['all', 'students', 'admins', 'individual']).withMessage('Invalid audience'),
        body('recipient').optional({ nullable: true, checkFalsy: true }).isMongoId().withMessage('Invalid recipient id'),
    ],
    validate,
    createNotification
);
router.put('/:id/read', protect, [param('id').isMongoId().withMessage('Invalid notification id')], validate, markAsRead);
router.delete('/:id', protect, authorize('admin'), [param('id').isMongoId().withMessage('Invalid notification id')], validate, deleteNotification);

module.exports = router;
