// outsource
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// abi
import { systemApi } from "@services";
// type
import {
    type AuditLogItemType,
    type AuditLogFilterType,
    type FeatureFilterType,
} from "@types";
// constants
import { ITEM_PER_PAGE, QUERY_KEY } from "@contants";
import { message } from "antd";
// hooks

export const useSystem = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    const initFilter: AuditLogFilterType = {
        page: 1,
        pageSize: ITEM_PER_PAGE,
        search: null,
        action: null,
        dateTo: null,
        dateFrom: null,
    };
    const initFilterFeature: FeatureFilterType = {
        page: 1,
        pageSize: ITEM_PER_PAGE,
        search: null,
        group: null,
        status: null,
    };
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
    const queryFeatureFilter = useQuery({
        queryKey: [QUERY_KEY.SYSTEM_FEATURE_FILTER],
        queryFn: () => Promise.resolve(initFilterFeature),
        initialData: (): FeatureFilterType => initFilterFeature,
        enabled: false,
    });
    const queryFeatureDialog = useQuery({
        queryKey: [QUERY_KEY.SYSTEM_FEATURE_DIALOG],
        queryFn: () => Promise.resolve(null),
        initialData: (): {
            type: "FEATURE";
            action: "CONFIRM";
            data?: { id: string; isEnable: boolean };
        } | null => null,
        enabled: false,
    });

    // -------------------------- SET ---------------------------
    const handleChangeFilter = (data: AuditLogFilterType) => {
        queryClient.setQueryData([QUERY_KEY.SYSTEM_AUDIT_LOG_FILTER], data);
    };

    const handleChangeFeatureFilter = (data: FeatureFilterType) => {
        queryClient.setQueryData([QUERY_KEY.SYSTEM_FEATURE_FILTER], data);
    };

    const handleDialogDetail = (data: AuditLogItemType | null) => {
        queryClient.setQueryData([QUERY_KEY.SYSTEM_AUDIT_LOG_DETAIL], data);
    };

    const handleChangeDialog = (
        data: {
            type: string;
            action: string;
            data: { id: string; isEnable: boolean };
        } | null
    ) => {
        queryClient.setQueryData([QUERY_KEY.SYSTEM_FEATURE_DIALOG], data);
    };
    // -------------------------- HOOK --------------------------

    const useAuditLoglist = (data: AuditLogFilterType) => {
        return useQuery({
            queryKey: [QUERY_KEY.SYSTEM_AUDIT_LOG_LIST, data],
            queryFn: async () => {
                const result = await systemApi.auditLogList(data);
                return result;
            },
            enabled: !!data,
        });
    };

    const useFeatureList = (data: FeatureFilterType) => {
        return useQuery({
            queryKey: [QUERY_KEY.SYSTEM_FEATURE_LIST, data],
            queryFn: async () => {
                const result = await systemApi.featureList(data);
                return result;
            },
            enabled: !!data,
        });
    };

    const mutationChangeStatus = useMutation({
        mutationFn: (data: {
            id: string;
            isEnable: boolean;
            password: string;
            reason: string;
        }) =>
            systemApi.featureStatus({
                id: data.id,
                data: {
                    isEnable: data.isEnable,
                    password: data.password,
                    reason: data.reason,
                },
            }),
        onError: (error: any) => {
            const errMessage = error?.response?.data?.error?.message;
            const join =
                typeof errMessage === "object"
                    ? errMessage.join(", ")
                    : errMessage;
            message.error(join);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.SYSTEM_FEATURE_LIST],
            });
            message.success("Thay đổi trạng thái thành công!");
        },
    });

    // -------------------------- MAIN --------------------------
    return {
        queryAuditFilter,
        handleChangeFilter,
        useAuditLoglist,
        queryAuditlogDialog,
        handleDialogDetail,

        queryFeatureFilter,
        handleChangeFeatureFilter,
        useFeatureList,
        handleChangeDialog,
        queryFeatureDialog,
        mutationChangeStatus,
    };
};
