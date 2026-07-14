const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    admission: { type: mongoose.Schema.Types.ObjectId, ref: 'Admission' },
    documentType: {
        type: String,
        enum: ['photo', 'identity', 'marksheet', 'transfer_certificate', 'community_certificate', 'other'],
        required: true,
    },
    originalName: { type: String, required: true },
    fileName: { type: String, required: true },
    filePath: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
    remarks: { type: String, trim: true, default: '' },
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    verifiedAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Document', documentSchema);
