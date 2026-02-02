import express from 'express';
import { processPayment, getUserDonations } from '../backend/controllers/payment.controller.js';
import { authenticateToken } from '../middleware/auth.middleware.js';

const router = express.Router();

// Keep legacy POST /api/payment for compatibility (optional)
router.post('/', processPayment);

// Charge endpoint for donation - require authentication so donor is recorded
router.post('/charge', authenticateToken, processPayment);

// Get user donation history
router.get('/history/my-donations', authenticateToken, getUserDonations);

export default router;