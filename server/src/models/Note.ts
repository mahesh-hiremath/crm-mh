import mongoose, { Schema } from 'mongoose';
import { INote } from '../types';

const noteSchema = new Schema<INote>({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true,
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
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

noteSchema.index({ title: 'text', content: 'text' });
noteSchema.index({ createdBy: 1 });
noteSchema.index({ 'relatedTo.type': 1, 'relatedTo.id': 1 });

export const Note = mongoose.model<INote>('Note', noteSchema);