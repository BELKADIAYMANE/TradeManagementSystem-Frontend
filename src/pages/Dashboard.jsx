import {
    ArrowRight,
    Clock3,
    FileCheck2,
    Files,
    Globe2,
    Plus
} from "lucide-react";

import { Link } from "react-router-dom";

import Loading from "../components/Loading";
import StatCard from "../components/StatCard";
import useFetch from "../hooks/useFetch";

function Dashboard() {
    const {
        data: countries,
        loading: countriesLoading
    } = useFetch("/countries", {
        initialData: []
    });

    const {
        data: requests,
        loading: requestsLoading
    } = useFetch("/requests", {
        initialData: []
    });

    if (countriesLoading || requestsLoading) {
        return (
            <Loading
                fullPage
                message="Preparing your dashboard..."
            />
        );
    }

    const safeCountries = Array.isArray(countries)
        ? countries
        : [];

    const safeRequests = Array.isArray(requests)
        ? requests
        : [];

    const pendingRequests = safeRequests.filter(
        (request) =>
            String(request.status).toUpperCase() === "PENDING"
    ).length;

    const acceptedRequests = safeRequests.filter(
        (request) =>
            String(request.status).toUpperCase() === "ACCEPTED"
    ).length;

    const recentRequests = safeRequests.slice(0, 5);

    return (
        <div className="page-enter">
            <section className="glass-card relative overflow-hidden rounded-[2rem] p-7 md:p-10">
                <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-blue-100/80 to-transparent" />

                <div className="relative max-w-2xl">
                    <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">
                        Overview
                    </p>

                    <h1 className="mt-3 text-4xl font-black tracking-tight text-blue-950 md:text-5xl">
                        Welcome to TradeFlow
                    </h1>

                    <p className="mt-4 max-w-xl text-base leading-7 text-slate-500">
                        Manage countries and international trade requests
                        from one secure workspace.
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <Link
                            to="/requests/create"
                            className="
                                inline-flex items-center gap-2 rounded-xl
                                bg-blue-600 px-5 py-3
                                text-sm font-bold text-white
                                shadow-lg shadow-blue-600/25
                                transition-all duration-300
                                hover:-translate-y-0.5
                                hover:bg-blue-700
                            "
                        >
                            <Plus size={18} />
                            New request
                        </Link>

                        <Link
                            to="/requests"
                            className="
                                inline-flex items-center gap-2 rounded-xl
                                border border-blue-200 bg-white
                                px-5 py-3 text-sm font-bold text-blue-700
                                transition-all duration-300
                                hover:bg-blue-50
                            "
                        >
                            View requests
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Countries"
                    value={safeCountries.length}
                    description="Available trade destinations"
                    icon={Globe2}
                />

                <StatCard
                    title="Total requests"
                    value={safeRequests.length}
                    description="All submitted requests"
                    icon={Files}
                />

                <StatCard
                    title="Pending"
                    value={pendingRequests}
                    description="Awaiting administrative review"
                    icon={Clock3}
                />

                <StatCard
                    title="Accepted"
                    value={acceptedRequests}
                    description="Successfully approved"
                    icon={FileCheck2}
                />
            </section>

            <section className="glass-card mt-6 overflow-hidden rounded-3xl">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-blue-100 px-6 py-5">
                    <div>
                        <h2 className="text-xl font-black text-blue-950">
                            Recent requests
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Latest activity in the system.
                        </p>
                    </div>

                    <Link
                        to="/requests"
                        className="text-sm font-bold text-blue-600 hover:text-blue-800"
                    >
                        View all
                    </Link>
                </div>

                {recentRequests.length === 0 ? (
                    <div className="px-6 py-14 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                            <Files size={26} />
                        </div>

                        <h3 className="mt-4 font-black text-blue-950">
                            No requests yet
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            Create your first import or export request.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-blue-50/70">
                                <tr className="text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                                    <th className="px-6 py-4">
                                        ID
                                    </th>

                                    <th className="px-6 py-4">
                                        Type
                                    </th>

                                    <th className="px-6 py-4">
                                        Country
                                    </th>

                                    <th className="px-6 py-4">
                                        Status
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-blue-50">
                                {recentRequests.map((request) => (
                                    <tr
                                        key={request.id}
                                        className="transition-colors hover:bg-blue-50/50"
                                    >
                                        <td className="px-6 py-4 font-bold text-blue-950">
                                            #{request.id}
                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {request.type ||
                                                request.requestType ||
                                                "Trade"}
                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            {request.country?.name ||
                                                request.countryName ||
                                                "—"}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
                                                {request.status ||
                                                    "Unknown"}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}

export default Dashboard;