import type { 
  LoginCredentials, 
  RegisterCredentials, 
  AuthResponse, 
} from '../../features/auth/types/auth.types.ts';
import { apiClient } from '../axiosConfig.ts';

class AuthService {
  private tokenKey = 'auth_token';
  private refreshTokenKey = 'refresh_token';

  // Store tokens in localStorage
  private setTokens(token: string, refreshToken?: string): void {
    localStorage.setItem(this.tokenKey, token);
    if (refreshToken) {
      localStorage.setItem(this.refreshTokenKey, refreshToken);
    }
  }

  // Retrieve token from localStorage
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // Retrieve refresh token
  private getRefreshToken(): string | null {
    return localStorage.getItem(this.refreshTokenKey);
  }

  // Clear tokens from localStorage
  clearTokens(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.refreshTokenKey);
  }

  // Login
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<any>(`/auth/login`, credentials);
    
    // Transform API response format to match AuthResponse interface
    const authResponse: AuthResponse = {
      user: response.data.user,
      token: response.data.access_token,
      refreshToken: response.data.refresh_token,
    };
    
    this.setTokens(authResponse.token, authResponse.refreshToken);
    return authResponse;
  }

  // Register
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<any>(`/auth/register`, credentials);
    
    // Transform API response format to match AuthResponse interface
    const authResponse: AuthResponse = {
      user: response.data.user,
      token: response.data.access_token,
      refreshToken: response.data.refresh_token,
    };
    
    this.setTokens(authResponse.token, authResponse.refreshToken);
    return authResponse;
  }

  // Logout
  async logout(): Promise<void> {
    this.clearTokens();
  }

  // Refresh access token
  async refreshAccessToken(): Promise<string> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiClient.post<any>(
      `/auth/refresh`,
      { refreshToken }
    );

    const newAccessToken = response.data.access_token;
    const newRefreshToken = response.data.refresh_token;
    
    this.setTokens(newAccessToken, newRefreshToken);
    return newAccessToken;
  }
}

export const authService = new AuthService();