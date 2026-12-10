import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../stores/useAuthStore";
import { isAdminRole } from "./authRoles";

export const RequireAuth = ({ children }) => {
    const location = useLocation();
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const token = useAuthStore((state) => state.token);
    const user = useAuthStore((state) => state.user);

    if (!isAuthenticated || !token || !user) {
        return (
            <Navigate
                to="/auth/login"
                replace
                state={{ from: location.pathname + location.search }}
            />
        );
    }

    return children;
};

export const RequireAdmin = ({ children }) => {
    const location = useLocation();
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const token = useAuthStore((state) => state.token);
    const user = useAuthStore((state) => state.user);

    if (!isAuthenticated || !token || !user) {
        return (
            <Navigate
                to="/auth/login"
                replace
                state={{ from: location.pathname + location.search }}
            />
        );
    }

    if (!isAdminRole(user.maLoaiNguoiDung)) {
        return <Navigate to="/" replace />;
    }

    return children;
};
