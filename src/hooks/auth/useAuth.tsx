 
// outsource
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";
// api
import { api, authApi } from "@services";
// type
import { type AuthChangePassword, type AuthConfirmPassword } from "@types";
// constants
import {
    ACCESS_KEY,
    ACCOUNT_TYPE_KEY,
    EXPIREAT_KEY,
    QUERY_KEY,
    ROLE_KEY,
    items
} from "@contants";
// hooks
import { useCookie, useGetToken } from "@utils";

export const useAuth = () => {
    // -------------------------- VAR ---------------------------
    const queryClient = useQueryClient();
    const { setData, removeData } = useCookie();
    const { accessToken } = useGetToken();
    const { t } = useTranslation();
    // -------------------------- STATE -------------------------
    // -------------------------- INIT --------------------------
    const queryUserInfo = useQuery({
        queryKey: [QUERY_KEY.IS_LOGIN],
        queryFn: () => Promise.resolve(true),
        initialData: (): boolean => Boolean(accessToken),
        enabled: true,
    });

    const queryDialogPassword = useQuery({
        queryKey: [QUERY_KEY.RESET_PASSWORD],
        queryFn: () => Promise.resolve(false),
        initialData: (): boolean => false,
        enabled: false,
    });

    // -------------------------- SET ---------------------------
    // -------------------------- HOOK --------------------------
    const mutationLogin = useMutation({
        mutationFn: (data: { email: string; password: string }) =>
            authApi.login(data),
        onError: (error: any) => {
            const errMessage = error?.response?.data?.error?.details
            const join = typeof errMessage === "object" ? errMessage.join(", ") : errMessage
            const errorOTP = "You can request an OTP in"
            if( join.includes(errorOTP ) ) {
                const iat = localStorage.getItem(EXPIREAT_KEY)
                const seconds = dayjs(iat).diff(dayjs(),"seconds")
                message.error(`Bạn có thể yêu cầu gửi OTP sau ${seconds + 1} giây nữa!`);
            } else {
                message.error(`${t(join)}`);
            }
        },
        onSuccess: () => {
            const iat = dayjs().add(1, "minutes")
            localStorage.setItem(EXPIREAT_KEY, iat?.toString())
            message.success("Gửi OTP thành công. Vui lòng kiểm tra email!")
        },
    });
    const mutationLogout = useMutation({
        mutationFn: () => authApi.logout(),
        onError: (error: any) => {
            message.error(`${t(error?.response?.data?.message)}`);
        },
        onSuccess: () => {
            queryClient.setQueryData([QUERY_KEY.IS_LOGIN], false);
            window.location.reload();
            removeData([ACCESS_KEY, ROLE_KEY]);
            localStorage.removeItem(EXPIREAT_KEY)
        },
    });

    const mutationOtp = useMutation({
        mutationFn: (data: { email: string, requestId: string, otp: string }) => authApi.otp(data),
        onError: (error: any) => {
            const errMessage = error?.response?.data?.error?.details
            const join = typeof errMessage === "object" ? errMessage.join(", ") : errMessage
            message.error(t(join));
        },
        onSuccess: (result:any) => {
            const mapping = [
                { data: result?.data?.accessToken, key: ACCESS_KEY },
                { data: result?.data?.systemEmployee?.role ?? "", key: ROLE_KEY },
                { data: result?.data?.type, key: ACCOUNT_TYPE_KEY },
            ];
            setData(mapping);
            api.defaults.headers.common.Authorization = `Bearer ${result?.data.accessToken}`;
            const findMenu = items(t)?.find((item) =>
                item?.role?.includes(result?.data?.type)
            );
            const url = findMenu?.children
                ? findMenu?.children[0]?.url
                : findMenu?.url;
            window.location.href = url ?? "/";
        },
    });

    const useProfile = () => {
        return useQuery({
            queryKey: [QUERY_KEY.PROFILE],
            queryFn: async () => {
                const result = await authApi.profile();
                return result;
            },
            refetchInterval: 30000
        });
    };

    const handleDialogPassword = (data: boolean) => {
        queryClient.setQueryData(
            [QUERY_KEY.RESET_PASSWORD],
            data
        );
    };

    const mutationChangePassword = useMutation({
        mutationFn: ( data: AuthChangePassword) => authApi.changePassword(data),
        onError: (error: any) => {
            message.error(`${t(error?.response?.data?.message)}`);
        },
        onSuccess: () => {
            const iat = dayjs().add(1, "minutes")
            localStorage.setItem(EXPIREAT_KEY, iat?.toString())
            message.success("Gửi OTP thành công. Vui lòng kiểm tra email!")
        },
    });

    const mutationConfirmPassword = useMutation({
        mutationFn: ( data: AuthConfirmPassword) => authApi.confirmPassword(data),
        onError: (error: any) => {
            message.error(`${t(error?.response?.data?.message)}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [QUERY_KEY.PROFILE] });
            message.success("Thay đổi mật khẩu thành công. Đăng xuất sau 3s!")
            setTimeout(() => {
                mutationLogout.mutate()
            },3000)
        },
    });
    // -------------------------- MAIN --------------------------
    return {
        queryUserInfo,
        mutationLogout,
        mutationLogin,
        useProfile,
        mutationOtp,
        queryDialogPassword,
        handleDialogPassword,
        mutationChangePassword,
        mutationConfirmPassword
    };
};
