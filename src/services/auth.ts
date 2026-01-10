import { API } from "@contants"
import { type AuthChangePassword, type AuthChangePasswordResponse, type AuthConfirmPassword, type UserProfile } from "@types"
import { api } from "./config"

const login = async (data: { email: string, password: string }) => {
    return (await api.post(API.LOGIN, data))?.data
}

const resendOtp = async (data: { email: string }) => {
    return (await api.post(API.RESEND_OTP, data))?.data
}

const otp = async (data: { email: string, requestId: string, otp: string }) => {
    return (await api.post(API.OTP, data))?.data
}

const logout = async () => {
    return api.post(API.LOGOUT)
}

const profile = async ():Promise<UserProfile> => {
    return (await api.get(API.PROFILE))?.data?.data
}

const changePassword = async (data:AuthChangePassword):Promise<AuthChangePasswordResponse> => {
    return (await api.post(API.AUTH_CHANGE_PASSWORD, data))?.data?.data
}

const confirmPassword = async (data:AuthConfirmPassword) => {
    return (await api.post(API.AUTH_COFIRM_PASSWORD, data))?.data
}

export const authApi = {
    login,
    logout,
    profile,
    otp,
    changePassword,
    confirmPassword,
    resendOtp
}