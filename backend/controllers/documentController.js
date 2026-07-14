const path = require('path');
const Admission = require('../models/Admission');
const Document = require('../models/Document');
const ApiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');
const sendResponse = require('../utils/sendResponse');

const getMyDocuments = asyncHandler(async (req, res) => {
    const documents = await Document.find({ student: req.user._id }).sort({ createdAt: -1 });
    sendResponse(res, 200, 'Documents loaded', documents);
});

const uploadDocument = asyncHandler(async (req, res) => {
    if (!req.file) {
        throw new ApiError(400, 'Document file is required');
    }

    const admission = await Admission.findOne({ student: req.user._id });
    const document = await Document.create({
        student: req.user._id,
        admission: admission?._id,
        documentType: req.body.documentType || 'other',
        originalName: req.file.originalname,
        fileName: req.file.filename,
        filePath: `/uploads/${req.file.filename}`,
        mimeType: req.file.mimetype,
        size: req.file.size,
    });

    sendResponse(res, 201, 'Document uploaded', document);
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

const deleteDocument = asyncHandler(async (req, res) => {
    const document = await Document.findOneAndDelete({
        _id: req.params.id,
        ...(req.user.role === 'student' ? { student: req.user._id } : {}),
    });

    if (!document) throw new ApiError(404, 'Document not found');

    sendResponse(res, 200, 'Document deleted', {
        fileName: path.basename(document.filePath),
    });
});

module.exports = { getMyDocuments, uploadDocument, getDocuments, verifyDocument, deleteDocument };
