// tests/testApp.js
import express from 'express';
import authRoutes from '../routes/auth.routes.js';
import customerRoutes from '../routes/customers.routes.js';
import connectDB from '../config/db.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);

export default app;
