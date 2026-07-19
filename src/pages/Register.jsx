import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    CheckCircle2,
    Eye,
    EyeOff,
    LoaderCircle,
    Mail,
    Shield,
    User
} from "lucide-react";

import { api } from "../api/api";

function Register() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "IMPORTER"
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    function updateField(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (
            !form.name ||
            !form.email ||
            !form.password
        ) {
            setError("Please complete all fields.");
            return;
        }

        if (form.password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        try {
            setLoading(true);

            await api.post("/auth/register", form);

            setSuccess("Account created successfully.");

            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="app-background flex min-h-screen items-center justify-center p-6">

            <div className="glass-card w-full max-w-lg rounded-3xl p-10">

                <Link
                    to="/login"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                >
                    <ArrowLeft size={17} />
                    Back to login
                </Link>

                <h1 className="text-4xl font-black text-slate-900">
                    Create Account
                </h1>

                <p className="mt-2 text-slate-500">
                    Register a new Trade Management account.
                </p>

                {success && (
                    <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700 flex items-center gap-2">
                        <CheckCircle2 size={18}/>
                        {success}
                    </div>
                )}

                {error && (
                    <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
                        {error}
                    </div>
                )}

                <form
                    onSubmit={handleSubmit}
                    className="mt-8 space-y-6"
                >

                    <div>
                        <label className="mb-2 block font-semibold">
                            Full Name
                        </label>

                        <div className="relative">

                            <User
                                size={18}
                                className="absolute left-4 top-4 text-slate-400"
                            />

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={updateField}
                                placeholder="John Smith"
                                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                            />

                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold">
                            Email
                        </label>

                        <div className="relative">

                            <Mail
                                size={18}
                                className="absolute left-4 top-4 text-slate-400"
                            />

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={updateField}
                                placeholder="john@email.com"
                                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                            />

                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold">
                            Password
                        </label>

                        <div className="relative">

                            <Shield
                                size={18}
                                className="absolute left-4 top-4 text-slate-400"
                            />

                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                name="password"
                                value={form.password}
                                onChange={updateField}
                                placeholder="********"
                                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-12 outline-none focus:border-blue-500"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="absolute right-4 top-3 text-slate-400"
                            >
                                {showPassword
                                    ? <EyeOff size={20}/>
                                    : <Eye size={20}/>}
                            </button>

                        </div>
                    </div>

                    <div>

                        <label className="mb-2 block font-semibold">
                            Role
                        </label>

                        <select
                            name="role"
                            value={form.role}
                            onChange={updateField}
                            className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500"
                        >
                            <option value="IMPORTER">
                                Importer
                            </option>

                            <option value="EXPORTER">
                                Exporter
                            </option>

                            <option value="ADMIN">
                                Administrator
                            </option>
                        </select>

                    </div>

                    <button
                        disabled={loading}
                        className="w-full rounded-xl bg-blue-600 py-3 font-bold text-white transition hover:bg-blue-700 disabled:opacity-50"
                    >

                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <LoaderCircle
                                    className="animate-spin"
                                    size={18}
                                />
                                Creating account...
                            </span>
                        ) : (
                            "Create Account"
                        )}

                    </button>

                </form>

                <div className="mt-8 text-center text-sm">

                    Already have an account?

                    <Link
                        to="/login"
                        className="ml-2 font-bold text-blue-600 hover:text-blue-800"
                    >
                        Login
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default Register;