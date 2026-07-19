export const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:8080";

export const STORAGE_KEYS = {
    token: "token",
    user: "user"
};

export const REQUEST_TYPES = [
    {
        value: "IMPORT",
        label: "Import"
    },
    {
        value: "EXPORT",
        label: "Export"
    }
];

export const REQUEST_STATUSES = [
    {
        value: "PENDING",
        label: "Pending"
    },
    {
        value: "ACCEPTED",
        label: "Accepted"
    },
    {
        value: "REFUSED",
        label: "Refused"
    },
    {
        value: "TO_UPDATE",
        label: "Needs update"
    }
];