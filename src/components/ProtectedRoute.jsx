import { Navigate, useLocation } from "react-router-dom";
import { STORAGE_KEYS } from "../utils/constants";

function ProtectedRoute({ children }) {
    const location = useLocation();
    const token = localStorage.getItem(STORAGE_KEYS.token);

    if (!token) {
        return (
            <Navigate
                to="/login"
                replace
                state={{
                    from: location.pathname
                }}
            />
        );
    }

    return children;
}

export default ProtectedRoute;