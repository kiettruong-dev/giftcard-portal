import { type AccountType } from "@contants"

export interface UserInfoType {
    id: string | null,
    username: string | null,
    isLogin: boolean
}

export interface UserProfile {
    id: string,
    createdAt: string,
    updatedAt: string
    code: string
    fullName: string
    email: string
    phone: string,
    type: AccountType
    status: any
    merchant: {
            id: string
            logoUrl: string,
            webhookUrl: string,
            whitelistIps: string[]
    },
    systemEmployee: any,
    merchantEmployee: any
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