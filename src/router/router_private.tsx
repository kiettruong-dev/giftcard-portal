// outsource
import { createBrowserRouter } from "react-router-dom";
// components
import { LayoutRoot } from "@layout";
import ErrorScreen from "@screens/00_Common/00_Error/error_screen";
import NotFoundScreen from "@screens/00_Common/02_Not_Found/not_found_screen";
import PrivateRoute from "./component/router_private";
import NetworkScreen from "@screens/01_Admin/00_Network_Token/network_sreen";
import TokenScreen from "@screens/01_Admin/00_Network_Token/token_sreen";
// hooks
// function
// constants
import { ACCOUNT_TYPE, APP_URL } from "@contants";
// styled

export const routerPrivate = createBrowserRouter([
    {
        element: <LayoutRoot />,
        children: [
            {
                path: APP_URL.HOME,
                index: true,
                element: (
                    <PrivateRoute required={[ACCOUNT_TYPE.ADMIN, ACCOUNT_TYPE.ADMIN_ROOT]}>
                        Hello word
                    </PrivateRoute>
                ),
            },
            {
                path: APP_URL.MANAGER_NETWORK,
                element: (
                    <PrivateRoute required={[ACCOUNT_TYPE.ADMIN, ACCOUNT_TYPE.ADMIN_ROOT]}>
                        <NetworkScreen />
                    </PrivateRoute>
                ),
            },
            {
                path: APP_URL.MANAGER_TOKEN,
                element: (
                    <PrivateRoute required={[ACCOUNT_TYPE.ADMIN, ACCOUNT_TYPE.ADMIN_ROOT]}>
                        <TokenScreen />
                    </PrivateRoute>
                ),
            },
        ],
        errorElement: <ErrorScreen />, 
    }, 
    {
        path: "*",
        element: <NotFoundScreen />,   
    },
]); 
