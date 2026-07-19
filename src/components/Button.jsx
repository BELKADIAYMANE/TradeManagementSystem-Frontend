import { LoaderCircle } from "lucide-react";

const variants = {
    primary:
        "bg-blue-600 text-white shadow-lg shadow-blue-600/25 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-700/30",

    secondary:
        "border border-blue-200 bg-white text-blue-700 hover:border-blue-300 hover:bg-blue-50",

    danger:
        "bg-red-500 text-white shadow-lg shadow-red-500/20 hover:bg-red-600",

    ghost:
        "bg-transparent text-slate-600 hover:bg-blue-50 hover:text-blue-700",

    success:
        "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-600"
};

const sizes = {
    sm: "px-3 py-2 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-5 py-3 text-base"
};

function Button({
    children,
    type = "button",
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    icon: Icon,
    className = "",
    ...props
}) {
    return (
        <button
            type={type}
            disabled={disabled || loading}
            className={`
                inline-flex items-center justify-center gap-2
                rounded-xl font-semibold
                transition-all duration-300
                focus:outline-none focus:ring-4 focus:ring-blue-200
                active:scale-[0.97]
                disabled:cursor-not-allowed disabled:opacity-60
                ${variants[variant]}
                ${sizes[size]}
                ${className}
            `}
            {...props}
        >
            {loading ? (
                <LoaderCircle
                    size={18}
                    className="animate-spin"
                />
            ) : Icon ? (
                <Icon size={18} />
            ) : null}

            {children}
        </button>
    );
}

export default Button;