import { API_URL, STORAGE_KEYS } from "../utils/constants";

function getToken() {
    return localStorage.getItem(STORAGE_KEYS.token);
}

async function request(
    endpoint,
    {
        method = "GET",
        body,
        headers = {}
    } = {}
) {
    const token = getToken();

    const requestHeaders = {
        ...headers
    };

    if (body !== undefined) {
        requestHeaders["Content-Type"] = "application/json";
    }

    if (token) {
        requestHeaders.Authorization = `Bearer ${token}`;
    }

    let response;

    try {
        response = await fetch(`${API_URL}${endpoint}`, {
            method,
            headers: requestHeaders,
            body:
                body !== undefined
                    ? JSON.stringify(body)
                    : undefined
        });
    } catch {
        throw new Error(
            "Cannot connect to the backend. Make sure Spring Boot is running."
        );
    }

    if (response.status === 401) {
        localStorage.removeItem(STORAGE_KEYS.token);
        localStorage.removeItem(STORAGE_KEYS.user);

        if (window.location.pathname !== "/login") {
            window.location.href = "/login";
        }

        throw new Error("Your session has expired.");
    }

    const contentType =
        response.headers.get("content-type") || "";

    let data = null;

    if (response.status !== 204) {
        if (contentType.includes("application/json")) {
            data = await response.json();
        } else {
            data = await response.text();
        }
    }

    if (!response.ok) {
        let message = `Request failed with status ${response.status}.`;

        if (typeof data === "string" && data.trim()) {
            message = data;
        } else if (data?.message) {
            message = data.message;
        } else if (data?.error) {
            message = data.error;
        }

        throw new Error(message);
    }

    return data;
}

export const api = {
    get(endpoint) {
        return request(endpoint);
    },

    post(endpoint, body) {
        return request(endpoint, {
            method: "POST",
            body
        });
    },

    put(endpoint, body) {
        return request(endpoint, {
            method: "PUT",
            body
        });
    },

    patch(endpoint, body) {
        return request(endpoint, {
            method: "PATCH",
            body
        });
    },

    delete(endpoint) {
        return request(endpoint, {
            method: "DELETE"
        });
    }
};