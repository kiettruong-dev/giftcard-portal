
export const ACCOUNT_TYPE = {
    ADMIN_ROOT: "ADMIN_ROOT",
    ADMIN: 'ADMIN',
    MERCHANT: 'MERCHANT',
    STAFF_SYSTEM: 'STAFF_SYSTEM',
    STAFF_MERCHANT: 'STAFF_MERCHANT',
} as const

export const ACCOUNT_STATUS = {
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE"
} as const

export interface CommonFilterType {
    page: number,
    pageSize: number,
    search?: string | null
}

export interface PaginationType {
    page: number,
    pageSize: number,
    total: number
}

export type AccountType = keyof typeof ACCOUNT_TYPE
export type AccountStatusType = keyof typeof ACCOUNT_STATUS

