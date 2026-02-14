import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { sessionApi } from '@shared/api/session';
import { usersApi } from '@shared/api/users';
import type {
    InitiateRegisterRequest,
    LoginRequest,
    VerifyRegisterRequest,
} from '@shared/api/types/session';

export const SESSION_QUERY_KEY = ['session'];

export const useSessionQuery = () => {
    return useQuery({
        queryKey: SESSION_QUERY_KEY,
        queryFn: async () => {
            const token = localStorage.getItem('token');
            if (!token) return null;
            return usersApi.getMe();
        },
        retry: false,
        staleTime: Infinity,
    });
};

export const useRegisterInitiateMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: InitiateRegisterRequest) => {
            const response = await sessionApi.initiateRegister(data);
            return response;
        },
        onSuccess: async () => {
            await queryClient.fetchQuery({ queryKey: SESSION_QUERY_KEY });
        },
    });
};

export const useRegisterVerifyMutation = () => {
    return useMutation({
        mutationFn: async (data: VerifyRegisterRequest) => {
            return sessionApi.verifyRegister(data);
        },
    });
};

export const useLoginMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: LoginRequest) => {
            const response = await sessionApi.login(data);
            localStorage.setItem('token', response.accessToken);
            if (response.refreshToken) {
                localStorage.setItem('refreshToken', response.refreshToken);
            }
            return response;
        },
        onSuccess: async () => {
            await queryClient.fetchQuery({ queryKey: SESSION_QUERY_KEY });
        },
    });
};

export const useLogoutMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            const refreshToken = localStorage.getItem('refreshToken');
            if (refreshToken) {
                try {
                    await sessionApi.logout({ refreshToken });
                } catch (error) {
                    console.error('Logout request failed:', error);
                }
            }
            localStorage.removeItem('token');
            localStorage.removeItem('refreshToken');
        },
        onSuccess: () => {
            queryClient.setQueryData(SESSION_QUERY_KEY, null);
        },
    });
};
