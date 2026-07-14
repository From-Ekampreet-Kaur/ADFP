const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    applicationId: { type: String, unique: true, sparse: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
    status: { type: String, enum: ['active', 'inactive', 'suspended'], default: 'active' },
    phone: { type: String, trim: true, default: '' },
    address: { type: String, trim: true, default: '' },
    avatarUrl: { type: String, trim: true, default: '' },
    preferences: { type: Object, default: {} },
}, { timestamps: true });

userSchema.virtual('isActive').get(function () {
    return this.status === 'active';
});

userSchema.statics.nextApplicationId = async function () {
    const year = new Date().getFullYear();
    const count = await this.countDocuments({ role: 'student' });
    return `CF-${year}-${String(count + 1).padStart(4, '0')}`;
};

userSchema.pre('save', async function () {
    if (this.isNew && this.role === 'student' && !this.applicationId) {
        this.applicationId = await this.constructor.nextApplicationId();
    }

    if (!this.isModified('password')) return;

    this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = function (password) {
    return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
