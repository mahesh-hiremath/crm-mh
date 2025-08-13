import express from 'express';
import authRoutes from './auth';
import companyRoutes from './companies';
import leadRoutes from './leads';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/companies', companyRoutes);
router.use('/leads', leadRoutes);

// Health check
router.get('/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});

export default router;