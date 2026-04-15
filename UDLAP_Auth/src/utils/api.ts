import axios, { AxiosInstance } from 'axios';
import { storageService } from './storage';

const API_URL = process.env.API_URL || 'http://localhost:3000';
const API_TIMEOUT = parseInt(process.env.API_TIMEOUT || '30000', 10);

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      timeout: API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests
    this.api.interceptors.request.use(async (config) => {
      const token = await storageService.getToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle response errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized - clear storage and redirect to login
          storageService.clearAll();
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  login = async (email: string, password: string) => {
    const response = await this.api.post('/auth/login', { email, password });
    if (response.data.token) {
      await storageService.saveToken(response.data.token);
      if (response.data.user) {
        await storageService.saveUser(response.data.user);
      }
    }
    return response.data;
  };

  register = async (name: string, email: string, password: string) => {
    const response = await this.api.post('/auth/register', {
      name,
      email,
      password,
    });
    if (response.data.token) {
      await storageService.saveToken(response.data.token);
      if (response.data.user) {
        await storageService.saveUser(response.data.user);
      }
    }
    return response.data;
  };

  forgotPassword = async (email: string) => {
    return this.api.post('/auth/forgot-password', { email });
  };

  resetPassword = async (email: string, code: string, password: string) => {
    return this.api.post('/auth/reset-password', { email, code, password });
  };

  verifyEmail = async (email: string, code: string) => {
    return this.api.post('/auth/verify-email', { email, code });
  };

  verify2FA = async (code: string) => {
    return this.api.post('/auth/verify-2fa', { code });
  };

  logout = async () => {
    try {
      await this.api.post('/auth/logout');
    } finally {
      await storageService.clearAll();
    }
  };

  // User endpoints
  getProfile = async () => {
    return this.api.get('/user/profile');
  };

  updateProfile = async (data: any) => {
    return this.api.put('/user/profile', data);
  };

  changePassword = async (currentPassword: string, newPassword: string) => {
    return this.api.post('/user/change-password', {
      currentPassword,
      newPassword,
    });
  };
}

export const apiService = new ApiService();
