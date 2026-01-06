
export const ACCOUNT_TYPE = {
    ADMIN: 'ADMIN',
    MERCHANT: 'MERCHANT',
    STAFF_SYSTEM: 'STAFF_SYSTEM',
    STAFF_MERCHANT: 'STAFF_MERCHANT',
} as const
export type AccountType = keyof typeof ACCOUNT_TYPE

