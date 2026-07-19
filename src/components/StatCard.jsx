import { ArrowUpRight } from "lucide-react";

function StatCard({
    title,
    value,
    description,
    icon: Icon
}) {
    return (
        <article
            className="
                glass-card group relative overflow-hidden rounded-3xl p-6
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-2xl
                hover:shadow-blue-900/10
            "
        >
            <div
                className="
                    absolute -right-10 -top-10 h-32 w-32
                    rounded-full bg-blue-100/70 blur-2xl
                    transition-transform duration-500
                    group-hover:scale-125
                "
            />

            <div className="relative flex items-start justify-between">
                <div>
                    <p className="text-sm font-semibold text-slate-500">
                        {title}
                    </p>

                    <p className="mt-3 text-4xl font-black tracking-tight text-blue-950">
                        {value}
                    </p>

                    {description && (
                        <p className="mt-2 text-sm text-slate-500">
                            {description}
                        </p>
                    )}
                </div>

                <div
                    className="
                        rounded-2xl bg-blue-600 p-3 text-white
                        shadow-lg shadow-blue-600/25
                        transition-all duration-300
                        group-hover:rotate-6 group-hover:scale-110
                    "
                >
                    {Icon && <Icon size={24} />}
                </div>
            </div>

            <div className="relative mt-5 flex items-center gap-1 text-sm font-semibold text-blue-600">
                View details
                <ArrowUpRight size={16} />
            </div>
        </article>
    );
}

export default StatCard;