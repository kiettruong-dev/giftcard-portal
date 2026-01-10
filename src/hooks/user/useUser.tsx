// outsource
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// abi
import { userApi } from "@services";
// type
import { type UserItemType, type UserFilterType } from "@types";
// constants
import { type AccountStatusType, ITEM_PER_PAGE, QUERY_KEY } from "@contants";
import { message } from "antd";
import { useTranslation } from "react-i18next";
// hooks

export const useUser = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    const initFilter:UserFilterType = {
        page: 1,
        pageSize: ITEM_PER_PAGE,
        search: null,
        status: "ALL",
        kycStatus: "ALL",
        method: "ALL",
    }
    const { t } = useTranslation()
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryUserFilter = useQuery({
        queryKey: [QUERY_KEY.USER_FILTER],
        queryFn: () => Promise.resolve(initFilter),
        initialData: (): UserFilterType => initFilter,
        enabled: false,
    });

    const queryUserDialogStatus = useQuery({
        queryKey: [QUERY_KEY.USER_DIALOG_STATUS],
        queryFn: () => Promise.resolve(null),
        initialData: (): UserItemType | null => null,
        enabled: false,
    });
    // -------------------------- SET --------------------------- 
    const handleChangeFilter = (data: UserFilterType ) => {
        queryClient.setQueryData(
            [QUERY_KEY.USER_FILTER],
            data
        );
    };

    const handleDialogStatus = (data: UserItemType | null ) => {
        queryClient.setQueryData(
            [QUERY_KEY.USER_DIALOG_STATUS],
            data
        );
    };
    // -------------------------- HOOK --------------------------

    const mutationChangeStatus = useMutation({
        mutationFn: (data: { id: string, status: AccountStatusType}) => userApi.userChangeStatus(data),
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
                queryKey: [QUERY_KEY.USER_DETAIL],
            });
            message.success("Thay đổi trạng thái thành công!");
        },
    });

    const useUserlist = (data: UserFilterType) => {
        return useQuery({
            queryKey: [QUERY_KEY.USER_LIST, data],
            queryFn: async () => {
                const result = await userApi.userList(data);
                return result;
            },
            enabled: !!data
        });
    };

    const useUserDetail = (id: string) => {
        return useQuery({
            queryKey: [QUERY_KEY.USER_DETAIL, id],
            queryFn: async () => {
                const result = await userApi.userDetail(id);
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
        useUserlist,
        useUserDetail,
        mutationChangeStatus
    };
};