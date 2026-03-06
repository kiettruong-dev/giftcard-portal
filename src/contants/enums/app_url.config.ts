export enum APP_URL {
    HOME = "/",
    NOT_FOUND = "/not-found",
    LOGIN = "/login",
    PROFILE = "/profile",
    AUDIT_LOG = "/admin/audit-log",
    // NETWORK & TOKEN
    MANAGER_NETWORK = "/admin/manager-network",
    MANAGER_TOKEN = "/admin/manager-token",
    // BALANCE
    BALANCE_ONCHAIN = "/admin/balance/onchain",
    BALANCE_BANK = "/admin/balance/bank",
    // USER
    USER_LIST = "/admin/user",
    USER_DETAIL = "/admin/user/:id",
    // MERCHANT
    MERCHANT_LIST = "/admin/merchant",
    MERCHANT_DETAIL = "/admin/merchant/:id",
    // FEE
    FEE_LIST = "/admin/fee",
    // FEATURE
    FEATURE_LIST = "/admin/feature",
    // VOUCHER
    VOUCHER_LIST = "/admin/voucher",
    // MARKETPLACE
    MARKETPLACE_LIST = "/admin/marketplace",
}
