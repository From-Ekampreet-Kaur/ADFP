const Notification = require('../models/Notification');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

const getNotifications = asyncHandler(async (req, res) => {
    const audience = req.user.role === 'admin' ? 'admins' : 'students';
    const notifications = await Notification.find({
        $or: [
            { audience: 'all' },
            { audience },
            { recipient: req.user._id },
            { createdBy: req.user._id },
        ],
    }).sort({ createdAt: -1 });

    const data = notifications.map((notification) => ({
        id: notification._id,
        title: notification.title,
        message: notification.message,
        audience: notification.audience,
        priority: notification.priority,
        read: notification.readBy.some((id) => id.equals(req.user._id)),
        createdAt: notification.createdAt,
    }));

    sendResponse(res, 200, 'Notifications loaded', data);
});

const createNotification = asyncHandler(async (req, res) => {
    const notification = await Notification.create({
        ...req.body,
        createdBy: req.user._id,
    });

    sendResponse(res, 201, 'Notification created', notification);
});

const markAsRead = asyncHandler(async (req, res) => {
    const notification = await Notification.findById(req.params.id);
    if (!notification) throw new ApiError(404, 'Notification not found');

    if (!notification.readBy.some((id) => id.equals(req.user._id))) {
        notification.readBy.push(req.user._id);
        await notification.save();
    }

    sendResponse(res, 200, 'Notification marked as read', notification);
});

const deleteNotification = asyncHandler(async (req, res) => {
    const notification = await Notification.findByIdAndDelete(req.params.id);
    if (!notification) throw new ApiError(404, 'Notification not found');
    sendResponse(res, 200, 'Notification deleted');
});

module.exports = { getNotifications, createNotification, markAsRead, deleteNotification };
