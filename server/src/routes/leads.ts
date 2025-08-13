import express from 'express';
import {
  createLead,
  getLeads,
  getLead,
  updateLead,
  updateLeadStage,
  deleteLead,
  getLeadStats
} from '../controllers/leadController';
import { verifyToken } from '../middleware/auth';
import { validateLead, validatePagination } from '../middleware/validation';

const router = express.Router();

// Apply auth middleware to all routes
router.use(verifyToken);

router.route('/')
  .post(validateLead, createLead)
  .get(validatePagination, getLeads);

router.get('/stats', getLeadStats);

router.route('/:id')
  .get(getLead)
  .put(validateLead, updateLead)
  .delete(deleteLead);

router.patch('/:id/stage', updateLeadStage);

export default router;