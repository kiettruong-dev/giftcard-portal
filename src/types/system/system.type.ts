import { type PaginationType, type ActionType, type CommonFilterType, type AccountType } from "@contants"

export type AuditLogFilterType = CommonFilterType & {
    action: ActionType | null,
    dateTo: string | null,
    dateFrom: string | null
}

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
        userId: string,
        email: string,
        roles: AccountType[]
    };
    requestId: string;
    updatedAt: string;
    userAgent: string;
}

export interface AuditLogListType {
    list: AuditLogItemType[];
    paginate: PaginationType;
}