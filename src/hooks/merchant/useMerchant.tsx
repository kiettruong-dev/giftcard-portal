// outsource
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
// abi
import { merchantApi } from "@services";
// type
import { type MerchantItemType, type MerchantFilterType, type UserFilterType } from "@types";
// constants
import { type AccountStatusType, ITEM_PER_PAGE, QUERY_KEY } from "@contants";
import { message } from "antd";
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
    const { t } = useTranslation()
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryUserFilter = useQuery({
        queryKey: [QUERY_KEY.MERCHANT_FILTER],
        queryFn: () => Promise.resolve(initFilter),
        initialData: (): MerchantFilterType => initFilter,
        enabled: false,
    });

    const queryDialogStatus = useQuery({
        queryKey: [QUERY_KEY.MERCHANT_DIALOG_STATUS],
        queryFn: () => Promise.resolve(null),
        initialData: (): MerchantItemType | null => null,
        enabled: false,
    });
    // -------------------------- SET --------------------------- 
    const handleChangeFilter = (data: MerchantFilterType ) => {
        queryClient.setQueryData(
            [QUERY_KEY.MERCHANT_FILTER],
            data
        );
    };

    const handleDialogStatus = (data: MerchantItemType | null ) => {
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

    const mutationChangeStatus = useMutation({
        mutationFn: (data: { id: string, info: { status: AccountStatusType, reason: string } }) => merchantApi.merchantChangeStatus(data),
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
                queryKey: [QUERY_KEY.MERCHANT_DETAIL],
            });
            message.success("Thay đổi trạng thái thành công!");
        },
    });


    // -------------------------- MAIN -------------------------- 
    return {
        queryUserFilter,
        handleChangeFilter,
        queryDialogStatus,
        handleDialogStatus,
        useMerchantList,
        useMerchantDetail,
        mutationChangeStatus
    };
};