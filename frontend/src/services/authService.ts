import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: `${API_URL}/api/v1`,
});

export const login = async (username: string, password: string) => {
    const params = new URLSearchParams();
    params.append('username', username);
    params.append('password', password);

    const response = await api.post('/auth/login', params, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    });
    return response.data;
};

export const signup = async (userData: any) => {
    const response = await api.post('/auth/signup', userData);
    return response.data;
};

export const verifyMFA = async (username: string, token: string) => {
    const response = await api.post('/auth/mfa/verify', { username, token });
    return response.data;
};

export default api;
