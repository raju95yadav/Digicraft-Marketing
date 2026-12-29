"use client";

import React, {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalContextType {
    open: boolean;
    setOpen: (open: boolean) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
    const [open, setOpen] = useState(false);

    return (
        <ModalContext.Provider value={{ open, setOpen }}>
            {children}
        </ModalContext.Provider>
    );
}

export function useModal(): ModalContextType {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error("useModal must be used within a ModalProvider");
    }
    return context;
}

export function Modal({ children }: { children: ReactNode }) {
    return <ModalProvider>{children}</ModalProvider>;
}

export function ModalTrigger({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    const { setOpen } = useModal();
    return (
        <button
            type="button"
            className={cn(
                "relative overflow-hidden rounded-full px-4 py-2 text-center text-white cursor-pointer",
                className
            )}
            onClick={() => setOpen(true)}
        >
            {children}
        </button>
    );
}

export function ModalBody({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    const { open, setOpen } = useModal();
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [open]);

    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
            if (
                modalRef.current &&
                !modalRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.addEventListener("mousedown", handleOutsideClick);
        document.addEventListener("touchstart", handleOutsideClick);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.removeEventListener("mousedown", handleOutsideClick);
            document.removeEventListener("touchstart", handleOutsideClick);
        };
    }, [open, setOpen]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: 1,
                        backdropFilter: "blur(10px)",
                    }}
                    exit={{
                        opacity: 0,
                        backdropFilter: "blur(0px)",
                    }}
                    className="fixed inset-0 z-50 flex h-full w-full items-center justify-center [perspective:800px] [transform-style:preserve-3d]"
                >
                    {/* Backdrop overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 h-full w-full bg-[#030712]/70"
                    />

                    {/* Modal dialog */}
                    <motion.div
                        ref={modalRef}
                        role="dialog"
                        aria-modal="true"
                        className={cn(
                            "relative z-50 flex max-h-[90%] min-h-[50%] w-full max-w-[92%] md:max-w-[44%] flex-col justify-between overflow-hidden rounded-2xl border border-indigo-500/25 bg-[#0B1120]/95 shadow-2xl shadow-indigo-950/60 backdrop-blur-xl",
                            className
                        )}
                        initial={{
                            opacity: 0,
                            scale: 0.5,
                            rotateX: 40,
                            y: 40,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            rotateX: 0,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.8,
                            rotateX: 10,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 15,
                        }}
                    >
                        <CloseButton />
                        {children}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export function ModalContent({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                "flex flex-1 flex-col p-6 md:p-10 text-slate-100",
                className
            )}
        >
            {children}
        </div>
    );
}

export function ModalFooter({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                "flex justify-end gap-3 border-t border-indigo-500/15 bg-[#060b18]/90 p-4",
                className
            )}
        >
            {children}
        </div>
    );
}

function CloseButton() {
    const { setOpen } = useModal();
    return (
        <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close modal"
            className="group absolute right-4 top-4 z-10 cursor-pointer rounded-full p-1.5 text-slate-400 transition-colors hover:bg-indigo-500/20 hover:text-sky-300"
        >
            <X className="h-4 w-4 transition-transform duration-200 group-hover:rotate-90 group-hover:scale-110" />
        </button>
    );
}
