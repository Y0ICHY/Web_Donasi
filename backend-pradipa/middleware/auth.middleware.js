import jwt from 'jsonwebtoken';
import User from '../login/User/user.model.js';

export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    console.log('[AUTH] Authorization header:', authHeader ? 'Present' : 'Missing');
    console.log('[AUTH] Token:', token ? 'Present (' + token.substring(0, 20) + '...)' : 'Missing');
    console.log('[AUTH] JWT_SECRET set:', process.env.JWT_SECRET ? 'Yes' : 'No');

    if (token == null) {
        console.log('[AUTH] Returning 401: No token');
        return res.status(401).json({ message: 'Token tidak ditemukan. Silakan login.' }); // Unauthorized
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            console.log('[AUTH] JWT verification failed:', err.message);
            return res.status(403).json({ message: 'Token tidak valid atau kadaluarsa.' }); // Forbidden
        }
        console.log('[AUTH] Token verified successfully. User:', user);
        // token payload may be { user: { id, username, role } }
        req.user = user && user.user ? user.user : user;
        next();
    });
};

export const isAdmin = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        if (user && user.role === 'admin') {
            next();
        } else {
            res.status(403).json({ message: 'Akses ditolak. Memerlukan peran admin.' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
    }
};