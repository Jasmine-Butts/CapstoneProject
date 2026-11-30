import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../services/AuthContext";

export default function ProtectedRoute() {

    const { user, token, isAuthenticated } = useAuth();

    console.log("[PROTECTED ROUTE]", {
        userExists: !!user,
        tokenExists: !!token
    });

    if (!isAuthenticated) {
        console.trace("[PROTECTED ROUTE] Redirecting to login");

        return <Navigate to="/login" replace />;
    }

    return <Outlet />;

}