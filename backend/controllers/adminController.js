const Admission = require('../models/Admission');
const Course = require('../models/Course');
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
    const [students, applications, pendingDocuments, feeAgg] = await Promise.all([
        User.countDocuments({ role: 'student' }),
        Admission.countDocuments(),
        Document.countDocuments({ status: 'pending' }),
        Payment.aggregate([{ $match: { status: 'success' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
    ]);

    const processed = await Admission.countDocuments({ status: { $in: ['approved', 'rejected'] } });

    sendResponse(res, 200, 'Admin dashboard loaded', {
        students,
        applications,
        pendingDocuments,
        feeCollection: feeAgg[0]?.total || 0,
        processedPercent: applications ? Math.round((processed / applications) * 100) : 0,
    });
});

const getStudents = asyncHandler(async (req, res) => {
    const students = await User.find({ role: 'student' }).sort({ createdAt: -1 });
    sendResponse(res, 200, 'Students loaded', students.map(safeUser));
});

const updateStudent = asyncHandler(async (req, res) => {
    const studentId = req.params.id || req.params.userId;
    const changes = { ...req.body };

    if (typeof req.body.isActive === 'boolean') {
        changes.status = req.body.isActive ? 'active' : 'inactive';
    }

    const student = await User.findOneAndUpdate(
        { _id: studentId, role: 'student' },
        changes,
        { new: true, runValidators: true }
    );

    if (!student) throw new ApiError(404, 'Student not found');
    sendResponse(res, 200, 'Student updated', safeUser(student));
});

const getReports = asyncHandler(async (req, res) => {
    const [totalStudents, approvedAdmissions, rejectedAdmissions, totalPayments] = await Promise.all([
        User.countDocuments({ role: 'student' }),
        Admission.countDocuments({ status: 'approved' }),
        Admission.countDocuments({ status: 'rejected' }),
        Payment.aggregate([{ $match: { status: 'success' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
    ]);

    sendResponse(res, 200, 'Reports loaded', {
        metrics: [
            { label: 'Approved admissions', value: totalStudents ? Math.round((approvedAdmissions / totalStudents) * 100) : 0 },
            { label: 'Rejected admissions', value: totalStudents ? Math.round((rejectedAdmissions / totalStudents) * 100) : 0 },
            { label: 'Fee collection goal', value: Math.min(Math.round(((totalPayments[0]?.total || 0) / 1000000) * 100), 100) },
        ],
    });
});

const getAdminOverview = asyncHandler(async (req, res) => {
    const [courses, fees] = await Promise.all([
        Course.find().sort({ createdAt: -1 }).limit(5),
        Fee.find().populate('student', 'name email').sort({ updatedAt: -1 }).limit(5),
    ]);

    sendResponse(res, 200, 'Admin overview loaded', { courses, fees });
});

const listStudents = getStudents;
const setStudentStatus = updateStudent;
const listAdmissions = asyncHandler(async (req, res) => {
    const admissions = await Admission.find(req.query.status ? { status: req.query.status } : {})
        .populate('student', 'name email applicationId')
        .populate('course', 'name department')
        .sort({ updatedAt: -1 });

    sendResponse(res, 200, 'Admissions loaded', admissions);
});

const reviewAdmission = asyncHandler(async (req, res) => {
    const admission = await Admission.findById(req.params.id);
    if (!admission) throw new ApiError(404, 'Admission not found');

    admission.status = req.body.status || admission.status;
    admission.remarks = req.body.reviewNote || req.body.remarks || admission.remarks;
    admission.reviewedBy = req.user._id;
    admission.reviewedAt = new Date();
    admission.timeline.push({
        label: `Application ${admission.status}`,
        description: admission.remarks || 'Admission status updated by administrator.',
        status: 'active',
    });
    await admission.save();

    if (admission.status === 'approved') {
        const course = admission.course ? await Course.findById(admission.course) : null;
        await Fee.findOneAndUpdate(
            { student: admission.student },
            {
                student: admission.student,
                course: admission.course,
                admission: admission._id,
                total: course?.feeAmount || Number(req.body.totalFee || 0),
            },
            { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
        );
    }

    await Notification.create({
        title: 'Admission status updated',
        message: `Your application is now ${admission.status}.`,
        audience: 'individual',
        recipient: admission.student,
        createdBy: req.user._id,
    });

    sendResponse(res, 200, 'Admission updated', admission);
});

const listFees = asyncHandler(async (req, res) => {
    const fees = await Fee.find()
        .populate('student', 'name email applicationId')
        .populate('course', 'name department')
        .sort({ updatedAt: -1 });

    sendResponse(res, 200, 'Fee records loaded', fees);
});

const updateFee = asyncHandler(async (req, res) => {
    const fee = await Fee.findById(req.params.id);
    if (!fee) throw new ApiError(404, 'Fee record not found');

    Object.assign(fee, req.body);
    await fee.save();

    sendResponse(res, 200, 'Fee record updated', fee);
});

const listCourses = asyncHandler(async (req, res) => {
    const courses = await Course.find().sort({ createdAt: -1 });
    sendResponse(res, 200, 'Courses loaded', courses);
});

const createCourse = asyncHandler(async (req, res) => {
    const course = await Course.create(req.body);
    sendResponse(res, 201, 'Course created', course);
});

const updateCourse = asyncHandler(async (req, res) => {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!course) throw new ApiError(404, 'Course not found');
    sendResponse(res, 200, 'Course updated', course);
});

const softDeleteCourse = asyncHandler(async (req, res) => {
    const course = await Course.findByIdAndUpdate(req.params.id, { isPublished: false }, { new: true, runValidators: true });
    if (!course) throw new ApiError(404, 'Course not found');
    sendResponse(res, 200, 'Course deleted');
});

const getDocuments = asyncHandler(async (req, res) => {
    const filter = req.query.status ? { status: req.query.status } : {};
    const documents = await Document.find(filter)
        .populate('student', 'name email applicationId')
        .populate('admission', 'status preferredCourse')
        .sort({ createdAt: -1 });

    sendResponse(res, 200, 'Documents loaded', documents);
});

const verifyDocument = asyncHandler(async (req, res) => {
    const document = await Document.findById(req.params.id);
    if (!document) throw new ApiError(404, 'Document not found');

    document.status = req.body.status || 'verified';
    document.remarks = req.body.remarks || '';
    document.verifiedBy = req.user._id;
    document.verifiedAt = new Date();
    await document.save();

    sendResponse(res, 200, 'Document verification updated', document);
});

const sendNotification = asyncHandler(async (req, res) => {
    const notification = await Notification.create({ ...req.body, createdBy: req.user._id });
    sendResponse(res, 201, 'Notification created', notification);
});

module.exports = {
    getDashboard,
    dashboard: getDashboard,
    getStudents,
    listStudents,
    updateStudent,
    setStudentStatus,
    getReports,
    getAdminOverview,
    listAdmissions,
    reviewAdmission,
    listFees,
    updateFee,
    listCourses,
    createCourse,
    updateCourse,
    softDeleteCourse,
    getDocuments,
    verifyDocument,
    sendNotification,
};
