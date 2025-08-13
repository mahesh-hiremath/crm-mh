import axios, { AxiosResponse, AxiosError } from 'axios';
import { useAuthStore } from '../store/auth';
import { ApiResponse } from '../types';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    return response;
  },
  (error: AxiosError<ApiResponse>) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message;

    // Handle specific error cases
    switch (status) {
      case 401:
        // Unauthorized - clear auth state and redirect to login
        useAuthStore.getState().logout();
        toast.error('Session expired. Please login again.');
        break;
      case 403:
        toast.error('You do not have permission to perform this action.');
        break;
      case 404:
        toast.error('Resource not found.');
        break;
      case 422:
        toast.error('Validation error. Please check your input.');
        break;
      case 500:
        toast.error('Server error. Please try again later.');
        break;
      default:
        toast.error(message || 'An unexpected error occurred.');
    }

    return Promise.reject(error);
  }
);

// API utility functions
export const apiCall = {
  // Generic GET request
  get: <T = any>(url: string, params?: any): Promise<ApiResponse<T>> =>
    api.get(url, { params }).then(response => response.data),

  // Generic POST request
  post: <T = any>(url: string, data?: any): Promise<ApiResponse<T>> =>
    api.post(url, data).then(response => response.data),

  // Generic PUT request
  put: <T = any>(url: string, data?: any): Promise<ApiResponse<T>> =>
    api.put(url, data).then(response => response.data),

  // Generic PATCH request
  patch: <T = any>(url: string, data?: any): Promise<ApiResponse<T>> =>
    api.patch(url, data).then(response => response.data),

  // Generic DELETE request
  delete: <T = any>(url: string): Promise<ApiResponse<T>> =>
    api.delete(url).then(response => response.data)
};

// Specific API endpoints
export const authApi = {
  login: (email: string, password: string) =>
    apiCall.post('/auth/login', { email, password }),
  
  register: (userData: any) =>
    apiCall.post('/auth/register', userData),
  
  getMe: () =>
    apiCall.get('/auth/me'),
  
  updateProfile: (data: any) =>
    apiCall.put('/auth/profile', data),
  
  changePassword: (currentPassword: string, newPassword: string) =>
    apiCall.put('/auth/change-password', { currentPassword, newPassword })
};

export const companiesApi = {
  getAll: (params?: any) =>
    apiCall.get('/companies', params),
  
  getById: (id: string) =>
    apiCall.get(`/companies/${id}`),
  
  create: (data: any) =>
    apiCall.post('/companies', data),
  
  update: (id: string, data: any) =>
    apiCall.put(`/companies/${id}`, data),
  
  delete: (id: string) =>
    apiCall.delete(`/companies/${id}`),
  
  getStats: () =>
    apiCall.get('/companies/stats')
};

export const leadsApi = {
  getAll: (params?: any) =>
    apiCall.get('/leads', params),
  
  getById: (id: string) =>
    apiCall.get(`/leads/${id}`),
  
  create: (data: any) =>
    apiCall.post('/leads', data),
  
  update: (id: string, data: any) =>
    apiCall.put(`/leads/${id}`, data),
  
  updateStage: (id: string, stage: string) =>
    apiCall.patch(`/leads/${id}/stage`, { stage }),
  
  delete: (id: string) =>
    apiCall.delete(`/leads/${id}`),
  
  getStats: () =>
    apiCall.get('/leads/stats')
};