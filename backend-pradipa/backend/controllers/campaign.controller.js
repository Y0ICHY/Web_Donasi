import Campaign from '../models/campaign.model.js';

// Get all campaigns
export const getAllCampaigns = async (req, res) => {
    try {
        // Remove the status filter to fetch all campaigns
        const campaigns = await Campaign.find({}); 
        console.log('Campaigns fetched from DB:', campaigns); // Log data yang diambil
        res.status(200).json(campaigns);
    } catch (error) {
        console.error('Error in getAllCampaigns:', error); // Log error jika terjadi
        res.status(500).json({ message: 'Error fetching campaigns', error: error.message });
    }
};

// Get a single campaign by ID
export const getCampaignById = async (req, res) => {
    try {
        // Menggunakan .populate() untuk mengambil detail 'createdBy'
        const campaign = await Campaign.findById(req.params.id).populate('createdBy', 'name');
        console.log('GET /api/campaigns/:id response payload:', campaign);
        if (!campaign) {
            return res.status(404).json({ message: 'Campaign not found' });
        }
        res.status(200).json(campaign);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching campaign', error: error.message });
    }
};

// FUNGSI BARU UNTUK MENAMBAHKAN UPDATE
export const addCampaignUpdate = async (req, res) => {
    try {
        const { text } = req.body;
        // Validasi sederhana
        if (!text) {
            return res.status(400).json({ message: 'Update text is required' });
        }

        const campaign = await Campaign.findById(req.params.id);
        if (!campaign) {
            return res.status(404).json({ message: 'Campaign not found' });
        }

        const updateObj = { text };
        
        // Handle photo upload if present
        if (req.file) {
            updateObj.photo = `/uploads/${req.file.filename}`;
        }

        campaign.updates.push(updateObj);
        await campaign.save();
        
        // Mengirim kembali campaign lengkap untuk ditampilkan di frontend
        res.status(201).json(campaign);
    } catch (error) {
        res.status(500).json({ message: 'Error adding update', error: error.message });
    }
};

// Create a new campaign
export const createCampaign = async (req, res) => {
    try {
            const { title, description, goal, imageUrl, endDate, category } = req.body;
        let finalImageUrl = imageUrl;
        if (req.file) {
            finalImageUrl = `/uploads/${req.file.filename}`;
        }

        const createdBy = req.user && req.user.id ? req.user.id : undefined;

        const newCampaign = new Campaign({
            title,
            description,
            goal,
            imageUrl: finalImageUrl,
            endDate,
            category: category || 'donasi',
            createdBy: createdBy || undefined
        });
        const savedCampaign = await newCampaign.save();
        res.status(201).json(savedCampaign);
    } catch (error) {
        res.status(500).json({ message: 'Error creating campaign', error: error.message });
    }
};

// Update an existing campaign (admin/auth required)
export const updateCampaign = async (req, res) => {
    try {
        const campaignId = req.params.id;
        const campaign = await Campaign.findById(campaignId);
        if (!campaign) return res.status(404).json({ message: 'Campaign not found' });

        const { title, description, goal, imageUrl, endDate, category } = req.body;

        if (title !== undefined) campaign.title = title;
        if (description !== undefined) campaign.description = description;
        if (goal !== undefined) campaign.goal = goal;
        if (endDate !== undefined) campaign.endDate = endDate;
        if (category !== undefined) campaign.category = category;

        if (req.file) {
            campaign.imageUrl = `/uploads/${req.file.filename}`;
        } else if (imageUrl !== undefined) {
            campaign.imageUrl = imageUrl;
        }

        await campaign.save();
        res.status(200).json(campaign);
    } catch (error) {
        res.status(500).json({ message: 'Error updating campaign', error: error.message });
    }
};

// Delete a campaign (admin/auth required)
export const deleteCampaign = async (req, res) => {
    try {
        const campaignId = req.params.id;
        const campaign = await Campaign.findByIdAndDelete(campaignId);
        if (!campaign) return res.status(404).json({ message: 'Campaign not found' });
        res.status(200).json({ message: 'Campaign deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting campaign', error: error.message });
    }
};