import { LoaderCircle } from "lucide-react";

function Loading({
    message = "Loading...",
    fullPage = false
}) {
    return (
        <div
            className={`
                flex items-center justify-center
                ${fullPage ? "min-h-[60vh]" : "py-14"}
            `}
        >
            <div className="glass-card flex flex-col items-center gap-4 rounded-3xl px-10 py-8">
                <div className="relative">
                    <div className="h-14 w-14 rounded-full bg-blue-100" />

                    <LoaderCircle
                        size={34}
                        className="absolute inset-0 m-auto animate-spin text-blue-600"
                    />
                </div>

                <p className="text-sm font-semibold text-slate-600">
                    {message}
                </p>
            </div>
        </div>
    );
}

export default Loading;