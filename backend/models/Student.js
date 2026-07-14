const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    applicationId: { type: String, unique: true, required: true },
    phone: { type: String, default: '' },
    dateOfBirth: Date,
    gender: { type: String, enum: ['', 'male', 'female', 'other'], default: '' },
    address: { type: String, default: '' },
    profilePhoto: { type: String, default: '' },
    guardianName: { type: String, default: '' },
    parentName: { type: String, default: '' },
    parentPhone: { type: String, default: '' },
    parentOccupation: { type: String, default: '' },
    qualification: { type: String, default: '' },
    previousQualification: { type: String, default: '' },
    percentage: { type: Number, min: 0, max: 100 },
    cgpa: { type: Number, min: 0, max: 10 },
    courseInterest: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' }
}, { timestamps: true });

studentSchema.statics.nextApplicationId = async function () {
    const year = new Date().getFullYear();
    const count = await this.countDocuments();
    return `CF-${year}-${String(count + 1).padStart(4, '0')}`;
};

module.exports = mongoose.model('Student', studentSchema);
