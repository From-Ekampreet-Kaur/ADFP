const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    programType: { type: String, enum: ['undergraduate', 'postgraduate', 'diploma', 'certificate', ''], default: '' },
    preferredCourse: { type: String, trim: true, default: '' },
    previousInstitution: { type: String, trim: true, default: '' },
    percentage: { type: Number, min: 0, max: 100 },
    status: {
        type: String,
        enum: ['draft', 'submitted', 'under_review', 'document_pending', 'approved', 'rejected'],
        default: 'draft',
    },
    submittedAt: { type: Date },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reviewedAt: { type: Date },
    remarks: { type: String, trim: true, default: '' },
    timeline: [{
        label: { type: String, required: true },
        description: { type: String, default: '' },
        status: { type: String, enum: ['done', 'active', 'pending'], default: 'pending' },
        date: { type: Date, default: Date.now },
    }],
}, { timestamps: true });

admissionSchema.index({ student: 1 }, { unique: true });

module.exports = mongoose.model('Admission', admissionSchema);
