const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fee: { type: mongoose.Schema.Types.ObjectId, ref: 'Fee', required: true },
    amount: { type: Number, required: true, min: 1 },
    method: { type: String, enum: ['cash', 'card', 'upi', 'net_banking', 'wallet'], default: 'upi' },
    transactionId: { type: String, trim: true, default: '' },
    receiptNo: { type: String, unique: true, trim: true },
    status: { type: String, enum: ['pending', 'success', 'failed', 'refunded'], default: 'success' },
    paidAt: { type: Date, default: Date.now },
}, { timestamps: true });

paymentSchema.statics.nextReceiptNo = async function () {
    const year = new Date().getFullYear();
    const count = await this.countDocuments();
    return `RCPT-${year}-${String(count + 1).padStart(5, '0')}`;
};

paymentSchema.pre('save', async function () {
    if (this.isNew && !this.receiptNo) {
        this.receiptNo = await this.constructor.nextReceiptNo();
    }
});

module.exports = mongoose.model('Payment', paymentSchema);
