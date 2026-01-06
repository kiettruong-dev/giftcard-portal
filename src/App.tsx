 
// outsource
import { Suspense } from "react";
import { RouterProvider } from "react-router-dom";
// components
import { routerPrivate, routerPublic } from "@router";
// hooks
// function
import { useAuth } from "@hooks";
// constants
// styled
import "./App.css";

const App = () => {
    // -------------------------- VAR ---------------------------
    const { queryUserInfo } = useAuth();
    const isLogin = queryUserInfo?.data;
    // -------------------------- STATE -------------------------
    // -------------------------- FUNCTION ----------------------
    // -------------------------- EFFECT ------------------------
    // -------------------------- RENDER ------------------------
    // -------------------------- MAIN --------------------------
    return (
        <Suspense fallback={<span>Loading...</span>}>
            <RouterProvider router={!isLogin ? routerPublic : routerPrivate} />
        </Suspense>
    );
};

export default App;
