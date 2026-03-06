// outsource
import { createBrowserRouter } from "react-router-dom";
// components
import { LayoutRoot } from "@layout";
import ErrorScreen from "@screens/00_Common/00_Error/error_screen";
import NotFoundScreen from "@screens/00_Common/02_Not_Found/not_found_screen";
import PrivateRoute from "./component/router_private";
import NetworkScreen from "@screens/01_Admin/00_Network_Token/network_sreen";
import TokenScreen from "@screens/01_Admin/00_Network_Token/token_sreen";
import BalanceBankScreen from "@screens/01_Admin/01_Balance/balance_bank_screen";
import BalanceOnChainScreen from "@screens/01_Admin/01_Balance/balance_onchain_screen";
import ProfileScreen from "@screens/00_Common/04_Profile/profile_screen";
import UserScreen from "@screens/01_Admin/02_User/user_screen";
import UserDetail from "@screens/01_Admin/02_User/user_detail";
import MerchantScreen from "@screens/01_Admin/03_Merchant/merchant_screen";
import MerchantDetailScreen from "@screens/01_Admin/03_Merchant/merchant_detail_screen";
import AuditLogScreen from "@screens/01_Admin/04_System/Audit_Log/audit_log";
// hooks
// function
// constants
import { ACCOUNT_TYPE, APP_URL } from "@contants";
import Fee from "@screens/01_Admin/05_Fee/fee";
import Feature from "@screens/01_Admin/04_System/Feature/feature";
import VoucherScreen from "@screens/01_Admin/06_Voucher/voucher_screen";
import MarketplaceScreen from "@screens/01_Admin/07_Marketplace/marketplace_screen";
// styled

export const adminRoutes = [
    {
        path: APP_URL.PROFILE,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <ProfileScreen />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.MANAGER_NETWORK,
        index: true,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <NetworkScreen />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.MANAGER_TOKEN,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <TokenScreen />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.BALANCE_BANK,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <BalanceBankScreen />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.BALANCE_ONCHAIN,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <BalanceOnChainScreen />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.USER_LIST,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <UserScreen />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.USER_DETAIL,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <UserDetail />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.MERCHANT_LIST,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <MerchantScreen />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.MERCHANT_DETAIL,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <MerchantDetailScreen />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.AUDIT_LOG,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <AuditLogScreen />
            </PrivateRoute>
        ),
    },

    {
        path: APP_URL.FEE_LIST,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <Fee />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.FEATURE_LIST,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <Feature />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.VOUCHER_LIST,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <VoucherScreen />
            </PrivateRoute>
        ),
    },
    {
        path: APP_URL.MARKETPLACE_LIST,
        element: (
            <PrivateRoute required={[ACCOUNT_TYPE.ADMIN_ROOT]}>
                <MarketplaceScreen />
            </PrivateRoute>
        ),
    },
];

export const routerPrivate = createBrowserRouter([
    {
        element: <LayoutRoot />,
        errorElement: <ErrorScreen />,
        children: adminRoutes,
    },
    {
        path: "*",
        element: <NotFoundScreen />,
    },
]);
