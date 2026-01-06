// outsource
import { useQuery, useQueryClient } from "@tanstack/react-query";
// abi
// type
// constants
import { QUERY_KEY } from "@contants";
// hooks

export const useNetworkToken = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryNetworkTokenDialogAdd = useQuery({
        queryKey: [QUERY_KEY.NETWORK_TOKEN_DIALOG_ADD],
        queryFn: () => Promise.resolve(null),
        initialData: (): "NETWORK" | "TOKEN" | null=> null,
        enabled: false,
    });
    // -------------------------- SET --------------------------- 
    const handleChangeDialogAdd = (data: "NETWORK" | "TOKEN" | null) => {
        queryClient.setQueryData(
            [QUERY_KEY.NETWORK_TOKEN_DIALOG_ADD],
            data
        );
    };
    // -------------------------- HOOK --------------------------
    // -------------------------- MAIN --------------------------
    return {
        queryNetworkTokenDialogAdd,
        handleChangeDialogAdd
    };
};
