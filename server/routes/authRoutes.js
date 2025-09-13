import express from 'express';
import { register, login, checkAuth, getAllUser, getUserById } from '../controllers/authController.js';
import { registerSchema, loginSchema } from '../validation/auhtValidation.js';
import validate from '../utils/validateRequests.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/check',protect, checkAuth)
router.get('/', getAllUser)
router.get('/:id',protect, getUserById)

export default router;
