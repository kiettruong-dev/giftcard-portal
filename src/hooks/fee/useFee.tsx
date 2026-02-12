// outsource
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// abi
import { apiFee } from "@services";
// type
import { type FeeAddType, type FeeFilterType } from "src/types/fee/fee.type";
// constants
import { ITEM_PER_PAGE, QUERY_KEY } from "@contants";
import message from "antd/es/message";
// hooks

export const useFee = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    const initFilter: FeeFilterType = {
        page: 1,
        pageSize: ITEM_PER_PAGE,
        service: null,
        currency: null,
    };

    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryFeeFilter = useQuery({
        queryKey: [QUERY_KEY.FEE_FILTER],
        queryFn: () => Promise.resolve(initFilter),
        initialData: (): FeeFilterType => initFilter,
        enabled: false,
    });

    const queryFeeDialog = useQuery({
        queryKey: [QUERY_KEY.FEE_DIALOG],
        queryFn: () => Promise.resolve(null),
        initialData: (): {
            type: "FEE";
            action: "ADD" | "EDIT";
            data?: any;
        } | null => null,
        enabled: false,
    });

    // const queryUserDialogStatus = useQuery({
    //     queryKey: [QUERY_KEY.USER_DIALOG_STATUS],
    //     queryFn: () => Promise.resolve(null),
    //     initialData: (): UserItemType | null => null,
    //     enabled: false,
    // });
    // -------------------------- SET ---------------------------
    const handleChangeFilter = (data: FeeFilterType) => {
        queryClient.setQueryData([QUERY_KEY.FEE_FILTER], data);
    };

    const handleChangeDialog = (
        data: {
            type: "FEE";
            action: "ADD" | "EDIT";
            data?: any;
        } | null
    ) => {
        queryClient.setQueryData([QUERY_KEY.FEE_DIALOG], data);
    };

    // const handleDialogStatus = (data: UserItemType | null) => {
    //     queryClient.setQueryData([QUERY_KEY.USER_DIALOG_STATUS], data);
    // };
    // -------------------------- HOOK --------------------------
    const mutationFeeAdd = useMutation({
        mutationFn: (data: FeeAddType) => apiFee.feeAdd(data),
        onError: (error: any) => {
            const errMessage = error?.response?.data?.error?.message;
            const join =
                typeof errMessage === "object"
                    ? errMessage.join(", ")
                    : errMessage;
            message.error(join);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.FEE_LIST],
            });
            message.success("Thêm phí thành công!");
        },
    });

    const mutationFeeEdit = useMutation({
        mutationFn: (data: { id: string; info: Partial<FeeAddType> }) =>
            apiFee.feeEdit(data),
        onError: (error: any) => {
            const errMessage = error?.response?.data?.error?.message;
            const join =
                typeof errMessage === "object"
                    ? errMessage.join(", ")
                    : errMessage;
            message.error(join);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.FEE_LIST],
            });
            message.success("Chỉnh sửa phí thành công!");
        },
    });

    const mutationChangeStatus = useMutation({
        mutationFn: (data: { id: string; isActive: boolean }) =>
            apiFee.feeEdit({ id: data.id, info: { isActive: data.isActive } }),
        onError: (error: any) => {
            const errMessage = error?.response?.data?.error?.message;
            const join =
                typeof errMessage === "object"
                    ? errMessage.join(", ")
                    : errMessage;
            message.error(join);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.FEE_DETAIL],
            });
            queryClient.invalidateQueries({
                queryKey: [QUERY_KEY.FEE_LIST],
            });
            message.success("Thay đổi trạng thái thành công!");
        },
    });

    const useFeeList = (data: FeeFilterType) => {
        return useQuery({
            queryKey: [QUERY_KEY.FEE_LIST, data],
            queryFn: async () => {
                const result = await apiFee.feeList(data);
                return result;
            },
            enabled: !!data,
        });
    };

    const useFeeDetail = (id: string) => {
        return useQuery({
            queryKey: [QUERY_KEY.FEE_DETAIL, id],
            queryFn: async () => {
                const result = await apiFee.feeDetail(id);
                return result;
            },
            enabled: !!id,
        });
    };

    // -------------------------- MAIN --------------------------
    return {
        queryFeeFilter,
        handleChangeFilter,
        useFeeList,
        mutationFeeAdd,
        handleChangeDialog,
        queryFeeDialog,
        useFeeDetail,
        mutationFeeEdit,
        mutationChangeStatus,
    };
};
