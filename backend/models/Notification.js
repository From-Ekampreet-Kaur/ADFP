const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    category: { type: String, trim: true, default: 'general' },
    status: { type: String, enum: ['open', 'resolved', 'closed'], default: 'open' },
    audience: { type: String, enum: ['all', 'students', 'admins', 'individual'], default: 'students' },
    recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    priority: { type: String, enum: ['low', 'normal', 'high'], default: 'normal' },
}, { timestamps: true });

module.exports = mongoose.model('Notification', notificationSchema);
