// outsource
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import { useTranslation } from "react-i18next";
// abi
import { networkTokenApi } from "@services";
// type
import { type NetworkTokenFilterType } from "@types";
// constants
import { ITEM_PER_PAGE, QUERY_KEY } from "@contants";
// hooks

export const useNetworkToken = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    const { t } = useTranslation()
    const initFilter:NetworkTokenFilterType = {
        page: 1,
        pageSize: ITEM_PER_PAGE,
        search: null
    }
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryNetworkTokenDialog = useQuery({
        queryKey: [QUERY_KEY.NETWORK_TOKEN_DIALOG],
        queryFn: () => Promise.resolve(null),
        initialData: (): { type: "NETWORK" | "TOKEN", action: "ADD" | "EDIT", data?: any} | null=> null,
        enabled: false,
    });

    const queryNetworkTokenFilter = useQuery({
        queryKey: [QUERY_KEY.NETWORK_TOKEN_FILTER],
        queryFn: () => Promise.resolve(initFilter),
        initialData: (): NetworkTokenFilterType => initFilter,
        enabled: false,
    });
    // -------------------------- SET --------------------------- 
    const handleChangeDialog = (data: { type: "NETWORK" | "TOKEN", action: "ADD" | "EDIT", data?: any} | null ) => {
        queryClient.setQueryData(
            [QUERY_KEY.NETWORK_TOKEN_DIALOG],
            data
        );
    };

    const handleChangeFilter = (data: NetworkTokenFilterType ) => {
        queryClient.setQueryData(
            [QUERY_KEY.NETWORK_TOKEN_FILTER],
            data
        );
    };
    // -------------------------- HOOK --------------------------
    const mutationNetworkAdd = useMutation({
        mutationFn: (data: FormData) => networkTokenApi.networkAdd(data),
        onError: (error: any) => {
            const errMessage = error?.response?.data?.error?.message;
            const join =
                typeof errMessage === "object"
                    ? errMessage.join(", ")
                    : errMessage;
            message.error(t(join));
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.NETWORK_LIST],
            });
            message.success("Thêm Network thành công!");
        },
    });
    const useNetworklist = (data: NetworkTokenFilterType) => {
        return useQuery({
            queryKey: [QUERY_KEY.NETWORK_LIST,data],
            queryFn: async () => {
                const result = await networkTokenApi.networkList(data);
                return result;
            },
            enabled: !!data
        });
    };
    // -------------------------- MAIN --------------------------
    return {
        queryNetworkTokenDialog,
        handleChangeDialog,
        useNetworklist,
        mutationNetworkAdd,
        queryNetworkTokenFilter,
        handleChangeFilter
    };
};