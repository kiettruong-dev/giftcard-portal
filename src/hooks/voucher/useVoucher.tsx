// outsource
import { useQuery, useQueryClient } from "@tanstack/react-query";
// api
import { voucherApi } from "@services";
// type
import { type VoucherDialogDetailType, type VoucherFilterType } from "@types";
// constants
import { ITEM_PER_PAGE, QUERY_KEY, VOUCHER_STATUS } from "@contants";
// hooks

export const useVoucher = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    const initFilter: VoucherFilterType = {
        page: 1,
        pageSize: ITEM_PER_PAGE,
        search: null,
        status: VOUCHER_STATUS.ALL,
    };
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------

    const queryVocuherFilter = useQuery({
        queryKey: [QUERY_KEY.VOUCHER_FILTER],
        queryFn: () => Promise.resolve(initFilter),
        initialData: (): VoucherFilterType => initFilter,
        enabled: false,
    });

    const queryDialogDetail = useQuery({
        queryKey: [QUERY_KEY.VOUCHER_DIALOG_DETAIL],
        queryFn: () => Promise.resolve(null),
        initialData: (): VoucherDialogDetailType | null => null,
        enabled: false,
    });

    // -------------------------- SET ---------------------------

    const handleChangeFilter = (data: VoucherFilterType) => {
        queryClient.setQueryData([QUERY_KEY.VOUCHER_FILTER], data);
    };

    const handleDialogDetail = (data: VoucherDialogDetailType | null) => {
        queryClient.setQueryData([QUERY_KEY.VOUCHER_DIALOG_DETAIL], data);
    };

    // -------------------------- HOOK --------------------------

    const useVoucherList = (data: VoucherFilterType) => {
        return useQuery({
            queryKey: [QUERY_KEY.VOUCHER_LIST, data],
            queryFn: async () => {
                const result = await voucherApi.voucherList(data);
                return result;
            },
            enabled: !!data,
        });
    };

    // -------------------------- MAIN --------------------------
    return {
        queryVocuherFilter,
        handleChangeFilter,
        useVoucherList,
        queryDialogDetail,
        handleDialogDetail,
    };
};
