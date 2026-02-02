import mongoose from 'mongoose';

// SKEMA BARU UNTUK UPDATE
const updateSchema = new mongoose.Schema({
    text: { type: String, required: true },
    date: { type: Date, default: Date.now }
});

const campaignSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    goal: { type: Number, required: false },
    raised: { type: Number, default: 0 },
    imageUrl: { type: String, required: false },
    endDate: { type: Date, required: false },
    status: { type: String, default: 'active' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    updates: [updateSchema],
    category: { type: String, enum: ['donasi', 'zakat'], default: 'donasi' },
    type: { type: String, enum: ['donasi', 'zakat'], default: 'donasi' }
}, { 
    timestamps: true,
    collection: 'campaigns'
});

// Untuk mencegah OverwriteModelError, periksa apakah model sudah dikompilasi
const Campaign = mongoose.models.Campaign || mongoose.model('Campaign', campaignSchema);

export default Campaign;