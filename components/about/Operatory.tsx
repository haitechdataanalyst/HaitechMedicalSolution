"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { linkAdmetec } from "@/components/brand/AdmetecText";
import { OPERATORY } from "@/lib/about-operatory";
import { cn } from "@/lib/utils";
import { Reveal } from "./motion";

// Light fields only: the product photographs sit on white, and multiply drops that white into the disc.
const DISC = ["bg-primary-100", "bg-navy-100", "bg-primary-50", "bg-neutral-100", "bg-navy-50", "bg-primary-200"];

interface OperatoryProps {
    picked: string[];
    onToggle: (id: string) => void;
    enquiryHref: string;
}

/**
 * The six brands Haitech supplies, as the six things in one operatory. Choosing a name shows that object on its disc;
 * the toggle adds it to the visitor's enquiry, which the page's closing band sends as one email.
 */
export default function Operatory({ picked, onToggle, enquiryHref }: OperatoryProps) {
    const [active, setActive] = useState(0);
    const item = OPERATORY[active];
    const isPicked = picked.includes(item.id);

    return (
        <section id="operatory" aria-labelledby="operatory-heading" className="scroll-mt-24 bg-white">
            <div className="container grid min-h-[100svh] grid-cols-1 items-center gap-10 py-16 lg:grid-cols-12 lg:gap-6 lg:py-24">
                {/* The disc and the object come first on a phone, to the right on a wide screen */}
                <Reveal variant="scale" className="relative mx-auto aspect-square w-[86vw] max-w-[34rem] lg:order-2 lg:col-span-7 lg:col-start-6 lg:w-full lg:max-w-[min(64vh,40rem)]">
                    <div className={cn("absolute inset-0 rounded-full transition-colors duration-300 ease-out", DISC[active])} />
                    {OPERATORY.map((entry, i) => (
                        <Image
                            key={entry.id}
                            src={entry.photo}
                            alt={i === active ? entry.alt : ""}
                            aria-hidden={i === active ? undefined : true}
                            fill
                            sizes="(min-width: 1024px) 40vw, 86vw"
                            className={cn("!top-[-8%] !h-[86%] object-contain p-[8%] mix-blend-multiply transition-opacity duration-300 ease-out", i === active ? "opacity-100" : "opacity-0")}
                        />
                    ))}
                </Reveal>

                <div className="lg:order-1 lg:col-span-5 lg:self-end">
                    <h2 id="operatory-heading" className="text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.02em] text-neutral-500 lg:text-[clamp(36px,3vw,44px)]">
                        One operatory
                    </h2>
                    <ul className="mt-1 flex flex-wrap gap-x-5 lg:block">
                        {OPERATORY.map((entry, i) => (
                            <li key={entry.id}>
                                <button
                                    type="button"
                                    onClick={() => setActive(i)}
                                    aria-pressed={i === active}
                                    className={cn(
                                        "focus-visible:outline-primary-500 inline-flex min-h-11 items-center gap-3 text-left text-[1.625rem] leading-[1.15] font-semibold tracking-[-0.02em] whitespace-nowrap transition-[color,transform] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:active:scale-[0.98] lg:text-[clamp(36px,3vw,44px)]",
                                        i === active ? "text-neutral-900" : "text-neutral-500 hover:text-neutral-700"
                                    )}
                                >
                                    {entry.part}
                                    {picked.includes(entry.id) && (
                                        <span className="bg-primary-600 size-3 shrink-0 rounded-full">
                                            <span className="sr-only">(on your list)</span>
                                        </span>
                                    )}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div aria-live="polite" className="mt-8 max-w-md">
                        <p className="text-[17px] leading-relaxed text-neutral-900">{linkAdmetec(item.fact)}</p>
                        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <button
                                type="button"
                                onClick={() => onToggle(item.id)}
                                aria-pressed={isPicked}
                                className={cn(
                                    "focus-visible:outline-primary-500 inline-flex min-h-12 items-center rounded-full px-6 text-[17px] font-semibold transition-[background-color,color,transform] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:active:scale-[0.97]",
                                    isPicked ? "bg-primary-100 text-primary-900 hover:bg-primary-200" : "bg-primary-800 hover:bg-primary-900 text-white"
                                )}
                            >
                                {isPicked ? "On your list" : "Add to my enquiry"}
                            </button>
                            <Link href={item.href} className="text-primary-800 min-h-11 content-center text-[17px] font-medium underline-offset-4 hover:underline">
                                See the {item.brand} range
                            </Link>
                        </div>
                        {picked.length > 0 && (
                            <a href={enquiryHref} className="text-primary-800 mt-4 inline-flex min-h-11 items-center text-[17px] font-medium underline underline-offset-4">
                                Send one enquiry for {picked.length} {picked.length === 1 ? "item" : "items"}
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
