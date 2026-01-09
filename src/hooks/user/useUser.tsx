// outsource
import { useQuery, useQueryClient } from "@tanstack/react-query";
// abi
// type
import { type UserFilterType } from "@types";
// constants
import { ITEM_PER_PAGE, QUERY_KEY } from "@contants";
// hooks

export const useUser = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    const initFilter:UserFilterType = {
        page: 1,
        pageSize: ITEM_PER_PAGE,
        search: null,
        status: "ALL"
    }
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryUserFilter = useQuery({
        queryKey: [QUERY_KEY.USER_FILTER],
        queryFn: () => Promise.resolve(initFilter),
        initialData: (): UserFilterType => initFilter,
        enabled: false,
    });
    // -------------------------- SET --------------------------- 
    const handleChangeFilter = (data: UserFilterType ) => {
        queryClient.setQueryData(
            [QUERY_KEY.USER_FILTER],
            data
        );
    };
    // -------------------------- HOOK --------------------------
    // -------------------------- MAIN -------------------------- 
    return {
        queryUserFilter,
        handleChangeFilter
    };
};