import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  campaign: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', required: true },
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  method: { type: String, required: true },
  amount: { type: Number, required: true },
  status: { type: String, default: 'berhasil', enum: ['berhasil', 'gagal'] },
  createdAt: { type: Date, default: Date.now }
});

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment;
