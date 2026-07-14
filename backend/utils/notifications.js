const Notification = require('../models/Notification');
const User = require('../models/User');

const notifyUser = async ({ userId, title, message, type = 'system', actionUrl = '', metadata = {} }) => {
    if (!userId) return null;
    return Notification.create({
        recipientUser: userId,
        recipientRole: 'student',
        title,
        message,
        type,
        actionUrl,
        metadata
    });
};

const notifyRole = async ({ role, title, message, type = 'system', actionUrl = '', metadata = {} }) => {
    return Notification.create({
        recipientRole: role,
        title,
        message,
        type,
        actionUrl,
        metadata
    });
};

const notifyAllStudents = async ({ title, message, type = 'course', actionUrl = '', metadata = {} }) => {
    const students = await User.find({ role: 'student', isActive: true }).select('_id');
    if (!students.length) return [];
    const payload = students.map((student) => ({
        recipientUser: student._id,
        recipientRole: 'student',
        title,
        message,
        type,
        actionUrl,
        metadata
    }));
    return Notification.insertMany(payload);
};

module.exports = { notifyUser, notifyRole, notifyAllStudents };
