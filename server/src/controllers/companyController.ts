import { Response, NextFunction } from 'express';
import { Company } from '../models/Company';
import { AuthRequest } from '../middleware/auth';
import { createError } from '../middleware/errorHandler';
import { paginate } from '../utils/pagination';

export const createCompany = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const companyData = {
      ...req.body,
      createdBy: req.user.id
    };

    const company = new Company(companyData);
    await company.save();

    await company.populate('createdBy', 'firstName lastName email');

    res.status(201).json({
      success: true,
      message: 'Company created successfully',
      data: { company }
    });
  } catch (error) {
    next(error);
  }
};

export const getCompanies = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const result = await paginate(
      Company,
      req.query as any,
      {},
      'createdBy'
    );

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

export const getCompany = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const company = await Company.findById(req.params.id).populate('createdBy', 'firstName lastName email');
    
    if (!company) {
      return next(createError('Company not found', 404));
    }

    res.json({
      success: true,
      data: { company }
    });
  } catch (error) {
    next(error);
  }
};

export const updateCompany = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const company = await Company.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('createdBy', 'firstName lastName email');

    if (!company) {
      return next(createError('Company not found', 404));
    }

    res.json({
      success: true,
      message: 'Company updated successfully',
      data: { company }
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCompany = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const company = await Company.findByIdAndDelete(req.params.id);

    if (!company) {
      return next(createError('Company not found', 404));
    }

    res.json({
      success: true,
      message: 'Company deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const getCompanyStats = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const stats = await Company.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          byIndustry: {
            $push: '$industry'
          },
          bySize: {
            $push: '$size'
          }
        }
      },
      {
        $project: {
          total: 1,
          industries: {
            $reduce: {
              input: {
                $setUnion: ['$byIndustry']
              },
              initialValue: [],
              in: {
                $concatArrays: [
                  '$$value',
                  [{
                    name: '$$this',
                    count: {
                      $size: {
                        $filter: {
                          input: '$byIndustry',
                          cond: { $eq: ['$$item', '$$this'] }
                        }
                      }
                    }
                  }]
                ]
              }
            }
          },
          sizes: {
            $reduce: {
              input: {
                $setUnion: ['$bySize']
              },
              initialValue: [],
              in: {
                $concatArrays: [
                  '$$value',
                  [{
                    name: '$$this',
                    count: {
                      $size: {
                        $filter: {
                          input: '$bySize',
                          cond: { $eq: ['$$item', '$$this'] }
                        }
                      }
                    }
                  }]
                ]
              }
            }
          }
        }
      }
    ]);

    res.json({
      success: true,
      data: { stats: stats[0] || { total: 0, industries: [], sizes: [] } }
    });
  } catch (error) {
    next(error);
  }
};