import {
    CheckCircle2,
    ChevronDown,
    Filter,
    Plus,
    RefreshCw,
    Search,
    SlidersHorizontal,
    X
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { api } from "../api/api";
import Button from "../components/Button";
import Loading from "../components/Loading";
import Modal from "../components/Modal";
import RequestTable from "../components/RequestTable";
import {
    REQUEST_STATUSES,
    REQUEST_TYPES
} from "../utils/constants";
import {
    canCreateRequest,
    getCurrentRole,
    isAdmin
} from "../utils/auth";

function Requests() {
    const [requests, setRequests] = useState([]);
    const [countries, setCountries] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [typeFilter, setTypeFilter] = useState("ALL");

    const [editingRequest, setEditingRequest] = useState(null);
    const [deleteRequest, setDeleteRequest] = useState(null);

    const [editForm, setEditForm] = useState({
        status: "PENDING",
        countryId: ""
    });

    const admin = isAdmin();
    const role = getCurrentRole();

    async function loadData() {
        try {
            setLoading(true);
            setError("");

            const countryData = await api.get("/countries");
            setCountries(
                Array.isArray(countryData) ? countryData : []
            );

            try {
                const requestData = await api.get("/requests");

                setRequests(
                    Array.isArray(requestData) ? requestData : []
                );
            } catch (requestError) {
                if (requestError.message.includes("403")) {
                    setRequests([]);

                    setError(
                        "Your account is not authorized to view all requests. Sign in as an administrator or add a backend endpoint for the current user's requests."
                    );
                } else {
                    throw requestError;
                }
            }
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        if (!success) {
            return;
        }

        const timeout = window.setTimeout(() => {
            setSuccess("");
        }, 3500);

        return () => window.clearTimeout(timeout);
    }, [success]);

    const filteredRequests = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        return requests.filter((request) => {
            const countryName =
                request.country?.name ||
                request.countryName ||
                "";

            const userName =
                request.user?.name ||
                request.user?.fullName ||
                request.user?.email ||
                request.userName ||
                "";

            const matchesSearch =
                !normalizedSearch ||
                String(request.id).includes(normalizedSearch) ||
                String(countryName)
                    .toLowerCase()
                    .includes(normalizedSearch) ||
                String(userName)
                    .toLowerCase()
                    .includes(normalizedSearch);

            const matchesStatus =
                statusFilter === "ALL" ||
                String(request.status).toUpperCase() ===
                    statusFilter;

            const matchesType =
                typeFilter === "ALL" ||
                String(
                    request.type ||
                    request.requestType
                ).toUpperCase() === typeFilter;

            return (
                matchesSearch &&
                matchesStatus &&
                matchesType
            );
        });
    }, [requests, search, statusFilter, typeFilter]);

    function openEditModal(request) {
        setEditingRequest(request);

        setEditForm({
            status: request.status || "PENDING",
            countryId: String(
                request.country?.id ||
                request.countryId ||
                ""
            )
        });
    }

    async function handleUpdate(event) {
        event.preventDefault();

        if (!editForm.status || !editForm.countryId) {
            setError("Status and country are required.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            await api.put(
                `/requests/${editingRequest.id}`,
                {
                    status: editForm.status,
                    countryId: Number(editForm.countryId)
                }
            );

            setEditingRequest(null);
            setSuccess("Request updated successfully.");

            await loadData();
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete() {
        if (!deleteRequest) {
            return;
        }

        try {
            setSaving(true);
            setError("");

            await api.delete(`/requests/${deleteRequest.id}`);

            setDeleteRequest(null);
            setSuccess("Request deleted successfully.");

            await loadData();
        } catch (requestError) {
            setError(requestError.message);
        } finally {
            setSaving(false);
        }
    }

    function clearFilters() {
        setSearch("");
        setStatusFilter("ALL");
        setTypeFilter("ALL");
    }

    if (loading) {
        return (
            <Loading
                fullPage
                message="Loading trade requests..."
            />
        );
    }

    return (
        <div className="page-enter space-y-6">
            {success && (
                <div className="fixed right-5 top-24 z-[70] flex max-w-sm items-center gap-3 rounded-2xl border border-emerald-200 bg-white px-5 py-4 shadow-2xl">
                    <div className="rounded-full bg-emerald-100 p-2 text-emerald-600">
                        <CheckCircle2 size={20} />
                    </div>

                    <p className="text-sm font-bold text-slate-700">
                        {success}
                    </p>

                    <button
                        type="button"
                        onClick={() => setSuccess("")}
                        className="ml-auto text-slate-400"
                    >
                        <X size={18} />
                    </button>
                </div>
            )}

            <section className="glass-card overflow-hidden rounded-[2rem]">
                <div className="relative overflow-hidden px-7 py-8 md:px-9">
                    <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-blue-100/80 to-transparent" />

                    <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div>
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
                                Trade operations
                            </div>

                            <h1 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
                                Requests
                            </h1>

                            <p className="mt-3 max-w-2xl leading-7 text-slate-500">
                                Review, organize and manage import and
                                export requests across supported markets.
                            </p>

                            <p className="mt-2 text-sm font-semibold text-slate-400">
                                Signed in as {role || "authenticated user"}
                            </p>
                        </div>

                        {canCreateRequest() && (
                            <Link
                                to="/requests/create"
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:bg-blue-700"
                            >
                                <Plus size={18} />
                                New request
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            {error && (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold leading-6 text-red-700">
                    {error}
                </div>
            )}

            <section className="glass-card rounded-[2rem] p-5 md:p-6">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
                    <div className="relative flex-1">
                        <Search
                            size={19}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="search"
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                            placeholder="Search by request ID, country or user..."
                            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />
                    </div>

                    <div className="relative">
                        <Filter
                            size={17}
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <select
                            value={statusFilter}
                            onChange={(event) =>
                                setStatusFilter(event.target.value)
                            }
                            className="min-w-48 appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm font-semibold text-slate-600 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        >
                            <option value="ALL">
                                All statuses
                            </option>

                            {REQUEST_STATUSES.map((status) => (
                                <option
                                    key={status.value}
                                    value={status.value}
                                >
                                    {status.label}
                                </option>
                            ))}
                        </select>

                        <ChevronDown
                            size={17}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                    </div>

                    <div className="relative">
                        <SlidersHorizontal
                            size={17}
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <select
                            value={typeFilter}
                            onChange={(event) =>
                                setTypeFilter(event.target.value)
                            }
                            className="min-w-44 appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm font-semibold text-slate-600 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        >
                            <option value="ALL">
                                All types
                            </option>

                            {REQUEST_TYPES.map((type) => (
                                <option
                                    key={type.value}
                                    value={type.value}
                                >
                                    {type.label}
                                </option>
                            ))}
                        </select>

                        <ChevronDown
                            size={17}
                            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={loadData}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                        <RefreshCw size={17} />
                        Refresh
                    </button>

                    {(search ||
                        statusFilter !== "ALL" ||
                        typeFilter !== "ALL") && (
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="text-sm font-bold text-slate-500 hover:text-blue-700"
                        >
                            Clear
                        </button>
                    )}
                </div>
            </section>

            <section className="glass-card overflow-visible rounded-[2rem]">
                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                    <div>
                        <h2 className="text-lg font-black text-slate-900">
                            Request registry
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {filteredRequests.length} of {requests.length}{" "}
                            requests displayed
                        </p>
                    </div>

                    {admin && (
                        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                            Administrator view
                        </span>
                    )}
                </div>

                <RequestTable
                    requests={filteredRequests}
                    onEdit={openEditModal}
                    onDelete={setDeleteRequest}
                />
            </section>

            <Modal
                open={Boolean(editingRequest)}
                onClose={() => setEditingRequest(null)}
                title="Review request"
                description={`Update request #${editingRequest?.id || ""}`}
            >
                <form
                    onSubmit={handleUpdate}
                    className="space-y-5"
                >
                    <div>
                        <label className="mb-2 block text-sm font-bold text-slate-700">
                            Decision status
                        </label>

                        <select
                            value={editForm.status}
                            onChange={(event) =>
                                setEditForm((current) => ({
                                    ...current,
                                    status: event.target.value
                                }))
                            }
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        >
                            {REQUEST_STATUSES.map((status) => (
                                <option
                                    key={status.value}
                                    value={status.value}
                                >
                                    {status.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-bold text-slate-700">
                            Destination country
                        </label>

                        <select
                            value={editForm.countryId}
                            onChange={(event) =>
                                setEditForm((current) => ({
                                    ...current,
                                    countryId: event.target.value
                                }))
                            }
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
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
                    </div>

                    <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                        <Button
                            variant="secondary"
                            onClick={() =>
                                setEditingRequest(null)
                            }
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            loading={saving}
                        >
                            Save decision
                        </Button>
                    </div>
                </form>
            </Modal>

            <Modal
                open={Boolean(deleteRequest)}
                onClose={() => setDeleteRequest(null)}
                title="Delete request"
                description="This action cannot be undone."
                maxWidth="max-w-md"
            >
                <p className="leading-7 text-slate-600">
                    Are you sure you want to permanently delete request{" "}
                    <strong>#{deleteRequest?.id}</strong>?
                </p>

                <div className="mt-6 flex justify-end gap-3">
                    <Button
                        variant="secondary"
                        onClick={() =>
                            setDeleteRequest(null)
                        }
                    >
                        Keep request
                    </Button>

                    <Button
                        variant="danger"
                        loading={saving}
                        onClick={handleDelete}
                    >
                        Delete request
                    </Button>
                </div>
            </Modal>
        </div>
    );
}

export default Requests;