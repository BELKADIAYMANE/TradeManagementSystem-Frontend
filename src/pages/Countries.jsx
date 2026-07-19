import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function Countries() {
    const [countries, setCountries] = useState([]);

    const [name, setName] = useState("");
    const [code, setCode] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const token = localStorage.getItem("token");

    async function fetchCountries() {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                "http://localhost:8080/countries",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error(
                    `Could not load countries. Status: ${response.status}`
                );
            }

            const data = await response.json();
            setCountries(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCountries();
    }, []);

    function resetForm() {
        setName("");
        setCode("");
        setEditingId(null);
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!name.trim() || !code.trim()) {
            setError("Country name and code are required.");
            return;
        }

        try {
            const isEditing = editingId !== null;

            const url = isEditing
                ? `http://localhost:8080/countries/${editingId}`
                : "http://localhost:8080/countries";

            const method = isEditing ? "PUT" : "POST";

            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    name: name.trim(),
                    code: code.trim().toUpperCase()
                })
            });

            if (!response.ok) {
                const responseText = await response.text();

                throw new Error(
                    responseText ||
                    `Operation failed. Status: ${response.status}`
                );
            }

            setSuccess(
                isEditing
                    ? "Country updated successfully."
                    : "Country added successfully."
            );

            resetForm();
            await fetchCountries();
        } catch (error) {
            setError(error.message);
        }
    }

    function handleEdit(country) {
        setEditingId(country.id);
        setName(country.name);
        setCode(country.code);
        setError("");
        setSuccess("");
    }

    async function handleDelete(id) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this country?"
        );

        if (!confirmed) {
            return;
        }

        try {
            setError("");
            setSuccess("");

            const response = await fetch(
                `http://localhost:8080/countries/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                const responseText = await response.text();

                throw new Error(
                    responseText ||
                    `Delete failed. Status: ${response.status}`
                );
            }

            setSuccess("Country deleted successfully.");

            if (editingId === id) {
                resetForm();
            }

            await fetchCountries();
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <>
            <Navbar />

            <div className="container mt-4">
                <h1 className="mb-4">Countries</h1>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="alert alert-success">
                        {success}
                    </div>
                )}

                <div className="card mb-4">
                    <div className="card-body">
                        <h5 className="card-title">
                            {editingId !== null
                                ? "Edit country"
                                : "Add country"}
                        </h5>

                        <form onSubmit={handleSubmit}>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">
                                        Country name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={name}
                                        onChange={(event) =>
                                            setName(event.target.value)
                                        }
                                        placeholder="Netherlands"
                                    />
                                </div>

                                <div className="col-md-4">
                                    <label className="form-label">
                                        Country code
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={code}
                                        onChange={(event) =>
                                            setCode(event.target.value)
                                        }
                                        placeholder="NL"
                                        maxLength={3}
                                    />
                                </div>

                                <div className="col-md-2 d-flex align-items-end">
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100"
                                    >
                                        {editingId !== null
                                            ? "Update"
                                            : "Add"}
                                    </button>
                                </div>
                            </div>

                            {editingId !== null && (
                                <button
                                    type="button"
                                    className="btn btn-secondary mt-3"
                                    onClick={resetForm}
                                >
                                    Cancel editing
                                </button>
                            )}
                        </form>
                    </div>
                </div>

                {loading ? (
                    <p>Loading countries...</p>
                ) : countries.length === 0 ? (
                    <p>No countries found.</p>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-bordered table-striped">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Code</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {countries.map((country) => (
                                    <tr key={country.id}>
                                        <td>{country.id}</td>
                                        <td>{country.name}</td>
                                        <td>{country.code}</td>

                                        <td>
                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() =>
                                                    handleEdit(country)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    handleDelete(country.id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
}

export default Countries;