function CountryTable({
    countries = [],
    onEdit,
    onDelete
}) {
    if (countries.length === 0) {
        return (
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-8 text-center">
                <p className="font-bold text-blue-950">
                    No countries found
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-2xl border border-blue-100">
            <table className="min-w-full bg-white">
                <thead className="bg-blue-50">
                    <tr className="text-left text-sm text-slate-500">
                        <th className="px-5 py-4">ID</th>
                        <th className="px-5 py-4">Name</th>
                        <th className="px-5 py-4">Code</th>
                        <th className="px-5 py-4">Actions</th>
                    </tr>
                </thead>

                <tbody className="divide-y divide-blue-50">
                    {countries.map((country) => (
                        <tr key={country.id}>
                            <td className="px-5 py-4 font-bold text-blue-950">
                                #{country.id}
                            </td>

                            <td className="px-5 py-4 text-slate-600">
                                {country.name}
                            </td>

                            <td className="px-5 py-4 text-slate-600">
                                {country.code}
                            </td>

                            <td className="px-5 py-4">
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => onEdit?.(country)}
                                        className="rounded-xl bg-amber-100 px-3 py-2 text-sm font-bold text-amber-700 transition hover:bg-amber-200"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => onDelete?.(country.id)}
                                        className="rounded-xl bg-red-100 px-3 py-2 text-sm font-bold text-red-700 transition hover:bg-red-200"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default CountryTable;