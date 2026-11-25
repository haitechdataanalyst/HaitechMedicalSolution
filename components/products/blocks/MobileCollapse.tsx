"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileCollapseProps {
    title: string;
    /** One line naming what is inside, shown while it is closed. */
    summary: string;
    children: ReactNode;
}

/**
 * Optional extras (prescription, headlights, engraving) behind one tap on a phone, so the choices that decide the
 * purchase (price, frame, colour, size) are not buried under them. From lg up the content is always open and the
 * header is not rendered. The content stays mounted while closed, so toggles and typed text are kept.
 */
export default function MobileCollapse({ title, summary, children }: MobileCollapseProps) {
    const [open, setOpen] = useState(false);
    const panelId = useId();

    return (
        <div>
            <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls={panelId}
                className="focus-visible:outline-primary-500 flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl bg-neutral-50 px-4 py-3 text-left ring-1 ring-neutral-900/[0.05] transition-colors duration-200 ease-out hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:active:scale-[0.99] lg:hidden"
            >
                <span>
                    <span className="block text-[15px] font-semibold tracking-[-0.01em] text-neutral-900">{title}</span>
                    <span className="mt-0.5 block text-[13px] text-neutral-500">{summary}</span>
                </span>
                <ChevronDown className={cn("h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-200 ease-out", open && "rotate-180")} aria-hidden="true" />
            </button>
            <div id={panelId} className={cn("space-y-6", open ? "mt-5 block" : "max-lg:hidden", "lg:mt-0 lg:block")}>
                {children}
            </div>
        </div>
    );
}
