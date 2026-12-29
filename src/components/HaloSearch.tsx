"use client";

import React, { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HaloSearchProps {
    /**
     * Controlled input value.
     */
    value?: string;
    /**
     * Default value for uncontrolled usage.
     */
    defaultValue?: string;
    /**
     * Change handler called with the new string value.
     */
    onChange?: (value: string) => void;
    /**
     * Optional form submit handler.
     */
    onSubmit?: (value: string) => void;
    /**
     * Placeholder text for the search input.
     * @default "Search..."
     */
    placeholder?: string;
    /**
     * Whether to show the right-side accent filter/action icon button.
     * @default false
     */
    showFilterIcon?: boolean;
    /**
     * Click handler for the optional right-side filter icon.
     */
    onFilterClick?: () => void;
    /**
     * Additional CSS classes for the outer wrapper.
     */
    className?: string;
    /**
     * Additional CSS classes for the input element.
     */
    inputClassName?: string;
}

export function HaloSearch({
    value,
    defaultValue = "",
    onChange,
    onSubmit,
    placeholder = "Search...",
    showFilterIcon = false,
    onFilterClick,
    className,
    inputClassName,
}: HaloSearchProps) {
    const [internalValue, setInternalValue] = useState(defaultValue);
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const next = e.target.value;
        if (!isControlled) {
            setInternalValue(next);
        }
        onChange?.(next);
    };

    const handleClear = () => {
        if (!isControlled) {
            setInternalValue("");
        }
        onChange?.("");
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit?.(currentValue);
    };

    return (
        <form
            onSubmit={handleFormSubmit}
            className={cn(
                "group relative flex w-full items-center justify-center",
                className
            )}
        >
            {/* Outer soft halo glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1 z-0 overflow-hidden rounded-xl opacity-50 blur-md transition-opacity duration-500 group-hover:opacity-85 group-focus-within:opacity-100"
            >
                <div
                    className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rotate-[60deg] transition-transform duration-[2000ms] ease-out group-hover:rotate-[-120deg] group-focus-within:rotate-[420deg] group-focus-within:duration-[4000ms]"
                    style={{
                        backgroundImage:
                            "conic-gradient(#030712, #6366f1 5%, #030712 38%, #030712 50%, #38bdf8 60%, #030712 87%)",
                    }}
                />
            </div>

            {/* Dark outer border ring */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[2px] z-0 overflow-hidden rounded-xl"
            >
                <div
                    className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rotate-[82deg] transition-transform duration-[2000ms] ease-out group-hover:rotate-[-98deg] group-focus-within:rotate-[442deg] group-focus-within:duration-[4000ms]"
                    style={{
                        backgroundImage:
                            "conic-gradient(rgba(0,0,0,0), #312e81, rgba(0,0,0,0) 10%, rgba(0,0,0,0) 50%, #0284c7, rgba(0,0,0,0) 60%)",
                    }}
                />
            </div>

            {/* Crisp starlight highlight ring */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[1px] z-0 overflow-hidden rounded-[11px] blur-[0.5px]"
            >
                <div
                    className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rotate-[83deg] brightness-125 transition-transform duration-[2000ms] ease-out group-hover:rotate-[-97deg] group-focus-within:rotate-[443deg] group-focus-within:duration-[4000ms]"
                    style={{
                        backgroundImage:
                            "conic-gradient(rgba(0,0,0,0) 0%, #a5b4fc, rgba(0,0,0,0) 8%, rgba(0,0,0,0) 50%, #7dd3fc, rgba(0,0,0,0) 58%)",
                    }}
                />
            </div>

            {/* Inner dark border */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[10px]"
            >
                <div
                    className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rotate-[70deg] brightness-110 transition-transform duration-[2000ms] ease-out group-hover:rotate-[-110deg] group-focus-within:rotate-[430deg] group-focus-within:duration-[4000ms]"
                    style={{
                        backgroundImage:
                            "conic-gradient(#030712, #4f46e5 5%, #030712 14%, #030712 50%, #38bdf8 60%, #030712 64%)",
                    }}
                />
            </div>

            {/* Input container */}
            <div className="relative z-10 flex w-full items-center rounded-[10px] bg-[#060b18] px-3">
                <Search className="h-4 w-4 shrink-0 text-sky-400/80 transition-colors group-focus-within:text-sky-300" />
                <input
                    type="text"
                    value={currentValue}
                    onChange={handleInputChange}
                    placeholder={placeholder}
                    aria-label={placeholder}
                    className={cn(
                        "h-11 w-full bg-transparent px-3 text-sm text-slate-100 placeholder-slate-400 focus:outline-none",
                        inputClassName
                    )}
                />
                {currentValue && (
                    <button
                        type="button"
                        onClick={handleClear}
                        aria-label="Clear search"
                        className="mr-1 rounded-md p-1 text-slate-400 transition-colors hover:bg-indigo-500/20 hover:text-slate-100"
                    >
                        <X className="h-3.5 w-3.5" />
                    </button>
                )}
                {showFilterIcon && (
                    <button
                        type="button"
                        onClick={onFilterClick}
                        aria-label="Filter options"
                        className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-indigo-500/30 bg-[#0B1120] text-sky-300 transition-colors hover:border-sky-400/50 hover:text-sky-200"
                    >
                        <SlidersHorizontal className="h-4 w-4" />
                    </button>
                )}
            </div>
        </form>
    );
}

export default HaloSearch;
