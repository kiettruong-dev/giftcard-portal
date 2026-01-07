import { type AccountStatusType, type AccountType } from "@contants"

export interface UserInfoType {
    id: string | null,
    username: string | null,
    isLogin: boolean
}

export interface UserProfile {
    _id: string;
    createdAt: string;
    email: string;
    fullName: string;
    lastLoginAt: string;
    logoUrl: string;
    role: AccountType;
    status: AccountStatusType;
    updatedAt: string;
    username: string;
    [property: string]: any;
}


export interface AuthChangePassword {
    oldPassword: string,
    newPassword: string,
}

export interface AuthConfirmPassword {
    requestId: string,
    otp: string,
}

export interface AuthChangePasswordResponse {
    message: string,
    expireAt: number,
    requestId: string
}