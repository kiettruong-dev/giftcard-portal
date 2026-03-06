export enum API {
    // AUTH
    LOGIN = "/api/v1/auth/admin/login",
    LOGOUT = "/api/v1/auth/logout",
    PROFILE = "/api/v1/auth/admin/profile",
    REFRESH = "/api/v1/auth/refresh-token",
    OTP = "/api/v1/auth/admin/confirm",
    RESEND_OTP = "/api/v1/otp/resend/login",
    AUTH_CHANGE_PASSWORD = "/api/v1/auth/password/request",
    AUTH_COFIRM_PASSWORD = "/api/v1/auth/password/confirm",
    AUDITLOG = "/api/v1/audit-log",
    FEATURE = "/api/v1/features",
    FEATURE_STATUS = "/api/v1/features/:id/status",
    // NETWORK & TOKEN
    NETWORK_ADD = "/api/v1/networks",
    NETWORK_LIST = "/api/v1/networks",
    NETWORK_EDIT = "/api/v1/networks/:id",
    TOKEN_ADD = "/api/v1/tokens",
    TOKEN_EDIT = "/api/v1/tokens/:id",
    TOKEN_LIST = "/api/v1/tokens",
    RPC_ADD = "/api/v1/networks/:id/rpcs",
    RPC_EDIT = "/api/v1/networks/:id/rpcs/:rpcId",
    RPC_DELETE = "/api/v1/networks/:id/rpcs/:rpcId",
    // USER
    USER_LIST = "/api/v1/users",
    USER_DETAIL = "/api/v1/users/:id",
    USER_UPDATE_STATUS = "/api/v1/users/:id/status",
    USER_BANK_LIST = "/api/v1/users/:id/banks",
    USER_BANK_HISTORY_LIST = "/api/v1/users/:id/banks/histories",
    USER_CHANGE_STATUS = "/api/v1/status-history/user/:entityId",
    USER_BANK_HISTORY_STATUS = "/api/v1/status-history/banks/user/:entityId",
    // MERCHANT
    MERCHANT_LIST = "/api/v1/merchants",
    MERCHANT_DETAIL = "/api/v1/merchants/:id",
    MERCHANT_UPDATE = "/api/v1/merchants/:id/status",
    MERCHANT_CHANGE_STATUS = "/api/v1/status-history/merchant/:entityId",
    // FEE
    FEE = "/api/v1/fee",
    FEE_DETAIL = "/api/v1/fee/:id",
    FEE_UPDATE = "/api/v1/fee/:id",
    // VOUCHER & FEE
    VOUCHER_VERIFY = "/api/v1/vouchers/payment-verification",
    VOUCHER_LIST = "/api/v1/vouchers",
    VOUCHER_LISTING = "/api/v1/marketplaces/listings",
    // MARKETPLACE
    MARKETPLACE_ITEMS = "/api/v1/marketplaces/items",
}
