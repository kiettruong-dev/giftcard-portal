// outsource
import { useQuery, useQueryClient } from "@tanstack/react-query";
// abi
import { systemApi } from "@services";
// type
import { type AuditLogItemType, type AuditLogFilterType } from "@types";
// constants
import { ITEM_PER_PAGE, QUERY_KEY } from "@contants";
// hooks

export const useSystem = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    const initFilter:AuditLogFilterType = {
        page: 1,
        pageSize: ITEM_PER_PAGE,
        search: null,
        action: null,
        dateTo: null,
        dateFrom: null,
    }
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryAuditFilter = useQuery({
        queryKey: [QUERY_KEY.SYSTEM_AUDIT_LOG_FILTER],
        queryFn: () => Promise.resolve(initFilter),
        initialData: (): AuditLogFilterType => initFilter,
        enabled: false,
    });

    const queryAuditlogDialog = useQuery({
        queryKey: [QUERY_KEY.SYSTEM_AUDIT_LOG_DETAIL],
        queryFn: () => Promise.resolve(null),
        initialData: (): AuditLogItemType | null => null,
        enabled: false,
    });
    // -------------------------- SET --------------------------- 
    const handleChangeFilter = (data: AuditLogFilterType ) => {
        queryClient.setQueryData(
            [QUERY_KEY.SYSTEM_AUDIT_LOG_FILTER],
            data
        );
    };

    const handleDialogDetail = (data: AuditLogItemType | null ) => {
        queryClient.setQueryData(
            [QUERY_KEY.SYSTEM_AUDIT_LOG_DETAIL],
            data
        );
    };
    // -------------------------- HOOK --------------------------

    const useAuditLoglist = (data: AuditLogFilterType) => {
        return useQuery({
            queryKey: [QUERY_KEY.SYSTEM_AUDIT_LOG_LIST, data],
            queryFn: async () => {
                const result = await systemApi.auditLogList(data);
                return result;
            },
            enabled: !!data
        });
    };

    // -------------------------- MAIN -------------------------- 
    return {
        queryAuditFilter,
        handleChangeFilter,
        useAuditLoglist,
        queryAuditlogDialog,
        handleDialogDetail
    };
};