const Fee = require('../models/Fee');
const Payment = require('../models/Payment');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

const getStudentFees = asyncHandler(async (req, res) => {
    const fee = await Fee.findOne({ student: req.user._id }).populate('course', 'name department');
    sendResponse(res, 200, 'Fee summary loaded', fee);
});

const getAdminFees = asyncHandler(async (req, res) => {
    const fees = await Fee.find()
        .populate('student', 'name email applicationId')
        .populate('course', 'name department')
        .sort({ updatedAt: -1 });
    sendResponse(res, 200, 'Fee records loaded', fees);
});

const createFee = asyncHandler(async (req, res) => {
    const fee = await Fee.create(req.body);
    sendResponse(res, 201, 'Fee record created', fee);
});

const updateFeeRecord = asyncHandler(async (req, res) => {
    const fee = await Fee.findById(req.params.id);
    if (!fee) throw new ApiError(404, 'Fee record not found');

    Object.assign(fee, req.body);
    await fee.save();

    sendResponse(res, 200, 'Fee record updated', fee);
});

const getPaymentHistory = asyncHandler(async (req, res) => {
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

    const payments = await Payment.find({ student: req.user._id }).sort({ paidAt: -1 });
    sendResponse(res, 201, 'Payment recorded', payments);
});

module.exports = {
    getStudentFees,
    getAdminFees,
    createFee,
    updateFeeRecord,
    getPaymentHistory,
    createPayment,
};
