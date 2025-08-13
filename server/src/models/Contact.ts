import mongoose, { Schema } from 'mongoose';
import { IContact } from '../types';

const contactSchema = new Schema<IContact>({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    trim: true
  },
  position: {
    type: String,
    trim: true
  },
  company: {
    type: Schema.Types.ObjectId,
    ref: 'Company'
  },
  tags: [{
    type: String,
    trim: true
  }],
  notes: {
    type: String,
    trim: true
  },
  socialProfiles: {
    linkedin: { type: String, trim: true },
    twitter: { type: String, trim: true }
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

contactSchema.index({ firstName: 'text', lastName: 'text', email: 'text' });
contactSchema.index({ email: 1 });
contactSchema.index({ company: 1 });
contactSchema.index({ createdBy: 1 });

export const Contact = mongoose.model<IContact>('Contact', contactSchema);