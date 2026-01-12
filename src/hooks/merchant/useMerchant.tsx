// outsource
import { useQuery, useQueryClient } from "@tanstack/react-query";
// abi
import { merchantApi } from "@services";
// type
import { type MerchantFilterType, type UserFilterType } from "@types";
// constants
import { ITEM_PER_PAGE, QUERY_KEY } from "@contants";
// hooks

export const useMerchant = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    const initFilter:MerchantFilterType = {
        page: 1,
        pageSize: ITEM_PER_PAGE,
        search: null,
        status: "ALL",
    }
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryUserFilter = useQuery({
        queryKey: [QUERY_KEY.MERCHANT_FILTER],
        queryFn: () => Promise.resolve(initFilter),
        initialData: (): MerchantFilterType => initFilter,
        enabled: false,
    });

    const queryUserDialogStatus = useQuery({
        queryKey: [QUERY_KEY.MERCHANT_DIALOG_STATUS],
        queryFn: () => Promise.resolve(null),
        initialData: (): any | null => null,
        enabled: false,
    });
    // -------------------------- SET --------------------------- 
    const handleChangeFilter = (data: MerchantFilterType ) => {
        queryClient.setQueryData(
            [QUERY_KEY.MERCHANT_FILTER],
            data
        );
    };

    const handleDialogStatus = (data: any | null ) => {
        queryClient.setQueryData(
            [QUERY_KEY.MERCHANT_DIALOG_STATUS],
            data
        );
    };
    // -------------------------- HOOK --------------------------

    const useMerchantList = (data: UserFilterType) => {
        return useQuery({
            queryKey: [QUERY_KEY.MERCHANT_LIST, data],
            queryFn: async () => {
                const result = await merchantApi.merchantList(data);
                return result;
            },
            enabled: !!data
        });
    };

    const useMerchantDetail = (id: string) => {
        return useQuery({
            queryKey: [QUERY_KEY.MERCHANT_DETAIL, id],
            queryFn: async () => {
                const result = await merchantApi.merchantDetail(id);
                return result;
            },
            enabled: !!id
        });
    };


    // -------------------------- MAIN -------------------------- 
    return {
        queryUserFilter,
        handleChangeFilter,
        queryUserDialogStatus,
        handleDialogStatus,
        useMerchantList,
        useMerchantDetail
    };
};