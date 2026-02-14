import { api } from './base';
import type { User } from './types/user';

export const usersApi = {
    getMe: async () => {
        const response = await api.get<User>('/users/me');
        return response.data;
    },
};
