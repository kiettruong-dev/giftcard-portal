export const ACCOUNT_TYPE = {
    ADMIN_ROOT: "ADMIN_ROOT",
    ADMIN: "ADMIN",
    MERCHANT: "MERCHANT",
    STAFF_SYSTEM: "STAFF_SYSTEM",
    STAFF_MERCHANT: "STAFF_MERCHANT",
} as const;

export const ACCOUNT_STATUS = {
    ALL: "ALL",
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE",
    PENDING_VERIFICATION: "PENDING_VERIFICATION",
    APPROVAL: "APPROVAL",
    REJECTED: "REJECTED",
    PENDING: "PENDING",
} as const;

export interface CommonFilterType {
    page: number;
    pageSize: number;
    search?: string | null;
}

export interface PaginationType {
    page: number;
    pageSize: number;
    total: number;
}

export const KYC_STATUS = {
    ALL: "ALL",
    NOT_SUBMITTED: "NOT_SUBMITTED",
    PENDING: "PENDING",
    VERIFIED: "VERIFIED",
    REJECTED: "REJECTED",
} as const;

export const ACCOUNT_METHOD = {
    ALL: "ALL",
    MANUAL: "MANUAL",
    GOOGLE: "GOOGLE",
};

export const SERVICE = {
    CREATE_VOUCHER: "CREATE_VOUCHER",
    BUY_VOUCHER: "BUY_VOUCHER",
    TRANSFER_VOUCHER: "TRANSFER_VOUCHER",
    REDEEM_VOUCHER_TO_TOKEN: "REDEEM_VOUCHER_TO_TOKEN",
    REDEEM_VOUCHER_TO_FIAT: "REDEEM_VOUCHER_TO_FIAT",
    REDEEM_VOUCHER_TO_URBOX: "REDEEM_VOUCHER_TO_URBOX",
} as const;

export const GROUP_FEATURE = {
    MARKETPLACE: "MARKETPLACE",
    VOUCHER: "VOUCHER",
    USER: "USER",
    MERCHANT: "MERCHANT",
} as const;

export const TOKEN = {
    USDT: "USDT",
    VNDC: "VNDC",
    USDC: "USDC",
} as const;

export interface SocialType {
    url: string;
    type: "facebook";
}

export const ACTION_TYPE = {
    ALL: "ALL",
    CREATE: "CREATE",
    UPDATE: "UPDATE",
    DELETE: "DELETE",
} as const;

export const VOUCHER_STATUS = {
    ALL: "ALL",
    PENDING: "PENDING",
    CREATED: "CREATED",
    EXPIRED: "EXPIRED",
    SOLD: "SOLD",
    LISTED: "LISTED",
    TRANSFERRED: "TRANSFERRED",
    PENDING_TRANSFER: "PENDING_TRANSFER",
    REDEEMED_TOKEN: "REDEEMED_TOKEN",
    REDEEMED_URBOX: "REDEEMED_URBOX",
    CASHED_OUT: "CASHED_OUT",
    ACTIVE: "ACTIVE",
    PENDING_PAYMENT: "PENDING_PAYMENT",
} as const;

export const MARKETPLACE_STATUS = {
    ALL: "ALL",
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE",
    SOLD: "SOLD",
    CANCELLED: "CANCELLED",
    PENDING_PAYMENT: "PENDING_PAYMENT",
    PAUSED_BY_MERCHANT: "PAUSED_BY_MERCHANT",
    PAUSED_BY_SYSTEM: "PAUSED_BY_SYSTEM",
} as const;

export type AccountType = keyof typeof ACCOUNT_TYPE;
export type AccountStatusType = keyof typeof ACCOUNT_STATUS;
export type KycStatusType = keyof typeof KYC_STATUS;
export type AccountMethodType = keyof typeof ACCOUNT_METHOD;
export type SocialsType = keyof typeof ACCOUNT_METHOD;
export type ActionType = keyof typeof ACTION_TYPE;
export type ServiceType = keyof typeof SERVICE;
export type TokenType = keyof typeof TOKEN;
export type GroupFeatureType = keyof typeof GROUP_FEATURE;
export type VoucherStatusType = keyof typeof VOUCHER_STATUS;
export type MarketplaceStatusType = keyof typeof MARKETPLACE_STATUS;
