import {
    Bell,
    LogOut,
    Menu,
    ShieldCheck,
    UserCircle
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { STORAGE_KEYS } from "../utils/constants";

function Navbar({ onMenuClick }) {
    const navigate = useNavigate();

    const storedUser = localStorage.getItem(STORAGE_KEYS.user);

    let user = null;

    try {
        user = storedUser ? JSON.parse(storedUser) : null;
    } catch {
        user = null;
    }

    function logout() {
        localStorage.removeItem(STORAGE_KEYS.token);
        localStorage.removeItem(STORAGE_KEYS.user);
        navigate("/login");
    }

    return (
        <header className="sticky top-0 z-40 px-4 pt-4 md:px-6">
            <nav
                className="
                    mx-auto flex max-w-[1500px] items-center
                    justify-between rounded-2xl
                    border border-white/80 bg-white/90
                    px-4 py-3 shadow-xl shadow-blue-950/8
                    backdrop-blur-xl md:px-6
                "
            >
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onMenuClick}
                        className="
                            rounded-xl p-2 text-slate-600
                            transition-colors hover:bg-blue-50
                            hover:text-blue-700 lg:hidden
                        "
                    >
                        <Menu size={22} />
                    </button>

                    <Link
                        to="/dashboard"
                        className="flex items-center gap-3"
                    >
                        <div
                            className="
                                rounded-xl bg-gradient-to-br
                                from-blue-600 to-blue-800 p-2.5
                                text-white shadow-lg shadow-blue-600/25
                            "
                        >
                            <ShieldCheck size={23} />
                        </div>

                        <div className="hidden sm:block">
                            <p className="text-base font-black tracking-tight text-blue-950">
                                TradeFlow
                            </p>

                            <p className="text-xs font-medium text-slate-400">
                                Management System
                            </p>
                        </div>
                    </Link>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        className="
                            relative rounded-xl p-2.5 text-slate-500
                            transition-all hover:bg-blue-50
                            hover:text-blue-700
                        "
                    >
                        <Bell size={20} />

                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
                    </button>

                    <Link
                        to="/profile"
                        className="
                            hidden items-center gap-3 rounded-xl
                            px-3 py-2 transition-colors
                            hover:bg-blue-50 sm:flex
                        "
                    >
                        <div className="rounded-full bg-blue-100 p-1.5 text-blue-700">
                            <UserCircle size={22} />
                        </div>

                        <div className="max-w-32">
                            <p className="truncate text-sm font-bold text-blue-950">
                                {user?.name ||
                                    user?.email ||
                                    "Account"}
                            </p>

                            <p className="truncate text-xs font-medium text-slate-400">
                                {user?.role || "Authenticated user"}
                            </p>
                        </div>
                    </Link>

                    <button
                        type="button"
                        onClick={logout}
                        className="
                            flex items-center gap-2 rounded-xl
                            bg-blue-50 px-3 py-2.5
                            text-sm font-bold text-blue-700
                            transition-all duration-300
                            hover:bg-blue-600 hover:text-white
                        "
                    >
                        <LogOut size={18} />

                        <span className="hidden md:inline">
                            Logout
                        </span>
                    </button>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;