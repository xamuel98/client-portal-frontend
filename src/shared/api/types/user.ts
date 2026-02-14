export type UserRole = 'owner' | 'admin' | 'member' | 'client';

export interface UserProfile {
    firstName: string;
    lastName: string;
    phone?: string;
    avatar?: string;
}

export interface User {
    id: string;
    email: string;
    role: UserRole;
    profile: UserProfile;
    tenantId: string;
    isActive: boolean;
    emailVerified: boolean;
    lastLoginAt?: string;
    createdAt: string;
}
