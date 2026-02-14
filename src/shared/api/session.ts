import { api } from './base';
import type {
    InitiateRegisterRequest,
    LoginRequest,
    LoginResponse,
    LogoutRequest,
    RefreshRequest,
    VerifyRegisterRequest,
    VerifyRegisterResponse,
} from './types/session';

export const sessionApi = {
    login: async (data: LoginRequest) => {
        const response = await api.post<LoginResponse>('/auth/login', data);
        return response.data;
    },
    initiateRegister: async (data: InitiateRegisterRequest) => {
        const response = await api.post('/auth/register/initiate', data);
        return response.data;
    },
    verifyRegister: async (data: VerifyRegisterRequest) => {
        const response = await api.post<VerifyRegisterResponse>('/auth/register/verify', data);
        return response.data;
    },
    logout: async (data: LogoutRequest) => {
        const response = await api.post('/auth/logout', data);
        return response.data;
    },
    refresh: async (data: RefreshRequest) => {
        const response = await api.post<LoginResponse>('/auth/refresh', data);
        return response.data;
    },
};
