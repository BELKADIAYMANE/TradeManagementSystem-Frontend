import { useCallback, useEffect, useState } from "react";
import { api } from "../api/api";

function useFetch(endpoint, options = {}) {
    const {
        immediate = true,
        initialData = null
    } = options;

    const [data, setData] = useState(initialData);
    const [loading, setLoading] = useState(immediate);
    const [error, setError] = useState("");

    const execute = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const result = await api.get(endpoint);
            setData(result);

            return result;
        } catch (requestError) {
            setError(requestError.message);
            throw requestError;
        } finally {
            setLoading(false);
        }
    }, [endpoint]);

    useEffect(() => {
        if (immediate) {
            execute().catch(() => {
                // The error is already stored in state.
            });
        }
    }, [execute, immediate]);

    return {
        data,
        setData,
        loading,
        error,
        setError,
        refetch: execute
    };
}

export default useFetch;