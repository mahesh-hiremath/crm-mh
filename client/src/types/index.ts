export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'manager' | 'staff';
  avatar?: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Company {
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
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  position?: string;
  company?: Company;
  tags: string[];
  notes?: string;
  socialProfiles: {
    linkedin?: string;
    twitter?: string;
  };
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

export interface Lead {
  _id: string;
  title: string;
  company: Company;
  contact?: Contact;
  value: number;
  stage: 'new' | 'qualified' | 'proposal' | 'won' | 'lost';
  source: string;
  tags: string[];
  notes?: string;
  expectedCloseDate?: string;
  assignedTo?: User;
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  type: 'call' | 'email' | 'meeting' | 'follow_up' | 'other';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  assignedTo?: User;
  relatedTo?: {
    type: 'company' | 'contact' | 'lead' | 'deal';
    id: string;
  };
  tags: string[];
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  _id: string;
  title: string;
  content: string;
  relatedTo?: {
    type: 'company' | 'contact' | 'lead' | 'deal';
    id: string;
  };
  tags: string[];
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  search?: string;
  filters?: Record<string, any>;
}

export interface PaginatedResponse<T> {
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

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: any[];
}

export interface ThemeState {
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: 'admin' | 'manager' | 'staff';
}

export interface LoginData {
  email: string;
  password: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalCompanies: number;
  totalContacts: number;
  activeLeads: number;
  tasksToday: number;
  conversionRate: number;
  monthlyGrowth: number;
  revenueData: Array<{ month: string; revenue: number }>;
  leadsData: Array<{ stage: string; count: number; value: number }>;
}