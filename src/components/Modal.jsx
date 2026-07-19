import { X } from "lucide-react";
import { useEffect } from "react";

function Modal({
    open,
    title,
    description,
    children,
    onClose,
    maxWidth = "max-w-xl"
}) {
    useEffect(() => {
        function handleEscape(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        if (open) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    if (!open) {
        return null;
    }

    return (
        <div
            className="
                fixed inset-0 z-50 flex items-center justify-center
                bg-blue-950/45 p-4 backdrop-blur-sm
            "
            onMouseDown={onClose}
        >
            <section
                className={`
                    fade-in glass-card w-full ${maxWidth}
                    max-h-[90vh] overflow-y-auto
                    rounded-3xl
                `}
                onMouseDown={(event) => event.stopPropagation()}
            >
                <header className="flex items-start justify-between border-b border-blue-100 px-6 py-5">
                    <div>
                        <h2 className="text-xl font-black text-blue-950">
                            {title}
                        </h2>

                        {description && (
                            <p className="mt-1 text-sm text-slate-500">
                                {description}
                            </p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="
                            rounded-xl p-2 text-slate-400
                            transition-all duration-200
                            hover:bg-blue-50 hover:text-blue-700
                        "
                        aria-label="Close modal"
                    >
                        <X size={20} />
                    </button>
                </header>

                <div className="p-6">
                    {children}
                </div>
            </section>
        </div>
    );
}

export default Modal;