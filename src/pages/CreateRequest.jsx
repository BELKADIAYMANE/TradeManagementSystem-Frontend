import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    FileInput,
    FileOutput,
    Globe2,
    Send,
    ShieldCheck
} from "lucide-react";

import { useEffect, useState } from "react";
import {
    Link,
    useNavigate
} from "react-router-dom";

import { api } from "../api/api";
import Button from "../components/Button";
import Loading from "../components/Loading";
import {
    canCreateRequest,
    getCurrentRole
} from "../utils/auth";

function CreateRequest() {
    const navigate = useNavigate();

    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [created, setCreated] = useState(false);

    const [form, setForm] = useState({
        type: "",
        countryId: ""
    });

    const role = getCurrentRole();

    useEffect(() => {
        async function loadCountries() {
            try {
                setLoading(true);

                const data = await api.get("/countries");

                setCountries(
                    Array.isArray(data) ? data : []
                );

                if (role === "IMPORTER") {
                    setForm((current) => ({
                        ...current,
                        type: "IMPORT"
                    }));
                }

                if (role === "EXPORTER") {
                    setForm((current) => ({
                        ...current,
                        type: "EXPORT"
                    }));
                }
            } catch (requestError) {
                setError(requestError.message);
            } finally {
                setLoading(false);
            }
        }

        loadCountries();
    }, [role]);

    async function handleSubmit(event) {
        event.preventDefault();

        if (!form.type || !form.countryId) {
            setError(
                "Select a request type and destination country."
            );
            return;
        }

        try {
            setSubmitting(true);
            setError("");

            await api.post("/requests", {
                type: form.type,
                countryId: Number(form.countryId)
            });

            setCreated(true);

            window.setTimeout(() => {
                navigate("/requests");
            }, 1300);
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <Loading
                fullPage
                message="Preparing request form..."
            />
        );
    }

    if (!canCreateRequest()) {
        return (
            <section className="glass-card page-enter mx-auto max-w-2xl rounded-[2rem] p-8 text-center md:p-12">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                    <ShieldCheck size={30} />
                </div>

                <h1 className="mt-5 text-2xl font-black text-slate-900">
                    Request creation is unavailable
                </h1>

                <p className="mx-auto mt-3 max-w-lg leading-7 text-slate-500">
                    Only importer and exporter accounts can create trade
                    requests. Your current role is{" "}
                    <strong>{role || "unknown"}</strong>.
                </p>

                <Link
                    to="/dashboard"
                    className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white"
                >
                    Return to dashboard
                </Link>
            </section>
        );
    }

    if (created) {
        return (
            <section className="glass-card page-enter mx-auto max-w-2xl rounded-[2rem] p-10 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 size={40} />
                </div>

                <h1 className="mt-6 text-3xl font-black text-slate-900">
                    Request submitted
                </h1>

                <p className="mt-3 text-slate-500">
                    Your trade request has been registered successfully.
                </p>
            </section>
        );
    }

    return (
        <div className="page-enter mx-auto max-w-5xl">
            <Link
                to="/requests"
                className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-blue-700"
            >
                <ArrowLeft size={17} />
                Back to requests
            </Link>

            <section className="glass-card overflow-hidden rounded-[2rem]">
                <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 px-7 py-9 text-white md:px-10">
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-100">
                        New trade operation
                    </p>

                    <h1 className="mt-3 text-3xl font-black md:text-4xl">
                        Create a request
                    </h1>

                    <p className="mt-3 max-w-2xl leading-7 text-blue-100">
                        Select the operation type and destination market.
                        The request will be submitted for administrative
                        review.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="p-7 md:p-10"
                >
                    {error && (
                        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700">
                            {error}
                        </div>
                    )}

                    <div>
                        <div className="mb-4">
                            <p className="text-sm font-black uppercase tracking-wider text-slate-900">
                                Operation type
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                Choose whether goods are entering or
                                leaving the country.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <button
                                type="button"
                                disabled={role === "EXPORTER"}
                                onClick={() =>
                                    setForm((current) => ({
                                        ...current,
                                        type: "IMPORT"
                                    }))
                                }
                                className={`
                                    rounded-2xl border-2 p-5 text-left
                                    transition-all duration-300
                                    disabled:cursor-not-allowed
                                    disabled:opacity-40
                                    ${
                                        form.type === "IMPORT"
                                            ? "border-blue-600 bg-blue-50 shadow-lg shadow-blue-600/10"
                                            : "border-slate-100 bg-white hover:border-blue-200 hover:bg-blue-50/40"
                                    }
                                `}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="rounded-xl bg-cyan-100 p-3 text-cyan-700">
                                        <FileInput size={25} />
                                    </div>

                                    <div
                                        className={`h-5 w-5 rounded-full border-2 ${
                                            form.type === "IMPORT"
                                                ? "border-blue-600 bg-blue-600 shadow-[inset_0_0_0_4px_white]"
                                                : "border-slate-300"
                                        }`}
                                    />
                                </div>

                                <h2 className="mt-5 text-lg font-black text-slate-900">
                                    Import
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Register goods entering from a foreign
                                    market.
                                </p>
                            </button>

                            <button
                                type="button"
                                disabled={role === "IMPORTER"}
                                onClick={() =>
                                    setForm((current) => ({
                                        ...current,
                                        type: "EXPORT"
                                    }))
                                }
                                className={`
                                    rounded-2xl border-2 p-5 text-left
                                    transition-all duration-300
                                    disabled:cursor-not-allowed
                                    disabled:opacity-40
                                    ${
                                        form.type === "EXPORT"
                                            ? "border-violet-600 bg-violet-50 shadow-lg shadow-violet-600/10"
                                            : "border-slate-100 bg-white hover:border-violet-200 hover:bg-violet-50/40"
                                    }
                                `}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
                                        <FileOutput size={25} />
                                    </div>

                                    <div
                                        className={`h-5 w-5 rounded-full border-2 ${
                                            form.type === "EXPORT"
                                                ? "border-violet-600 bg-violet-600 shadow-[inset_0_0_0_4px_white]"
                                                : "border-slate-300"
                                        }`}
                                    />
                                </div>

                                <h2 className="mt-5 text-lg font-black text-slate-900">
                                    Export
                                </h2>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    Register goods leaving for a foreign
                                    market.
                                </p>
                            </button>
                        </div>
                    </div>

                    <div className="my-8 h-px bg-slate-100" />

                    <div>
                        <label className="mb-3 block text-sm font-black uppercase tracking-wider text-slate-900">
                            Destination country
                        </label>

                        <div className="relative">
                            <Globe2
                                size={20}
                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <select
                                value={form.countryId}
                                onChange={(event) =>
                                    setForm((current) => ({
                                        ...current,
                                        countryId:
                                            event.target.value
                                    }))
                                }
                                className="w-full appearance-none rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-12 font-semibold text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                            >
                                <option value="">
                                    Select a country
                                </option>

                                {countries.map((country) => (
                                    <option
                                        key={country.id}
                                        value={country.id}
                                    >
                                        {country.name} ({country.code})
                                    </option>
                                ))}
                            </select>

                            <ArrowRight
                                size={19}
                                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-slate-400"
                            />
                        </div>
                    </div>

                    <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                        <p className="text-sm font-black text-blue-950">
                            Submission summary
                        </p>

                        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                            <div>
                                <p className="text-slate-400">
                                    Account role
                                </p>

                                <p className="mt-1 font-bold text-slate-700">
                                    {role}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-400">
                                    Request type
                                </p>

                                <p className="mt-1 font-bold text-slate-700">
                                    {form.type || "Not selected"}
                                </p>
                            </div>

                            <div>
                                <p className="text-slate-400">
                                    Initial status
                                </p>

                                <p className="mt-1 font-bold text-amber-700">
                                    Pending
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col-reverse justify-end gap-3 sm:flex-row">
                        <Link
                            to="/requests"
                            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
                        >
                            Cancel
                        </Link>

                        <Button
                            type="submit"
                            size="lg"
                            loading={submitting}
                            icon={Send}
                        >
                            Submit request
                        </Button>
                    </div>
                </form>
            </section>
        </div>
    );
}

export default CreateRequest;