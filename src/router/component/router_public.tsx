// outsource
import { Navigate } from "react-router-dom";
// hooks
// function
import { useAuth } from "@hooks";
// constants
import { APP_URL } from "@contants";

const PublicRoute = ({ children }) => {
    // -------------------------- VAR ---------------------------
    // -------------------------- STATE -------------------------
    const { queryUserInfo } = useAuth()
    const isLogin = queryUserInfo?.data
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return !isLogin ? children : <Navigate to={APP_URL.LOGIN} replace />;

};

export default PublicRoute
