import { ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

function NotFound() {
    return (
        <main
            className="
                flex min-h-screen items-center justify-center
                bg-gradient-to-br from-blue-950
                via-blue-800 to-blue-500 px-4
            "
        >
            <section className="glass-card page-enter w-full max-w-xl rounded-[2rem] p-8 text-center md:p-12">
                <p className="text-8xl font-black tracking-tighter text-blue-600">
                    404
                </p>

                <h1 className="mt-4 text-3xl font-black text-blue-950">
                    Page not found
                </h1>

                <p className="mx-auto mt-3 max-w-md leading-7 text-slate-500">
                    The page you requested does not exist or may have
                    been moved.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="
                            inline-flex items-center gap-2 rounded-xl
                            border border-blue-200 bg-white
                            px-5 py-3 font-bold text-blue-700
                            transition hover:bg-blue-50
                        "
                    >
                        <ArrowLeft size={18} />
                        Go back
                    </button>

                    <Link
                        to="/dashboard"
                        className="
                            inline-flex items-center gap-2 rounded-xl
                            bg-blue-600 px-5 py-3 font-bold
                            text-white shadow-lg shadow-blue-600/25
                            transition hover:bg-blue-700
                        "
                    >
                        <Home size={18} />
                        Dashboard
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default NotFound;