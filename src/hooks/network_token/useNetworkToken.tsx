// outsource
import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import { useTranslation } from "react-i18next";
// abi
import { networkTokenApi } from "@services";
// type
import { type RpcItemType, type NetworkTokenFilterType } from "@types";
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
        search: null,
        isTestnet: "ALL"
    }
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryNetworkTokenDialog = useQuery({
        queryKey: [QUERY_KEY.NETWORK_TOKEN_DIALOG],
        queryFn: () => Promise.resolve(null),
        initialData: (): { type: "NETWORK" | "TOKEN", action: "ADD" | "EDIT", data?: any} | null=> null,
        enabled: false,
    });

    const queryRpcDrawer = useQuery({
        queryKey: [QUERY_KEY.NETWORK_RPC_DRAWER],
        queryFn: () => Promise.resolve(null),
        initialData: (): { chainId: string | undefined, rpc: RpcItemType[]} | null => null,
        enabled: false,
    });

    const queryRpcDialog = useQuery({
        queryKey: [QUERY_KEY.NETWORK_RPC_DIALOG],
        queryFn: () => Promise.resolve(null),
        initialData: (): { chainId: string | undefined, rpc: RpcItemType | undefined} | null | null => null,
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

    const handleRpcDrawer = (data: { chainId: string | undefined, rpc: RpcItemType[]} | null | null ) => {
        queryClient.setQueryData(
            [QUERY_KEY.NETWORK_RPC_DRAWER],
            data
        );
    };

    const handleRpcDialog = (data: { chainId: string | undefined, rpc: RpcItemType | undefined} | null | null ) => {
        queryClient.setQueryData(
            [QUERY_KEY.NETWORK_RPC_DIALOG],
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

    const mutationNetworkEdit = useMutation({
        mutationFn: (data: { id: string, info: FormData}) => networkTokenApi.networkEdit(data),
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
            message.success("Chỉnh sửa Network thành công!");
        },
    });

    const mutationTokenAdd = useMutation({
        mutationFn: (data: FormData) => networkTokenApi.tokenAdd(data),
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
                queryKey: [QUERY_KEY.TOKEN_LIST],
            });
            message.success("Thêm Token thành công!");
        },
    });

    const mutationTokenEdit = useMutation({
        mutationFn: (data: { id: string, info: FormData}) => networkTokenApi.tokenEdit(data),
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
                queryKey: [QUERY_KEY.TOKEN_LIST],
            });
            message.success("Chỉnh sửa Token thành công!");
        },
    });

    const mutationRpcAdd = useMutation({
        mutationFn: (data: { id: string, info:{ url: string, priority: number }}) => networkTokenApi.rpcAdd(data),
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
            message.success("Thêm RPC thành công!");
        },
    });

    const mutationRpcEdit = useMutation({
        mutationFn: (data: { id: string, rpcs: string, info:{ url: string, priority: number, isActive: boolean }}) => networkTokenApi.rpcUpdate(data),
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
            message.success("Chỉnh sửa RPC thành công!");
        },
    });

    const mutationRpcDelete = useMutation({
        mutationFn: (data: { id: string, rpcs: string}) => networkTokenApi.rpcDelete(data),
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
            message.success("Xoá RPC thành công!");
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

    const useTokenlist = (data: NetworkTokenFilterType) => {
        return useQuery({
            queryKey: [QUERY_KEY.TOKEN_LIST,data],
            queryFn: async () => {
                const result = await networkTokenApi.tokenList(data);
                return result;
            },
            enabled: !!data
        });
    };

    const useInfiniteNetwork = () => {
        return useInfiniteQuery({
            queryKey: [QUERY_KEY.NETWORK_ALL],
            queryFn: async ({ pageParam }) => {
                const result = await networkTokenApi.networkList(pageParam);
                return result;
            },
            refetchOnWindowFocus: false,
            refetchIntervalInBackground: false,
            placeholderData: keepPreviousData,
            gcTime: 0,
            retry: 1,
            initialPageParam: {
                page: 1,
                pageSize: ITEM_PER_PAGE,
            },
            getNextPageParam: (lastPage) => {
                const currentPage = lastPage?.paginate?.page;
                const totalPages = Math.ceil(lastPage?.paginate?.total / ITEM_PER_PAGE);
                if (currentPage < totalPages) {
                    return {
                        page: currentPage + 1,
                        pageSize: ITEM_PER_PAGE,
                    };
                }
                return undefined;
            },
            staleTime: 5 * 60 * 1000,
        });
    };

    // -------------------------- MAIN -------------------------- 
    return {
        queryNetworkTokenDialog,
        handleChangeDialog,
        useNetworklist,
        mutationNetworkAdd,
        queryNetworkTokenFilter,
        handleChangeFilter,
        mutationNetworkEdit,
        mutationTokenAdd,
        mutationTokenEdit,
        useTokenlist,
        useInfiniteNetwork,
        queryRpcDrawer,
        handleRpcDrawer,
        queryRpcDialog,
        handleRpcDialog,
        mutationRpcAdd,
        mutationRpcEdit,
        mutationRpcDelete
    };
};