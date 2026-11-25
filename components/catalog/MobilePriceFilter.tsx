"use client";

import { useId, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Modal } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

interface MobilePriceFilterProps {
    /** Lowest and highest price on the page: the ends of the slider. */
    min: number;
    max: number;
    /** The filter in force right now (the category page's own `maxPrice`); null means no price limit. */
    applied: number | null;
    /** How many products would be listed with this limit, for the Apply button. */
    countFor: (limit: number | null) => number;
    /** Commits the limit to the category page's state, the same state the desktop sidebar drives. */
    onApply: (limit: number | null) => void;
    contentLabel: string;
}

/**
 * The price filter for phones and tablets (below lg, where the sidebar is not shown): a button that opens a bottom
 * sheet with the same slider. The slider edits a draft; Apply commits it to the page's state, Reset clears it.
 * It owns no filter state of its own beyond that draft, so it can never disagree with the desktop sidebar.
 */
export default function MobilePriceFilter({ min, max, applied, countFor, onApply, contentLabel }: MobilePriceFilterProps) {
    const [open, setOpen] = useState(false);
    const [draft, setDraft] = useState<number | null>(applied);
    const sliderId = useId();

    const openSheet = () => {
        setDraft(applied);
        setOpen(true);
    };
    const closeSheet = () => setOpen(false);
    const apply = () => {
        onApply(draft);
        closeSheet();
    };

    const draftValue = draft ?? max;
    const step = Math.max(1, Math.round((max - min) / 20));
    const activeCount = applied === null ? 0 : 1;

    return (
        <div className="lg:hidden">
            <button
                type="button"
                onClick={openSheet}
                aria-haspopup="dialog"
                className="focus-visible:outline-primary-500 flex h-12 min-w-11 items-center gap-2 rounded-full bg-white px-4 text-[15px] font-medium text-neutral-800 ring-1 ring-neutral-900/[0.08] transition-[background-color,transform] duration-200 ease-out hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:active:scale-[0.97]"
            >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                Filter
                {activeCount > 0 && (
                    <span className="bg-primary-800 flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold text-white" aria-label={`${activeCount} filter applied`}>
                        {activeCount}
                    </span>
                )}
            </button>

            <Modal isOpen={open} onClose={closeSheet} title="Filter by price" size="sm">
                <div className="space-y-6">
                    <div>
                        <div className="flex items-baseline justify-between gap-4">
                            <label htmlFor={sliderId} className="text-[15px] font-semibold text-neutral-900">
                                Price
                            </label>
                            <span className="text-primary-700 text-[15px] font-semibold tabular-nums">Up to {formatPrice(draftValue, "INR")}</span>
                        </div>
                        {/* 44px tall so the thumb is easy to hit; the same step and range as the desktop slider. */}
                        <input
                            id={sliderId}
                            type="range"
                            min={min}
                            max={max}
                            step={step}
                            value={draftValue}
                            onChange={(e) => {
                                const value = Number(e.target.value);
                                setDraft(value === max ? null : value);
                            }}
                            className="accent-primary-600 mt-3 h-11 w-full"
                        />
                        <div className="flex items-center justify-between text-[13px] text-neutral-500 tabular-nums">
                            <span>{formatPrice(min, "INR")}</span>
                            <span>{formatPrice(max, "INR")}</span>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button type="button" onClick={() => setDraft(null)} disabled={draft === null} className="btn btn-secondary btn-lg flex-1 disabled:opacity-40">
                            Reset
                        </button>
                        <button type="button" onClick={apply} className="btn btn-primary btn-lg flex-[2]">
                            Show {countFor(draft)} {contentLabel}
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
