const Admission = require('../models/Admission');
const Course = require('../models/Course');
const Fee = require('../models/Fee');
const Notification = require('../models/Notification');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

const getMyAdmission = asyncHandler(async (req, res) => {
    const admission = await Admission.findOne({ student: req.user._id }).populate('course', 'name department feeAmount');
    sendResponse(res, 200, 'Admission loaded', admission);
});

const saveMyAdmission = asyncHandler(async (req, res) => {
    const updates = {
        programType: req.body.programType,
        preferredCourse: req.body.preferredCourse,
        previousInstitution: req.body.previousInstitution,
        percentage: req.body.percentage,
        status: req.body.submit ? 'submitted' : 'draft',
        submittedAt: req.body.submit ? new Date() : undefined,
    };

    if (req.body.course) {
        const course = await Course.findById(req.body.course);
        if (!course) throw new ApiError(404, 'Selected course not found');
        updates.course = course._id;
    }

    const admission = await Admission.findOneAndUpdate(
        { student: req.user._id },
        {
            $set: updates,
            $push: req.body.submit
                ? { timeline: { label: 'Application submitted', description: 'Application sent to the admission office.', status: 'done' } }
                : {},
        },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).populate('course', 'name department feeAmount');

    sendResponse(res, 200, 'Admission saved', admission);
});

const getMyApplicationStatus = asyncHandler(async (req, res) => {
    const admission = await Admission.findOne({ student: req.user._id });
    if (!admission) throw new ApiError(404, 'Admission record not found');

    sendResponse(res, 200, 'Application status loaded', {
        currentStage: admission.status,
        summary: admission.remarks || 'Your application status is up to date.',
        timeline: admission.timeline,
    });
});

const getAdmissions = asyncHandler(async (req, res) => {
    const admissions = await Admission.find(req.query.status ? { status: req.query.status } : {})
        .populate('student', 'name email applicationId')
        .populate('course', 'name department')
        .sort({ updatedAt: -1 });

    sendResponse(res, 200, 'Admissions loaded', admissions);
});

const getAdmission = asyncHandler(async (req, res) => {
    const admission = await Admission.findById(req.params.id)
        .populate('student', 'name email applicationId')
        .populate('course', 'name department feeAmount');

    if (!admission) throw new ApiError(404, 'Admission not found');
    sendResponse(res, 200, 'Admission loaded', admission);
});

const updateAdmission = asyncHandler(async (req, res) => {
    const admission = await Admission.findById(req.params.id);
    if (!admission) throw new ApiError(404, 'Admission not found');

    admission.status = req.body.status || admission.status;
    admission.remarks = req.body.remarks ?? admission.remarks;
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

module.exports = {
    getMyAdmission,
    saveMyAdmission,
    getMyApplicationStatus,
    getAdmissions,
    getAdmission,
    updateAdmission,
};
