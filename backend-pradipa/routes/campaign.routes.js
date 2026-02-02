import express from 'express';
import upload from '../middleware/upload.middleware.js';
import { authenticateToken, isAdmin } from '../middleware/auth.middleware.js';
// FUNGSI addCampaignUpdate SEKARANG DIIMPOR
import { getAllCampaigns, getCampaignById, createCampaign, addCampaignUpdate, updateCampaign, deleteCampaign } from '../backend/controllers/campaign.controller.js';

const router = express.Router();

// Public routes
router.get('/', getAllCampaigns);
router.get('/:id', getCampaignById);

// Rute untuk menambahkan update dengan autentikasi dan upload photo
router.post('/:id/updates', authenticateToken, upload.single('photo'), addCampaignUpdate);

// Route to create a campaign (requires authentication, accepts an image file in field `image`)
router.post('/', authenticateToken, upload.single('image'), createCampaign);

// Update campaign (admin)
router.put('/:id', authenticateToken, isAdmin, upload.single('image'), updateCampaign);

// Delete campaign (admin)
router.delete('/:id', authenticateToken, isAdmin, deleteCampaign);

export default router;