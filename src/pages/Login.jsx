import {
    ArrowRight,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    ShieldCheck
} from "lucide-react";

import { useState } from "react";
import {
    Link,
    useLocation,
    useNavigate
} from "react-router-dom";

import { api } from "../api/api";
import Button from "../components/Button";
import { STORAGE_KEYS } from "../utils/constants";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!form.email.trim() || !form.password) {
            setError("Email and password are required.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await api.post("/auth/login", {
                email: form.email.trim(),
                password: form.password
            });

            if (!response?.token) {
                throw new Error(
                    "The backend did not return an authentication token."
                );
            }

            localStorage.setItem(
                STORAGE_KEYS.token,
                response.token
            );

            if (response.user) {
                localStorage.setItem(
                    STORAGE_KEYS.user,
                    JSON.stringify(response.user)
                );
            }

            const destination =
                location.state?.from || "/dashboard";

            navigate(destination, {
                replace: true
            });
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main
            className="
                relative flex min-h-screen items-center
                justify-center overflow-hidden
                bg-gradient-to-br
                from-blue-950 via-blue-800 to-blue-500
                px-4 py-10
            "
        >
            <div className="absolute left-[8%] top-[10%] h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
            <div className="absolute bottom-[6%] right-[6%] h-96 w-96 rounded-full bg-blue-200/20 blur-3xl" />

            <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl lg:grid-cols-2">
                <section className="hidden flex-col justify-between p-10 text-white lg:flex">
                    <div>
                        <div className="inline-flex items-center gap-3 rounded-2xl bg-white/15 px-4 py-3 backdrop-blur">
                            <ShieldCheck size={25} />

                            <span className="font-black">
                                TradeFlow
                            </span>
                        </div>

                        <h1 className="mt-16 max-w-lg text-5xl font-black leading-[1.08] tracking-tight">
                            Manage international trade with clarity.
                        </h1>

                        <p className="mt-6 max-w-md text-lg leading-8 text-blue-100">
                            A secure dashboard for managing countries,
                            import requests and export requests.
                        </p>
                    </div>

                    <div className="float-animation rounded-3xl border border-white/20 bg-white/10 p-5">
                        <p className="text-sm font-semibold text-blue-100">
                            Secure authentication
                        </p>

                        <p className="mt-2 text-xl font-black">
                            Protected with JWT and role-based access
                        </p>
                    </div>
                </section>

                <section className="bg-white p-6 sm:p-10">
                    <div className="mx-auto max-w-md">
                        <div className="mb-8 lg:hidden">
                            <div className="inline-flex items-center gap-3 rounded-2xl bg-blue-600 px-4 py-3 text-white">
                                <ShieldCheck size={24} />
                                <span className="font-black">
                                    TradeFlow
                                </span>
                            </div>
                        </div>

                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                            Welcome back
                        </p>

                        <h2 className="mt-2 text-4xl font-black tracking-tight text-blue-950">
                            Sign in
                        </h2>

                        <p className="mt-3 text-slate-500">
                            Enter your account credentials to continue.
                        </p>

                        {error && (
                            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                                {error}
                            </div>
                        )}

                        <form
                            onSubmit={handleSubmit}
                            className="mt-8 space-y-5"
                        >
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Email address
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="name@example.com"
                                        autoComplete="email"
                                        className="
                                            w-full rounded-2xl border
                                            border-slate-200 bg-slate-50
                                            py-3.5 pl-12 pr-4
                                            text-slate-900 outline-none
                                            transition-all duration-300
                                            placeholder:text-slate-400
                                            focus:border-blue-500
                                            focus:bg-white
                                            focus:ring-4
                                            focus:ring-blue-100
                                        "
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Password
                                </label>

                                <div className="relative">
                                    <LockKeyhole
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="password"
                                        value={form.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        className="
                                            w-full rounded-2xl border
                                            border-slate-200 bg-slate-50
                                            py-3.5 pl-12 pr-12
                                            text-slate-900 outline-none
                                            transition-all duration-300
                                            placeholder:text-slate-400
                                            focus:border-blue-500
                                            focus:bg-white
                                            focus:ring-4
                                            focus:ring-blue-100
                                        "
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                (current) => !current
                                            )
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={19} />
                                        ) : (
                                            <Eye size={19} />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                loading={loading}
                                icon={ArrowRight}
                                className="w-full"
                            >
                                Sign in
                            </Button>
                        </form>

                        <p className="mt-7 text-center text-sm text-slate-500">
                            Do not have an account?{" "}
                            <Link
                                to="/register"
                                className="font-bold text-blue-600 hover:text-blue-800"
                            >
                                Create one
                            </Link>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Login;