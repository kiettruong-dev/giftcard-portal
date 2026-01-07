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
    const queryNetworkTokenDialog = useQuery({
        queryKey: [QUERY_KEY.NETWORK_TOKEN_DIALOG],
        queryFn: () => Promise.resolve(null),
        initialData: (): { type: "NETWORK" | "TOKEN", action: "ADD" | "EDIT", data?: any} | null=> null,
        enabled: false,
    });
    // -------------------------- SET --------------------------- 
    const handleChangeDialog = (data: { type: "NETWORK" | "TOKEN", action: "ADD" | "EDIT", data?: any} | null ) => {
        queryClient.setQueryData(
            [QUERY_KEY.NETWORK_TOKEN_DIALOG],
            data
        );
    };
    // -------------------------- HOOK --------------------------
    // -------------------------- MAIN --------------------------
    return {
        queryNetworkTokenDialog,
        handleChangeDialog
    };
};