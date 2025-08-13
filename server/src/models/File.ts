import mongoose, { Schema } from 'mongoose';
import { IFile } from '../types';

const fileSchema = new Schema<IFile>({
  originalName: {
    type: String,
    required: true,
    trim: true
  },
  filename: {
    type: String,
    required: true,
    unique: true
  },
  mimetype: {
    type: String,
    required: true
  },
  size: {
    type: Number,
    required: true
  },
  path: {
    type: String,
    required: true
  },
  description: {
    type: String,
    trim: true
  },
  relatedTo: {
    type: {
      type: String,
      enum: ['company', 'contact', 'lead', 'deal']
    },
    id: {
      type: Schema.Types.ObjectId,
      refPath: 'relatedTo.type'
    }
  },
  tags: [{
    type: String,
    trim: true
  }],
  uploadedBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: { createdAt: true, updatedAt: false }
});

fileSchema.index({ originalName: 'text', description: 'text' });
fileSchema.index({ mimetype: 1 });
fileSchema.index({ uploadedBy: 1 });
fileSchema.index({ 'relatedTo.type': 1, 'relatedTo.id': 1 });

export const File = mongoose.model<IFile>('File', fileSchema);