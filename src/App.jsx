import {
    Navigate,
    Route,
    Routes
} from "react-router-dom";

import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Countries from "./pages/Countries";
import CreateRequest from "./pages/CreateRequest";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import Requests from "./pages/Requests";

function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                }
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                element={
                    <ProtectedRoute>
                        <AppLayout />
                    </ProtectedRoute>
                }
            >
                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="/countries"
                    element={<Countries />}
                />

                <Route
                    path="/requests"
                    element={<Requests />}
                />

                <Route
                    path="/requests/create"
                    element={<CreateRequest />}
                />

                <Route
                    path="/profile"
                    element={<Profile />}
                />
            </Route>

            <Route
                path="*"
                element={<NotFound />}
            />
        </Routes>
    );
}

export default App;