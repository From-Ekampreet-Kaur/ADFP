const Admission = require('../models/Admission');
const Document = require('../models/Document');
const Fee = require('../models/Fee');
const Notification = require('../models/Notification');
const Payment = require('../models/Payment');
const User = require('../models/User');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const safeUser = require('../utils/safeUser');
const sendResponse = require('../utils/sendResponse');

const getDashboard = asyncHandler(async (req, res) => {
    const [admission, fee, unreadNotifications] = await Promise.all([
        Admission.findOne({ student: req.user._id }),
        Fee.findOne({ student: req.user._id }),
        Notification.countDocuments({
            $or: [{ audience: 'all' }, { audience: 'students' }, { recipient: req.user._id }],
            readBy: { $ne: req.user._id },
        }),
    ]);

    sendResponse(res, 200, 'Student dashboard loaded', {
        applicationStatus: admission?.status || 'draft',
        progress: admission?.status === 'approved' ? 100 : admission?.status === 'submitted' ? 50 : 20,
        feeBalance: fee ? fee.balance : 0,
        unreadNotifications,
    });
});

const getProfile = asyncHandler(async (req, res) => {
    sendResponse(res, 200, 'Student profile loaded', safeUser(req.user));
});

const updateProfile = asyncHandler(async (req, res) => {
    const updates = {};

    if (req.body.fullName !== undefined) updates.name = req.body.fullName;
    if (req.body.name !== undefined) updates.name = req.body.name;
    if (req.body.phone !== undefined) updates.phone = req.body.phone;
    if (req.body.address !== undefined) updates.address = req.body.address;
    if (req.body.avatarUrl !== undefined) updates.avatarUrl = req.body.avatarUrl;
    if (req.body.avatar !== undefined) updates.avatarUrl = req.body.avatar;
    if (req.body.parentPhone !== undefined) updates.parentPhone = req.body.parentPhone;
    if (req.body.percentage !== undefined) updates.percentage = req.body.percentage;
    if (req.body.cgpa !== undefined) updates.cgpa = req.body.cgpa;
    if (req.body.gender !== undefined) updates.gender = req.body.gender;
    if (req.body.courseInterest !== undefined) updates.courseInterest = req.body.courseInterest;

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    sendResponse(res, 200, 'Student profile updated', safeUser(user));
});

const updateProfilePhoto = asyncHandler(async (req, res) => {
    if (!req.file) {
        throw new ApiError(400, 'Profile photo is required');
    }

    const user = await User.findByIdAndUpdate(
        req.user._id,
        { avatarUrl: `/uploads/${req.file.filename}` },
        { new: true, runValidators: true }
    );

    sendResponse(res, 200, 'Profile photo updated', safeUser(user));
});

const getAdmission = asyncHandler(async (req, res) => {
    const admission = await Admission.findOne({ student: req.user._id }).populate('course', 'name department feeAmount');
    sendResponse(res, 200, 'Admission loaded', admission);
});

const saveAdmission = asyncHandler(async (req, res) => {
    const updates = {
        programType: req.body.programType,
        preferredCourse: req.body.preferredCourse,
        previousInstitution: req.body.previousInstitution,
        percentage: req.body.percentage,
        status: req.body.submit ? 'submitted' : 'draft',
        submittedAt: req.body.submit ? new Date() : undefined,
    };

    if (req.body.course) {
        updates.course = req.body.course;
    }

    const admission = await Admission.findOneAndUpdate(
        { student: req.user._id },
        {
            $set: updates,
            $push: req.body.submit ? { timeline: { label: 'Application submitted', description: 'Application sent to the admission office.', status: 'done' } } : {},
        },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).populate('course', 'name department feeAmount');

    sendResponse(res, 200, 'Admission saved', admission);
});

const getApplicationStatus = asyncHandler(async (req, res) => {
    const admission = await Admission.findOne({ student: req.user._id });
    if (!admission) throw new ApiError(404, 'Admission record not found');

    sendResponse(res, 200, 'Application status loaded', {
        currentStage: admission.status,
        summary: admission.remarks || 'Your application status is up to date.',
        timeline: admission.timeline,
    });
});

const getSupportTickets = asyncHandler(async (req, res) => {
    const notifications = await Notification.find({ createdBy: req.user._id, audience: 'admins' }).sort({ createdAt: -1 });
    const tickets = notifications.map((notification) => ({
        subject: notification.title.replace(/^Support request: /, ''),
        category: notification.category || 'general',
        status: notification.status || 'open',
        createdAt: notification.createdAt,
    }));

    sendResponse(res, 200, 'Support tickets loaded', tickets);
});

const createSupportTicket = asyncHandler(async (req, res) => {
    const notification = await Notification.create({
        title: `Support request: ${req.body.subject}`,
        message: req.body.message,
        category: req.body.category || 'general',
        status: 'open',
        audience: 'admins',
        createdBy: req.user._id,
        priority: 'normal',
    });

    sendResponse(res, 201, 'Support request created', {
        subject: req.body.subject,
        category: notification.category,
        status: notification.status,
        createdAt: notification.createdAt,
    });
});

const getFees = asyncHandler(async (req, res) => {
    const fee = await Fee.findOne({ student: req.user._id }).populate('course', 'name department');
    sendResponse(res, 200, 'Fee summary loaded', fee);
});

const getPayments = asyncHandler(async (req, res) => {
    const payments = await Payment.find({ student: req.user._id }).populate('fee').sort({ paidAt: -1 });
    sendResponse(res, 200, 'Payment history loaded', payments);
});

const createPayment = asyncHandler(async (req, res) => {
    const fee = await Fee.findOne({ student: req.user._id });
    if (!fee) throw new ApiError(404, 'Fee record not found');

    const amount = Number(req.body.amount);
    if (!amount || amount <= 0) throw new ApiError(400, 'Payment amount must be greater than zero');
    if (amount > fee.balance) throw new ApiError(400, 'Payment amount cannot exceed balance');

    const payment = await Payment.create({
        student: req.user._id,
        fee: fee._id,
        amount,
        method: req.body.method || 'upi',
        transactionId: req.body.transactionId || '',
        status: req.body.status || 'success',
    });

    if (payment.status === 'success') {
        fee.paid += amount;
        await fee.save();
    }

    sendResponse(res, 201, 'Payment created', payment);
});

const getDocuments = asyncHandler(async (req, res) => {
    const documents = await Document.find({ student: req.user._id }).sort({ createdAt: -1 });
    sendResponse(res, 200, 'Documents loaded', documents);
});

const getStudentSummary = asyncHandler(async (req, res) => {
    const [admission, fee, payments, documents] = await Promise.all([
        Admission.findOne({ student: req.user._id }).populate('course', 'name department'),
        Fee.findOne({ student: req.user._id }),
        Payment.find({ student: req.user._id }).sort({ paidAt: -1 }),
        Document.find({ student: req.user._id }).sort({ createdAt: -1 }),
    ]);

    sendResponse(res, 200, 'Student summary loaded', { admission, fee, payments, documents });
});

module.exports = {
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
    getStudentSummary,
};
