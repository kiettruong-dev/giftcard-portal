
// outsource
import { useMemo, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
// component
import LoginScreen from "@screens/00_Common/01_Login/login_screen";
// hooks
import { useAuth } from "@hooks";
// function
import { useGetToken } from "@utils";
// constants
import { APP_URL, type AccountType } from "@contants";

const PrivateRoute = ({ children, required }: {children: ReactNode, required: AccountType[]}) => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    const { queryUserInfo } = useAuth()
    const isLogin  = queryUserInfo?.data
    const { type } = useGetToken()
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    const hasRole = useMemo(() => {
        return required?.find((item) => {
            return type?.includes(item);
        });
    },[required, type])
    // -------------------------- MAIN --------------------------
    if ( !isLogin ) {
        return (
            <LoginScreen />
        );
    }
    if ( isLogin && !Boolean(hasRole) ) {
        return <Navigate to={APP_URL.NOT_FOUND} replace />;
    }
    return children
};

export default PrivateRoute