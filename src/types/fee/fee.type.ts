import {
    type ServiceType,
    type CommonFilterType,
    type PaginationType,
} from "@contants";

export type FeeFilterType = Omit<CommonFilterType, "search"> & {
    service: ServiceType | null;
    currency: string | null;
};

export interface FeeAddType {
    currency: string;
    feePercent: number;
    maxFee: number;
    minFee: number;
    service: string;
}

export interface FeeItemType {
    _id: string;
    code: string;
    service: ServiceType;
    token: string;
    currency: string;
    feePercent: number;
    minFee: string;
    maxFee: string;
    isActive: boolean;
    createBy: string;
    updatedBy: string;
    createdAt: string;
    updatedAt: string;
}

export interface DetailFeeType {
    _id: string;
    code: string;
    createdAt: string;
    createdBy: {
        _id: string;
        email: string;
        fullName: string;
    };
    currency: string;
    feePercent: number;
    maxFee: string;
    minFee: string;
    service: string;
    updatedAt: string;
    updatedBy: {
        _id: string;
        email: string;
        fullName: string;
    };
    isActive: boolean;
}

export interface FeeListType {
    items: FeeItemType[];
    paginate: PaginationType;
}
