import { type AccountType, type PaginationType, type CommonFilterType, type KycStatusType, type AccountStatusType, type AccountMethodType } from "@contants";

export type UserFilterType = CommonFilterType & {
    status?: AccountStatusType | null,
    kycStatus?: KycStatusType | null,
    method?: AccountMethodType | null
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