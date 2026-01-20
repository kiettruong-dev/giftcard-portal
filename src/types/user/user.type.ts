import { type AccountType, type PaginationType, type CommonFilterType, type KycStatusType, type AccountStatusType, type AccountMethodType } from "@contants";
import { type AuditLogItemType } from "../system/system.type";

export type UserFilterType = CommonFilterType & {
    status?: AccountStatusType | null,
    kycStatus?: KycStatusType | null,
    method?: AccountMethodType | null
}

export type UserBankFilterType = CommonFilterType & {
    status?: AccountStatusType | null,
}

export interface UserItemType {
    _id: string;
    code?: string;
    createdAt?: string;
    email?: string;
    firstName?: string;
    isMerchant?: boolean;
    kycStatus?: KycStatusType;
    lastName?: string;
    method?: AccountMethodType;
    role?: AccountType;
    status?: AccountStatusType;
    updatedAt?: string;
    [property: string]: any;
}

export interface UserListItem {
    paginate: PaginationType;
    users: UserItemType[];
}

export interface UserBankItemType {
    _id: string;
    accountName: string;
    accountNumber: string;
    bankCode: string;
    bankName: string;
    code: string;
    createdAt: string;
    merchant: string;
    status: string;
    updatedAt: string;
    [property: string]: any;
}

export interface UserBankListType {
    bankAccounts: UserBankItemType[];
    pagination: PaginationType;
}

export interface UserBankHistoryItemType {
    __v: number;
    _id: string;
    action: string;
    createdAt: string;
    entity: string;
    entityId: string;
    ip: string;
    newValue: any;
    oldValue: any;
    performedBy: {
        email: string;
        roles: AccountType[];
        userId: string;
    };
    requestId: string;
    updatedAt: string;
    userAgent: string;
    [property: string]: any;
}

export interface UserBankHistoryListType {
    histories: AuditLogItemType[],
    paginate: PaginationType
}

export interface UserChangeStatusHistoryItemType {
    _id: string;
    createdAt: string;
    entityId: string;
    entityType: string;
    fromStatus: AccountStatusType;
    performedBy: {
        email: string;
        roles: AccountType[];
        userId: string;
    };
    reason: string;
    toStatus: AccountStatusType;
    updatedAt: string;
    [property: string]: any;
}

export interface UserChangeStatusHistoryListType {
    histories: UserChangeStatusHistoryItemType[],
    paginate: PaginationType
}