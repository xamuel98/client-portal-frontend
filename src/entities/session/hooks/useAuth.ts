import {
    useSessionQuery,
    useLoginMutation,
    useRegisterInitiateMutation,
    useRegisterVerifyMutation,
    useLogoutMutation,
} from './session-hooks';

export const useAuth = () => {
    const { data: user, isLoading, isFetched } = useSessionQuery();
    const loginMutation = useLoginMutation();
    const logoutMutation = useLogoutMutation();
    const registerInitiateMutation = useRegisterInitiateMutation();
    const registerVerifyMutation = useRegisterVerifyMutation();

    const login = async (data: any) => {
        try {
            await loginMutation.mutateAsync(data);
            return { success: true };
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || 'Login failed',
            };
        }
    };

    const registerInitiate = async (data: any) => {
        try {
            await registerInitiateMutation.mutateAsync(data);
            return { success: true };
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || 'Register initiate failed',
            };
        }
    };

    const registerVerify = async (data: { token: string }) => {
        try {
            const result = await registerVerifyMutation.mutateAsync(data);
            return { success: true, tempToken: result.tempToken, email: result.email };
        } catch (error: any) {
            return {
                success: false,
                message: error.response?.data?.message || 'Verification failed',
            };
        }
    };

    const logout = () => {
        logoutMutation.mutate();
    };

    return {
        isAuthenticated: !!user,
        user,
        isLoading: isLoading && !isFetched,
        login,
        logout,
        registerInitiate,
        registerVerify,
        loginMutation,
        logoutMutation,
        registerInitiateMutation,
        registerVerifyMutation,
    };
};
