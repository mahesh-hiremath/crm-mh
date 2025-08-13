import { Response, NextFunction } from 'express';
import { Lead } from '../models/Lead';
import { AuthRequest } from '../middleware/auth';
import { createError } from '../middleware/errorHandler';
import { paginate } from '../utils/pagination';

export const createLead = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const leadData = {
      ...req.body,
      createdBy: req.user.id
    };

    const lead = new Lead(leadData);
    await lead.save();

    await lead.populate([
      { path: 'company', select: 'name industry' },
      { path: 'contact', select: 'firstName lastName email' },
      { path: 'assignedTo', select: 'firstName lastName email' },
      { path: 'createdBy', select: 'firstName lastName email' }
    ]);

    res.status(201).json({
      success: true,
      message: 'Lead created successfully',
      data: { lead }
    });
  } catch (error) {
    next(error);
  }
};

export const getLeads = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const result = await paginate(
      Lead,
      req.query as any,
      {},
      [
        { path: 'company', select: 'name industry' },
        { path: 'contact', select: 'firstName lastName email' },
        { path: 'assignedTo', select: 'firstName lastName email' },
        { path: 'createdBy', select: 'firstName lastName email' }
      ]
    );

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
};

export const getLead = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const lead = await Lead.findById(req.params.id).populate([
      { path: 'company', select: 'name industry website' },
      { path: 'contact', select: 'firstName lastName email phone' },
      { path: 'assignedTo', select: 'firstName lastName email' },
      { path: 'createdBy', select: 'firstName lastName email' }
    ]);
    
    if (!lead) {
      return next(createError('Lead not found', 404));
    }

    res.json({
      success: true,
      data: { lead }
    });
  } catch (error) {
    next(error);
  }
};

export const updateLead = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate([
      { path: 'company', select: 'name industry' },
      { path: 'contact', select: 'firstName lastName email' },
      { path: 'assignedTo', select: 'firstName lastName email' },
      { path: 'createdBy', select: 'firstName lastName email' }
    ]);

    if (!lead) {
      return next(createError('Lead not found', 404));
    }

    res.json({
      success: true,
      message: 'Lead updated successfully',
      data: { lead }
    });
  } catch (error) {
    next(error);
  }
};

export const updateLeadStage = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { stage } = req.body;
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { stage },
      { new: true, runValidators: true }
    ).populate([
      { path: 'company', select: 'name industry' },
      { path: 'contact', select: 'firstName lastName email' },
      { path: 'assignedTo', select: 'firstName lastName email' }
    ]);

    if (!lead) {
      return next(createError('Lead not found', 404));
    }

    res.json({
      success: true,
      message: 'Lead stage updated successfully',
      data: { lead }
    });
  } catch (error) {
    next(error);
  }
};

export const deleteLead = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return next(createError('Lead not found', 404));
    }

    res.json({
      success: true,
      message: 'Lead deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const getLeadStats = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const stats = await Lead.aggregate([
      {
        $group: {
          _id: '$stage',
          count: { $sum: 1 },
          totalValue: { $sum: '$value' },
          avgValue: { $avg: '$value' }
        }
      },
      {
        $group: {
          _id: null,
          stages: {
            $push: {
              stage: '$_id',
              count: '$count',
              totalValue: '$totalValue',
              avgValue: '$avgValue'
            }
          },
          totalLeads: { $sum: '$count' },
          totalPipelineValue: { $sum: '$totalValue' }
        }
      }
    ]);

    const conversionRates = await Lead.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          won: {
            $sum: {
              $cond: [{ $eq: ['$stage', 'won'] }, 1, 0]
            }
          },
          lost: {
            $sum: {
              $cond: [{ $eq: ['$stage', 'lost'] }, 1, 0]
            }
          }
        }
      },
      {
        $project: {
          winRate: {
            $multiply: [
              { $divide: ['$won', { $add: ['$won', '$lost'] }] },
              100
            ]
          },
          lossRate: {
            $multiply: [
              { $divide: ['$lost', { $add: ['$won', '$lost'] }] },
              100
            ]
          }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        stats: stats[0] || { stages: [], totalLeads: 0, totalPipelineValue: 0 },
        conversionRates: conversionRates[0] || { winRate: 0, lossRate: 0 }
      }
    });
  } catch (error) {
    next(error);
  }
};