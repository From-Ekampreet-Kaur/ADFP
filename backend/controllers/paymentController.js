const Fee = require('../models/Fee');
const Payment = require('../models/Payment');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

const getMyPayments = asyncHandler(async (req, res) => {
    const payments = await Payment.find({ student: req.user._id }).populate('fee').sort({ paidAt: -1 });
    sendResponse(res, 200, 'Payments loaded', payments);
});

const createMyPayment = asyncHandler(async (req, res) => {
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

const getPayments = asyncHandler(async (req, res) => {
    const payments = await Payment.find(req.query.status ? { status: req.query.status } : {})
        .populate('student', 'name email applicationId')
        .populate('fee')
        .sort({ paidAt: -1 });

    sendResponse(res, 200, 'Payments loaded', payments);
});

const updatePayment = asyncHandler(async (req, res) => {
    const payment = await Payment.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
    });

    if (!payment) throw new ApiError(404, 'Payment not found');
    sendResponse(res, 200, 'Payment updated', payment);
});

module.exports = { getMyPayments, createMyPayment, getPayments, updatePayment };
