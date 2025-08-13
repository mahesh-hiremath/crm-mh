import mongoose, { Schema } from 'mongoose';
import { ILead } from '../types';

const leadSchema = new Schema<ILead>({
  title: {
    type: String,
    required: true,
    trim: true
  },
  company: {
    type: Schema.Types.ObjectId,
    ref: 'Company',
    required: true
  },
  contact: {
    type: Schema.Types.ObjectId,
    ref: 'Contact'
  },
  value: {
    type: Number,
    required: true,
    min: 0
  },
  stage: {
    type: String,
    enum: ['new', 'qualified', 'proposal', 'won', 'lost'],
    default: 'new'
  },
  source: {
    type: String,
    required: true,
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  notes: {
    type: String,
    trim: true
  },
  expectedCloseDate: {
    type: Date
  },
  assignedTo: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

leadSchema.index({ title: 'text', source: 'text' });
leadSchema.index({ stage: 1 });
leadSchema.index({ value: -1 });
leadSchema.index({ company: 1 });
leadSchema.index({ assignedTo: 1 });
leadSchema.index({ createdBy: 1 });
leadSchema.index({ expectedCloseDate: 1 });

export const Lead = mongoose.model<ILead>('Lead', leadSchema);