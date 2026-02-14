export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    accessToken: string;
    refreshToken: string;
}

export interface RegisterRequest {
    tenantName: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone?: string;
}

export interface InitiateRegisterRequest {
    email: string;
}

export interface VerifyRegisterRequest {
    token: string;
}

export interface VerifyRegisterResponse {
    message: string;
    tempToken: string;
    email: string;
}

export interface CompleteRegisterRequest {
    token: string;
    tenantName: string;
    firstName: string;
    lastName: string;
    password: string;
    phone?: string;
}

export interface LogoutRequest {
    refreshToken: string;
}

export interface RefreshRequest {
    refreshToken: string;
}
