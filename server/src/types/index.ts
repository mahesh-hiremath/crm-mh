export interface IUser {
  _id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'manager' | 'staff';
  avatar?: string;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICompany {
  _id: string;
  name: string;
  industry: string;
  size: string;
  website?: string;
  phone?: string;
  email?: string;
  address: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  tags: string[];
  notes?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IContact {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position?: string;
  company?: string;
  tags: string[];
  notes?: string;
  socialProfiles: {
    linkedin?: string;
    twitter?: string;
  };
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ILead {
  _id: string;
  title: string;
  company: string;
  contact?: string;
  value: number;
  stage: 'new' | 'qualified' | 'proposal' | 'won' | 'lost';
  source: string;
  tags: string[];
  notes?: string;
  expectedCloseDate?: Date;
  assignedTo?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IDeal {
  _id: string;
  title: string;
  company: string;
  contact?: string;
  value: number;
  stage: string;
  probability: number;
  expectedCloseDate?: Date;
  actualCloseDate?: Date;
  tags: string[];
  notes?: string;
  assignedTo?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITask {
  _id: string;
  title: string;
  description?: string;
  type: 'call' | 'email' | 'meeting' | 'follow_up' | 'other';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: Date;
  assignedTo?: string;
  relatedTo?: {
    type: 'company' | 'contact' | 'lead' | 'deal';
    id: string;
  };
  tags: string[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface INote {
  _id: string;
  title: string;
  content: string;
  relatedTo?: {
    type: 'company' | 'contact' | 'lead' | 'deal';
    id: string;
  };
  tags: string[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IFile {
  _id: string;
  originalName: string;
  filename: string;
  mimetype: string;
  size: number;
  path: string;
  description?: string;
  relatedTo?: {
    type: 'company' | 'contact' | 'lead' | 'deal';
    id: string;
  };
  tags: string[];
  uploadedBy: string;
  createdAt: Date;
}

export interface IPaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  filters?: Record<string, any>;
}

export interface IPaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}