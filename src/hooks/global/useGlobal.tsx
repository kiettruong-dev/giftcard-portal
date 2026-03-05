// outsource
import { useQuery, useQueryClient } from "@tanstack/react-query";
// abi
// type
// constants
import { QUERY_KEY } from "@contants";
import { globalApi } from "@services";
// hooks

export const useGolbal = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryOpenMenu = useQuery({
        queryKey: [QUERY_KEY.OPEN_MENU],
        queryFn: () => Promise.resolve(false),
        initialData: (): boolean => false,
        enabled: false,
    });
    const queryHighLight = useQuery({
        queryKey: [QUERY_KEY.HIGHLIGHT],
        queryFn: () => Promise.resolve(["1"]),
        initialData: (): string[] => ["1"],
        enabled: false,
    });
    // -------------------------- SET ---------------------------
    const handleOpenMenu = (isOpen: boolean) => {
        queryClient.setQueryData([QUERY_KEY.OPEN_MENU], isOpen);
    };
    const handleHighLight = (highLight: string[]) => {
        queryClient.setQueryData([QUERY_KEY.HIGHLIGHT], highLight);
    };

    // -------------------------- HOOK --------------------------

    const useTokenPrice = () => {
        return useQuery({
            queryKey: [QUERY_KEY.TOKEN_PRICE],
            queryFn: async () => {
                const result = await globalApi.tokenPrice();
                return result;
            },
        });
    };
    // -------------------------- MAIN --------------------------
    return {
        queryOpenMenu,
        handleOpenMenu,
        queryHighLight,
        handleHighLight,
        useTokenPrice,
    };
};
