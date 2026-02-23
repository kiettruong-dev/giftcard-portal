import {
    type PaginationType,
    type ActionType,
    type CommonFilterType,
    type AccountType,
} from "@contants";

export type AuditLogFilterType = CommonFilterType & {
    action: ActionType | null;
    dateTo: string | null;
    dateFrom: string | null;
};

export type FeatureFilterType = CommonFilterType & {
    group: string | null;
    status: boolean | null;
};

export interface AuditLogItemType {
    _id: string;
    action: ActionType;
    createdAt: string;
    entity: string;
    entityId: string;
    ip: string;
    newValue: any;
    oldValue: any;
    performedBy: {
        userId: string;
        email: string;
        roles: AccountType[];
    };
    requestId: string;
    updatedAt: string;
    userAgent: string;
}

export interface AuditLogListType {
    list: AuditLogItemType[];
    paginate: PaginationType;
}

export interface FeatureItemType {
    _id: string;
    createdAt: string;
    description: string;
    displayName: string;
    featureKey: string;
    group: string;
    isEnable: boolean;
    lastReason: null | string;
    updatedAt: string;
    updatedBy: null | {
        _id?: null | string;
        email?: null | string;
        fullName?: null | string;
        username?: null | string;
    };
}

export interface FeatureListType {
    features: FeatureItemType[];
    paginate: PaginationType;
}
