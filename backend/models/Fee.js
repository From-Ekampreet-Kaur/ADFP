const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
    admission: { type: mongoose.Schema.Types.ObjectId, ref: 'Admission' },
    total: { type: Number, required: true, min: 0 },
    paid: { type: Number, default: 0, min: 0 },
    balance: { type: Number, default: 0, min: 0 },
    dueDate: { type: Date },
    status: { type: String, enum: ['unpaid', 'partial', 'paid', 'overdue'], default: 'unpaid' },
}, { timestamps: true });

feeSchema.pre('save', function () {
    this.balance = Math.max(this.total - this.paid, 0);
    if (this.balance === 0) this.status = 'paid';
    else if (this.paid > 0) this.status = 'partial';
});

module.exports = mongoose.model('Fee', feeSchema);
