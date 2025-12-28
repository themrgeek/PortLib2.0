import express from 'express';
import * as authController from '../controllers/authController.js';
import * as profileController from '../controllers/profileController.js';

const router = express.Router();

// Auth routes
router.post('/register', authController.register);
router.post('/login', authController.login);
router.patch('/update-password', authController.updatePassword);

// Profile routes
router.get('/profile', profileController.getProfile);

export default router;
