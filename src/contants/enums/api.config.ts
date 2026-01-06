export enum API {
    // AUTH 
    LOGIN = "/api/v1/auth/login",
    LOGOUT = "/api/v1/auth/logout",
    PROFILE = "/api/v1/auth/self",
    REFRESH = "/api/v1/auth/refresh-token",
    OTP = "/api/v1/auth/login/confirm",
    AUTH_CHANGE_PASSWORD = "/api/v1/auth/password/request",
    AUTH_COFIRM_PASSWORD = "/api/v1/auth/password/confirm",
}