/**
 * Auth Service
 * Handles authentication API calls (login, logout only)
 */

import { apiClient, setToken, removeToken, ApiError } from './api';
import type { User, LoginRequest, LoginResponse } from '../types';

/**
 * Auth API endpoints
 */
const AUTH_ENDPOINTS = {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
};

/**
 * Login result type
 */
export interface LoginResult {
    success: boolean;
    user?: User;
    error?: string;
}

/**
 * Auth Service
 */
export const authService = {
    /**
     * Login with username/email and password
     */
    login: async (
        login: string,
        password: string,
        remember: boolean = false
    ): Promise<LoginResult> => {
        try {
            const payload: LoginRequest = { login, password, remember };
            const response = await apiClient.post<LoginResponse>(
                AUTH_ENDPOINTS.LOGIN,
                payload,
                false // Don't include auth header for login
            );

            // Store token
            setToken(response.token, response.token_type);

            return {
                success: true,
                user: response.user,
            };
        } catch (error) {
            if (error instanceof ApiError) {
                return {
                    success: false,
                    error: error.getFirstError(),
                };
            }
            return {
                success: false,
                error: 'Terjadi kesalahan koneksi. Silakan coba lagi.',
            };
        }
    },

    /**
     * Logout current user
     */
    logout: async (): Promise<void> => {
        try {
            await apiClient.post(AUTH_ENDPOINTS.LOGOUT);
        } catch (error) {
            // Ignore logout errors, we'll clear token anyway
            console.warn('Logout API call failed:', error);
        } finally {
            removeToken();
        }
    },
};
