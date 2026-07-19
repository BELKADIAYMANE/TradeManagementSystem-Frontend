import { STORAGE_KEYS } from "./constants";

export function getToken() {
    return localStorage.getItem(STORAGE_KEYS.token);
}

export function decodeToken(token = getToken()) {
    if (!token) {
        return null;
    }

    try {
        const payload = token.split(".")[1];

        const normalizedPayload = payload
            .replace(/-/g, "+")
            .replace(/_/g, "/");

        const decodedPayload = decodeURIComponent(
            window
                .atob(normalizedPayload)
                .split("")
                .map(
                    (character) =>
                        `%${character
                            .charCodeAt(0)
                            .toString(16)
                            .padStart(2, "0")}`
                )
                .join("")
        );

        return JSON.parse(decodedPayload);
    } catch {
        return null;
    }
}

export function getCurrentUser() {
    const storedUser = localStorage.getItem(STORAGE_KEYS.user);

    if (storedUser) {
        try {
            return JSON.parse(storedUser);
        } catch {
            // Fall back to token contents.
        }
    }

    return decodeToken() || {};
}

export function getCurrentRole() {
    const user = getCurrentUser();

    return String(
        user.role ||
        user.authority ||
        user.roles?.[0] ||
        ""
    )
        .replace("ROLE_", "")
        .toUpperCase();
}

export function isAdmin() {
    return getCurrentRole() === "ADMIN";
}

export function canCreateRequest() {
    return ["IMPORTER", "EXPORTER"].includes(getCurrentRole());
}

export function logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.user);
}