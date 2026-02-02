import Campaign from '../models/campaign.model.js';
import Payment from '../models/payment.model.js';

// Simulated payment endpoint — menerima metode pembayaran dan nominal
export const processPayment = async (req, res) => {
    try {
        const { campaignId, method, amount } = req.body;
        console.log('[PAYMENT] Request body:', { campaignId, method, amount });

        if (!campaignId) return res.status(400).json({ success: false, message: 'campaignId is required' });
        if (!method) return res.status(400).json({ success: false, message: 'payment method is required' });
        const numericAmount = Number(amount);
        if (!numericAmount || numericAmount <= 0) return res.status(400).json({ success: false, message: 'amount must be a positive number' });

        const campaign = await Campaign.findById(campaignId);
        if (!campaign) return res.status(404).json({ success: false, message: 'Campaign not found' });
        
        console.log('[PAYMENT] Campaign before update:', {
            _id: campaign._id,
            title: campaign.title,
            raised: campaign.raised,
            collected: campaign.collected,
            target: campaign.target,
            goal: campaign.goal
        });

        // Update raised amount: use 'collected' if it exists, otherwise 'raised'
        if (campaign.collected !== undefined) {
            // Parse $numberInt if present
            let currentCollected = campaign.collected;
            if (currentCollected && typeof currentCollected === 'object' && currentCollected.$numberInt) {
                currentCollected = parseInt(currentCollected.$numberInt);
            }
            campaign.collected = (currentCollected || 0) + numericAmount;
            console.log('[PAYMENT] Updated collected field from', currentCollected, 'to', campaign.collected);
        } else {
            campaign.raised = (campaign.raised || 0) + numericAmount;
            console.log('[PAYMENT] Updated raised field to', campaign.raised);
        }
        
        await campaign.save();
        console.log('[PAYMENT] Campaign after update:', {
            _id: campaign._id,
            raised: campaign.raised,
            collected: campaign.collected
        });

        // Simpan record pembayaran ke koleksi payments
        const payment = new Payment({
            campaign: campaign._id,
            donor: req.user && req.user.id ? req.user.id : undefined,
            method,
            amount: numericAmount,
            status: 'berhasil'
        });
        await payment.save();
        console.log('[PAYMENT] Payment record saved:', payment);

        // Simulasi: langsung sukses tanpa gateway eksternal
        return res.status(200).json({ success: true, message: 'Donasi Berhasil', raised: campaign.raised || campaign.collected, paymentId: payment._id, payment });
    } catch (error) {
        console.error('[PAYMENT] Error:', error);
        return res.status(500).json({ success: false, message: 'Server error' });
    }
};

// Get user donation history
export const getUserDonations = async (req, res) => {
    try {
        const userId = req.user && req.user.id;
        if (!userId) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const payments = await Payment.find({ donor: userId })
            .populate('campaign', 'title')
            .sort({ createdAt: -1 });

        return res.status(200).json(payments);
    } catch (error) {
        console.error('Error fetching donations:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};