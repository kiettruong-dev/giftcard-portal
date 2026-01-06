// outsource
import { createBrowserRouter } from "react-router-dom";
// components
import ErrorScreen from "@screens/00_Common/00_Error/error_screen";
import LoginScreen from "@screens/00_Common/01_Login/login_screen";
import PublicRoute from "./component/router_public";
// hooks
// function
// constants
import { APP_URL } from "@contants";
// styled

export const routerPublic = createBrowserRouter([
    {
        path: APP_URL.LOGIN,
        index: true,
        element: (
            <PublicRoute>
                <LoginScreen />
            </PublicRoute>
        ),
        errorElement: <ErrorScreen />,  
    },
    {
        path: "*",
        element: (
            <LoginScreen />
        ),
    },
]);
