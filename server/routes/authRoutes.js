import express from 'express';
import { signup, login } from '../controllers/authController.js';

const router = express.Router()

router.post('/signup', signup)// User Signup
router.post('/login', login) // User Login

export default router;


