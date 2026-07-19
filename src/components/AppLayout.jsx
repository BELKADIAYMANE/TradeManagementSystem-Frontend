import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function AppLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="app-background">
            <Navbar
                onMenuClick={() => setSidebarOpen(true)}
            />

            <Sidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <main
                className="
                    mx-auto max-w-[1500px]
                    px-4 pb-10 pt-6
                    md:px-6 lg:pl-[320px]
                "
            >
                <Outlet />
            </main>
        </div>
    );
}

export default AppLayout;