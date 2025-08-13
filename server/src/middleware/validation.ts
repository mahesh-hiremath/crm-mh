import { Request, Response, NextFunction } from 'express';
import { body, query, validationResult } from 'express-validator';

export const handleValidation = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation errors',
      errors: errors.array()
    });
  }
  next();
};

export const validateRegistration = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('firstName').trim().isLength({ min: 1 }).withMessage('First name is required'),
  body('lastName').trim().isLength({ min: 1 }).withMessage('Last name is required'),
  body('role').optional().isIn(['admin', 'manager', 'staff']).withMessage('Invalid role'),
  handleValidation
];

export const validateLogin = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').exists().withMessage('Password is required'),
  handleValidation
];

export const validatePagination = [
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('sortBy').optional().isString().trim(),
  query('sortOrder').optional().isIn(['asc', 'desc']),
  query('search').optional().isString().trim(),
  handleValidation
];

export const validateCompany = [
  body('name').trim().isLength({ min: 1 }).withMessage('Company name is required'),
  body('industry').trim().isLength({ min: 1 }).withMessage('Industry is required'),
  body('size').isIn(['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+']).withMessage('Invalid company size'),
  body('website').optional().isURL().withMessage('Invalid website URL'),
  body('email').optional().isEmail().withMessage('Invalid email address'),
  body('tags').optional().isArray(),
  handleValidation
];

export const validateContact = [
  body('firstName').trim().isLength({ min: 1 }).withMessage('First name is required'),
  body('lastName').trim().isLength({ min: 1 }).withMessage('Last name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('company').optional().isMongoId().withMessage('Invalid company ID'),
  body('tags').optional().isArray(),
  handleValidation
];

export const validateLead = [
  body('title').trim().isLength({ min: 1 }).withMessage('Lead title is required'),
  body('company').isMongoId().withMessage('Valid company ID is required'),
  body('contact').optional().isMongoId().withMessage('Invalid contact ID'),
  body('value').isFloat({ min: 0 }).withMessage('Lead value must be a positive number'),
  body('stage').isIn(['new', 'qualified', 'proposal', 'won', 'lost']).withMessage('Invalid stage'),
  body('source').trim().isLength({ min: 1 }).withMessage('Lead source is required'),
  body('assignedTo').optional().isMongoId().withMessage('Invalid assigned user ID'),
  body('tags').optional().isArray(),
  handleValidation
];

export const validateTask = [
  body('title').trim().isLength({ min: 1 }).withMessage('Task title is required'),
  body('type').isIn(['call', 'email', 'meeting', 'follow_up', 'other']).withMessage('Invalid task type'),
  body('status').optional().isIn(['pending', 'in_progress', 'completed', 'cancelled']).withMessage('Invalid status'),
  body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority'),
  body('assignedTo').optional().isMongoId().withMessage('Invalid assigned user ID'),
  body('dueDate').optional().isISO8601().withMessage('Invalid due date'),
  body('tags').optional().isArray(),
  handleValidation
];