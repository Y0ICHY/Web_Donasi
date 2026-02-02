import express from 'express';
import { adminLogin, adminRegister, getAllDonations } from './admin.controller.js';
import { authenticateToken, isAdmin } from '../../middleware/auth.middleware.js';

const router = express.Router();

router.post('/login', adminLogin);
router.post('/register', adminRegister);

// Admin-only: get all donations
router.get('/donations', authenticateToken, isAdmin, getAllDonations);

export default router;