import { type PaginationType, type AccountStatusType, type CommonFilterType, type SocialType } from "@contants";

export type MerchantFilterType = CommonFilterType & {
    status?: AccountStatusType | null,
}


export interface MerchantItemType {
    _id?: string;
    businessName?: string;
    code?: string;
    createdAt?: string;
    description?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
    logo?: string;
    socialLinks?: SocialType[];
    status?: AccountStatusType;
    updatedAt?: string;
    userCode?: string;
    userId?: string;
    [property: string]: any;
}

export interface MerchantListType {
    merchants: MerchantItemType[];
    paginate: PaginationType;
}

