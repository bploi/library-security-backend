import { Navigate } from "react-router-dom";
import { getUser, isLoggedIn } from "../utils/auth";

function ProtectedRoute({ children, allowRoles }) {
    if (!isLoggedIn()) {
        return <Navigate to="/login" replace />;
    }

    const user = getUser();

    if (allowRoles && !allowRoles.includes(user?.role)) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;