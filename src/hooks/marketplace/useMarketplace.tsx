// outsource
import { useQuery, useQueryClient } from "@tanstack/react-query";
// api
import { marketplaceApi } from "@services";
// type
import { type MarketplaceDialogDetailType, type MarketplaceFilterType } from "@types";
// constants
import { ITEM_PER_PAGE, QUERY_KEY, VOUCHER_STATUS } from "@contants";

export const useMarketplace = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    const initFilter: MarketplaceFilterType = {
        page: 1,
        pageSize: ITEM_PER_PAGE,
        search: null,
        status: VOUCHER_STATUS.ALL,
    };
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------

    const queryFilter = useQuery({
        queryKey: [QUERY_KEY.MARKETPLACE_FILTER],
        queryFn: () => Promise.resolve(initFilter),
        initialData: (): MarketplaceFilterType => initFilter,
        enabled: false,
    });

    const queryDialogDetail = useQuery({
        queryKey: [QUERY_KEY.MARKETPLACE_DETAIL],
        queryFn: () => Promise.resolve(null),
        initialData: (): MarketplaceDialogDetailType | null => null,
        enabled: false,
    });

    // -------------------------- SET ---------------------------

    const handleChangeFilter = (data: MarketplaceFilterType) => {
        queryClient.setQueryData([QUERY_KEY.MARKETPLACE_FILTER], data);
    };

    const handleDialogDetail = (data: MarketplaceDialogDetailType | null) => {
        queryClient.setQueryData([QUERY_KEY.MARKETPLACE_DETAIL], data);
    };

    // -------------------------- HOOK --------------------------

    const useMarketplaceList = (data: MarketplaceFilterType) => {
        return useQuery({
            queryKey: [QUERY_KEY.MARKETPLACE_LIST, data],
            queryFn: async () => {
                const result = await marketplaceApi.getItems(data);
                return result;
            },
            enabled: !!data,
        });
    };

    // -------------------------- MAIN --------------------------
    return {
        queryFilter,
        handleChangeFilter,
        useMarketplaceList,
        queryDialogDetail,
        handleDialogDetail,
    };
};
