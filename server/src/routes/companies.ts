import express from 'express';
import {
  createCompany,
  getCompanies,
  getCompany,
  updateCompany,
  deleteCompany,
  getCompanyStats
} from '../controllers/companyController';
import { verifyToken } from '../middleware/auth';
import { validateCompany, validatePagination } from '../middleware/validation';

const router = express.Router();

// Apply auth middleware to all routes
router.use(verifyToken);

router.route('/')
  .post(validateCompany, createCompany)
  .get(validatePagination, getCompanies);

router.get('/stats', getCompanyStats);

router.route('/:id')
  .get(getCompany)
  .put(validateCompany, updateCompany)
  .delete(deleteCompany);

export default router;