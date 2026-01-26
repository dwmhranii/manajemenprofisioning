/**
 * API Client Configuration
 * Base HTTP client with JWT token management
 */

// API Base URL - change this based on environment
export const API_BASE_URL = 'https://g5j3nd2j-8000.asse.devtunnels.ms/api/v1';

// Token storage keys
const TOKEN_KEY = 'auth_token';
const TOKEN_TYPE_KEY = 'auth_token_type';

/**
 * Get stored JWT token
 */
export const getToken = (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
};

/**
 * Set JWT token in storage
 */
export const setToken = (token: string, tokenType: string = 'Bearer'): void => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(TOKEN_TYPE_KEY, tokenType);
};

/**
 * Remove JWT token from storage
 */
export const removeToken = (): void => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_TYPE_KEY);
};

/**
 * Check if user has valid token
 */
export const hasToken = (): boolean => {
    return !!getToken();
};

/**
 * Get authorization header value
 */
export const getAuthHeader = (): string | null => {
    const token = getToken();
    const tokenType = localStorage.getItem(TOKEN_TYPE_KEY) || 'Bearer';
    return token ? `${tokenType} ${token}` : null;
};

/**
 * API Error class for structured error handling
 */
export class ApiError extends Error {
    status: number;
    errors?: Record<string, string[]>;

    constructor(message: string, status: number, errors?: Record<string, string[]>) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.errors = errors;
    }

    /**
     * Get first error message from errors object
     */
    getFirstError(): string {
        if (this.errors) {
            const firstKey = Object.keys(this.errors)[0];
            if (firstKey && this.errors[firstKey]?.length > 0) {
                return this.errors[firstKey][0];
            }
        }
        return this.message;
    }
}

/**
 * Default request headers
 */
const getDefaultHeaders = (includeAuth: boolean = true): HeadersInit => {
    const headers: HeadersInit = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    };

    if (includeAuth) {
        const authHeader = getAuthHeader();
        if (authHeader) {
            headers['Authorization'] = authHeader;
        }
    }

    return headers;
};

/**
 * Handle API response
 */
const handleResponse = async <T>(response: Response): Promise<T> => {
    const data = await response.json();

    if (!response.ok) {
        throw new ApiError(
            data.message || 'An error occurred',
            response.status,
            data.errors
        );
    }

    return data as T;
};

/**
 * API Client with common HTTP methods
 */
export const apiClient = {
    /**
     * GET request
     */
    get: async <T>(endpoint: string, includeAuth: boolean = true): Promise<T> => {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'GET',
            headers: getDefaultHeaders(includeAuth),
        });
        return handleResponse<T>(response);
    },

    /**
     * POST request
     */
    post: async <T>(
        endpoint: string,
        data?: unknown,
        includeAuth: boolean = true
    ): Promise<T> => {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: getDefaultHeaders(includeAuth),
            body: data ? JSON.stringify(data) : undefined,
        });
        return handleResponse<T>(response);
    },

    /**
     * PUT request
     */
    put: async <T>(
        endpoint: string,
        data?: unknown,
        includeAuth: boolean = true
    ): Promise<T> => {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'PUT',
            headers: getDefaultHeaders(includeAuth),
            body: data ? JSON.stringify(data) : undefined,
        });
        return handleResponse<T>(response);
    },

    /**
     * DELETE request
     */
    delete: async <T>(endpoint: string, includeAuth: boolean = true): Promise<T> => {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'DELETE',
            headers: getDefaultHeaders(includeAuth),
        });
        return handleResponse<T>(response);
    },
};
