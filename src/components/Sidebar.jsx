import {
    FilePlus2,
    Files,
    Gauge,
    Globe2,
    UserCircle,
    X
} from "lucide-react";

import { NavLink } from "react-router-dom";

const links = [
    {
        to: "/dashboard",
        label: "Dashboard",
        icon: Gauge
    },
    {
        to: "/countries",
        label: "Countries",
        icon: Globe2
    },
    {
        to: "/requests",
        label: "Requests",
        icon: Files
    },
    {
        to: "/requests/create",
        label: "Create request",
        icon: FilePlus2
    },
    {
        to: "/profile",
        label: "Profile",
        icon: UserCircle
    }
];

function Sidebar({
    open,
    onClose
}) {
    return (
        <>
            {open && (
                <button
                    type="button"
                    aria-label="Close sidebar"
                    onClick={onClose}
                    className="
                        fixed inset-0 z-40 bg-blue-950/40
                        backdrop-blur-sm lg:hidden
                    "
                />
            )}

            <aside
                className={`
                    fixed bottom-4 left-4 top-24 z-50
                    w-72 rounded-3xl border border-white/70
                    bg-white/90 p-4 shadow-2xl
                    shadow-blue-950/10 backdrop-blur-xl
                    transition-transform duration-300
                    lg:translate-x-0
                    ${
                        open
                            ? "translate-x-0"
                            : "-translate-x-[120%]"
                    }
                `}
            >
                <div className="mb-5 flex items-center justify-between px-2 lg:hidden">
                    <p className="font-black text-blue-950">
                        Navigation
                    </p>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl p-2 hover:bg-blue-50"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="mb-5 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 p-4 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                        Workspace
                    </p>

                    <h2 className="mt-2 text-lg font-black">
                        Trade Management
                    </h2>

                    <p className="mt-1 text-sm text-blue-100">
                        Manage countries and trade requests.
                    </p>
                </div>

                <nav className="space-y-1.5">
                    {links.map((link) => {
                        const Icon = link.icon;

                        return (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                onClick={onClose}
                                className={({ isActive }) => `
                                    group flex items-center gap-3
                                    rounded-2xl px-4 py-3
                                    text-sm font-bold
                                    transition-all duration-300
                                    ${
                                        isActive
                                            ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                                            : "text-slate-500 hover:translate-x-1 hover:bg-blue-50 hover:text-blue-700"
                                    }
                                `}
                            >
                                <Icon size={20} />
                                {link.label}
                            </NavLink>
                        );
                    })}
                </nav>

                <div
                    className="
                        absolute bottom-4 left-4 right-4
                        rounded-2xl border border-blue-100
                        bg-blue-50 p-4
                    "
                >
                    <p className="text-sm font-black text-blue-950">
                        Secure workspace
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                        Your API requests are authenticated using JWT.
                    </p>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;