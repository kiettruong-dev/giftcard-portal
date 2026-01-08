export enum API {
    // AUTH 
    LOGIN = "/api/v1/auth/admin/login",
    LOGOUT = "/api/v1/auth/admin/logout",
    PROFILE = "/api/v1/auth/admin/profile",
    REFRESH = "/api/v1/auth/admin/refresh-token",
    OTP = "/api/v1/auth/admin/confirm",
    AUTH_CHANGE_PASSWORD = "/api/v1/auth/password/request",
    AUTH_COFIRM_PASSWORD = "/api/v1/auth/password/confirm",
    // NETWORK & TOKEN
    NETWORK_ADD = "/api/v1/networks",
    NETWORK_LIST = "/api/v1/networks",
    NETWORK_EDIT = "/api/v1/networks/:id",
    TOKEN_ADD = "/api/v1/tokens",
    TOKEN_EDIT = "/api/v1/tokens/:id",
    TOKEN_LIST = "/api/v1/tokens",
    RPC_ADD = "/api/v1/networks/:id/rpcs",
    RPC_EDIT = "/api/v1/networks/:id/rpcs/:rpcId",
    RPC_DELETE = "/api/v1/networks/:id/rpcs/:rpcId"
}
