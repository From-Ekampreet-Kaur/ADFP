const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    department: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: '' },
    duration: { type: String, required: true, trim: true },
    seats: { type: Number, required: true, min: 0 },
    feeAmount: { type: Number, required: true, min: 0 },
    isPublished: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
