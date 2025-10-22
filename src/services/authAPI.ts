// API service for authentication - uses mock API in development
import MockAPI from './mockAPI';

export interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  subscription?: {
    plan: 'free' | 'pro' | 'enterprise';
    expiresAt?: string;
  };
  createdAt: string;
  lastLoginAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  company?: string;
}

export class AuthAPI {
  private static baseUrl = process.env.NODE_ENV === 'production' 
    ? 'https://api.bfyautomation.com' 
    : 'http://localhost:3001';

  private static getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('authToken');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    };
  }

  static async login(credentials: LoginRequest): Promise<AuthResponse> {
    // Use mock API in development or when no backend is available
    if (process.env.NODE_ENV === 'development' || !this.baseUrl.includes('api.bfyautomation.com')) {
      return await MockAPI.login(credentials.email, credentials.password);
    }

    try {
      const response = await fetch(`${this.baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Store tokens
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('refreshToken', data.refreshToken);
      localStorage.setItem('user', JSON.stringify(data.user));

      return data;
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  }

  static async register(userData: RegisterRequest): Promise<AuthResponse> {
    // Use mock API in development or when no backend is available
    if (process.env.NODE_ENV === 'development' || !this.baseUrl.includes('api.bfyautomation.com')) {
      return await MockAPI.register(userData.email, userData.password, userData.name, userData.company);
    }

    try {
      const response = await fetch(`${this.baseUrl}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Store tokens
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('refreshToken', data.refreshToken);
      localStorage.setItem('user', JSON.stringify(data.user));

      return data;
    } catch (error) {
      console.error('Error registering:', error);
      throw error;
    }
  }

  static async logout(): Promise<void> {
    try {
      if (process.env.NODE_ENV !== 'development') {
        await fetch(`${this.baseUrl}/api/auth/logout`, {
          method: 'POST',
          headers: this.getAuthHeaders(),
        });
      }
    } catch (error) {
      console.error('Error logging out:', error);
    } finally {
      // Clear local storage regardless of API response
      localStorage.removeItem('authToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
    }
  }

  static async getCurrentUser(): Promise<User | null> {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr) return null;

      const user = JSON.parse(userStr);
      
      // Use mock API in development or when no backend is available
      if (process.env.NODE_ENV === 'development' || !this.baseUrl.includes('api.bfyautomation.com')) {
        const token = localStorage.getItem('authToken');
        if (!token) return null;
        return await MockAPI.getCurrentUser(token);
      }
      
      // Verify token is still valid
      const response = await fetch(`${this.baseUrl}/api/auth/me`, {
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        // Token is invalid, clear storage
        this.logout();
        return null;
      }

      return user;
    } catch (error) {
      console.error('Error getting current user:', error);
      this.logout();
      return null;
    }
  }

  static async refreshToken(): Promise<string | null> {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) return null;

      const response = await fetch(`${this.baseUrl}/api/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      if (!response.ok) {
        this.logout();
        return null;
      }

      const data = await response.json();
      localStorage.setItem('authToken', data.token);
      
      return data.token;
    } catch (error) {
      console.error('Error refreshing token:', error);
      this.logout();
      return null;
    }
  }

  static isAuthenticated(): boolean {
    return !!localStorage.getItem('authToken');
  }

  static getStoredUser(): User | null {
    try {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  }
}
