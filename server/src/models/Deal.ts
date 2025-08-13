import mongoose, { Schema } from 'mongoose';
import { IDeal } from '../types';

const dealSchema = new Schema<IDeal>({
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
    required: true,
    trim: true
  },
  probability: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  expectedCloseDate: {
    type: Date
  },
  actualCloseDate: {
    type: Date
  },
  tags: [{
    type: String,
    trim: true
  }],
  notes: {
    type: String,
    trim: true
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

dealSchema.index({ title: 'text', stage: 'text' });
dealSchema.index({ stage: 1 });
dealSchema.index({ value: -1 });
dealSchema.index({ probability: -1 });
dealSchema.index({ company: 1 });
dealSchema.index({ assignedTo: 1 });
dealSchema.index({ createdBy: 1 });
dealSchema.index({ expectedCloseDate: 1 });

export const Deal = mongoose.model<IDeal>('Deal', dealSchema);