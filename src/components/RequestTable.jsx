import {
    CalendarDays,
    Check,
    Eye,
    FileInput,
    FileOutput,
    MoreHorizontal,
    Pencil,
    Trash2,
    UserRound
} from "lucide-react";

import { useState } from "react";
import { Link } from "react-router-dom";

import { isAdmin } from "../utils/auth";

function statusClasses(status) {
    const normalizedStatus = String(status || "").toUpperCase();

    const classes = {
        PENDING:
            "border-amber-200 bg-amber-50 text-amber-700",

        ACCEPTED:
            "border-emerald-200 bg-emerald-50 text-emerald-700",

        REFUSED:
            "border-red-200 bg-red-50 text-red-700",

        REJECTED:
            "border-red-200 bg-red-50 text-red-700",

        TO_UPDATE:
            "border-violet-200 bg-violet-50 text-violet-700"
    };

    return (
        classes[normalizedStatus] ||
        "border-slate-200 bg-slate-50 text-slate-600"
    );
}

function formatStatus(status) {
    if (!status) {
        return "Unknown";
    }

    return String(status)
        .replaceAll("_", " ")
        .toLowerCase()
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDate(value) {
    if (!value) {
        return "—";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    }).format(date);
}

function RequestTable({
    requests = [],
    onEdit,
    onDelete
}) {
    const [openMenuId, setOpenMenuId] = useState(null);
    const admin = isAdmin();

    if (requests.length === 0) {
        return (
            <div className="px-6 py-20 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <FileInput size={30} />
                </div>

                <h3 className="mt-5 text-lg font-black text-slate-900">
                    No requests found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                    No trade requests match the current search and filter
                    settings.
                </p>

                <Link
                    to="/requests/create"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
                >
                    Create request
                </Link>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full">
                <thead>
                    <tr className="border-b border-slate-100 bg-slate-50/80 text-left text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
                        <th className="px-6 py-4">Request</th>
                        <th className="px-6 py-4">Type</th>
                        <th className="px-6 py-4">Country</th>
                        <th className="px-6 py-4">Submitted by</th>
                        <th className="px-6 py-4">Created</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                    {requests.map((request) => {
                        const type = String(
                            request.type ||
                            request.requestType ||
                            ""
                        ).toUpperCase();

                        const countryName =
                            request.country?.name ||
                            request.countryName ||
                            request.country?.code ||
                            "Unknown country";

                        const userName =
                            request.user?.fullName ||
                            request.user?.name ||
                            request.user?.email ||
                            request.userName ||
                            request.userEmail ||
                            "Current user";

                        return (
                            <tr
                                key={request.id}
                                className="group transition-colors hover:bg-blue-50/40"
                            >
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 font-black text-blue-700">
                                            #{request.id}
                                        </div>

                                        <div>
                                            <p className="font-bold text-slate-900">
                                                Trade request
                                            </p>

                                            <p className="mt-0.5 text-xs text-slate-400">
                                                ID {request.id}
                                            </p>
                                        </div>
                                    </div>
                                </td>

                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className={`rounded-lg p-2 ${
                                                type === "EXPORT"
                                                    ? "bg-violet-50 text-violet-600"
                                                    : "bg-cyan-50 text-cyan-600"
                                            }`}
                                        >
                                            {type === "EXPORT" ? (
                                                <FileOutput size={17} />
                                            ) : (
                                                <FileInput size={17} />
                                            )}
                                        </div>

                                        <span className="text-sm font-bold text-slate-700">
                                            {type || "Trade"}
                                        </span>
                                    </div>
                                </td>

                                <td className="px-6 py-5">
                                    <p className="text-sm font-bold text-slate-700">
                                        {countryName}
                                    </p>

                                    {request.country?.code && (
                                        <p className="mt-1 text-xs text-slate-400">
                                            {request.country.code}
                                        </p>
                                    )}
                                </td>

                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-2 text-sm text-slate-600">
                                        <UserRound
                                            size={16}
                                            className="text-slate-400"
                                        />

                                        <span>{userName}</span>
                                    </div>
                                </td>

                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-2 text-sm text-slate-500">
                                        <CalendarDays
                                            size={16}
                                            className="text-slate-400"
                                        />

                                        {formatDate(request.createdAt)}
                                    </div>
                                </td>

                                <td className="px-6 py-5">
                                    <span
                                        className={`
                                            inline-flex items-center gap-1.5
                                            rounded-full border px-3 py-1.5
                                            text-xs font-bold
                                            ${statusClasses(request.status)}
                                        `}
                                    >
                                        {String(request.status).toUpperCase() ===
                                            "ACCEPTED" && (
                                            <Check size={13} />
                                        )}

                                        {formatStatus(request.status)}
                                    </span>
                                </td>

                                <td className="relative px-6 py-5 text-right">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenMenuId(
                                                openMenuId === request.id
                                                    ? null
                                                    : request.id
                                            )
                                        }
                                        className="rounded-xl p-2 text-slate-400 transition hover:bg-white hover:text-blue-600 hover:shadow"
                                    >
                                        <MoreHorizontal size={20} />
                                    </button>

                                    {openMenuId === request.id && (
                                        <div className="absolute right-6 top-14 z-20 w-44 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 text-left shadow-2xl">
                                            <button
                                                type="button"
                                                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                                            >
                                                <Eye size={16} />
                                                View details
                                            </button>

                                            {admin && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        onEdit(request);
                                                        setOpenMenuId(null);
                                                    }}
                                                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-amber-50 hover:text-amber-700"
                                                >
                                                    <Pencil size={16} />
                                                    Review request
                                                </button>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    onDelete(request);
                                                    setOpenMenuId(null);
                                                }}
                                                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default RequestTable;