import {
    BadgeCheck,
    KeyRound,
    Mail,
    ShieldCheck,
    UserCircle
} from "lucide-react";

import { STORAGE_KEYS } from "../utils/constants";

function Profile() {
    const storedUser = localStorage.getItem(STORAGE_KEYS.user);

    let user = {};

    try {
        user = storedUser ? JSON.parse(storedUser) : {};
    } catch {
        user = {};
    }

    const details = [
        {
            label: "Name",
            value: user.name || user.fullName || "Not provided",
            icon: UserCircle
        },
        {
            label: "Email",
            value: user.email || user.username || "Not provided",
            icon: Mail
        },
        {
            label: "Role",
            value: user.role || "Authenticated user",
            icon: BadgeCheck
        },
        {
            label: "Authentication",
            value: "JWT secured session",
            icon: KeyRound
        }
    ];

    return (
        <div className="page-enter">
            <section className="glass-card overflow-hidden rounded-[2rem]">
                <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-7 py-10 text-white">
                    <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                        <div className="rounded-3xl bg-white/15 p-5 backdrop-blur">
                            <UserCircle size={55} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-100">
                                Account profile
                            </p>

                            <h1 className="mt-2 text-3xl font-black">
                                {user.name ||
                                    user.fullName ||
                                    user.email ||
                                    "User profile"}
                            </h1>

                            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold">
                                <ShieldCheck size={16} />
                                Secure account
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4 p-7 sm:grid-cols-2">
                    {details.map((detail) => {
                        const Icon = detail.icon;

                        return (
                            <article
                                key={detail.label}
                                className="
                                    rounded-2xl border border-blue-100
                                    bg-blue-50/50 p-5
                                    transition-all duration-300
                                    hover:-translate-y-0.5
                                    hover:bg-white hover:shadow-lg
                                "
                            >
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl bg-blue-600 p-2.5 text-white">
                                        <Icon size={20} />
                                    </div>

                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                            {detail.label}
                                        </p>

                                        <p className="mt-1 font-bold text-blue-950">
                                            {detail.value}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}

export default Profile;