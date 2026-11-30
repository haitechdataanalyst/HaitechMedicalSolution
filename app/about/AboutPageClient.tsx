"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import siteConfig from "@/data/site-config.json";
import { TeamMemberDialog } from "@/components/about/TeamMemberDialog";
import type { TeamMemberData } from "@/components/about/TeamMember";
import { MaskReveal, Reveal, useReducedMotion } from "@/components/about/motion";
import Operatory from "@/components/about/Operatory";
import { linkAdmetec } from "@/components/brand/AdmetecText";
import { enquiryHref } from "@/lib/about-operatory";
import { cn } from "@/lib/utils";

// The page is a row of flat colour chapters: navy name, white board, white operatory, teal figure, white years,
// pale people, and a dark-teal band that is one link. Each chapter holds one thing.

const CDN = "https://res.cloudinary.com/gwnakzdo";

const ADMETEC_CLIP = {
    poster: `${CDN}/image/upload/v1793162560/haitech/videos/home-hero/hero-1-poster.jpg`,
    src: `${CDN}/video/upload/v1793162559/haitech/videos/home-hero/hero-1-540.mp4`,
};

const STORY =
    "Haitech Medical Solutions Pvt. Ltd. imports and markets dental equipment across India. We started in Mumbai in 2011 with precision instruments, became Admetec's authorised distributor in 2015, and now carry six makers: chairs, saddle stools, loupes and lights, imaging, instruments and burs. A clinic can furnish its whole operatory through one team and one enquiry, directly or through more than 27 dealer partners. The aim is the one we started with: to give dentists, hygienists, surgeons and veterinarians the tools to deliver exceptional care.";

function Hero() {
    return (
        <section aria-labelledby="about-title" className="bg-navy-900 relative flex min-h-[88svh] flex-col text-white">
            <h1 id="about-title" className="mt-[14svh] px-4 text-[21vw] leading-[0.84] font-bold tracking-[-0.045em] md:px-10 lg:text-[clamp(110px,15vw,230px)]">
                <MaskReveal>Haitech</MaskReveal>
                <MaskReveal delay={110}>
                    <span className="text-primary-400">Medical</span>
                </MaskReveal>
            </h1>
            <Reveal delay={500} className="mt-auto pt-12 pr-20 pb-6 pl-4 md:ml-auto md:max-w-[calc(40ch+9rem)] md:pr-36 md:pb-10 md:pl-10 md:text-right">
                <p className="text-navy-100 text-[17px] leading-relaxed md:text-[20px]">
                    A Mumbai importer since 2011. We furnish the dental operatory with six of the world&apos;s makers, and answer for all of them.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 md:justify-end">
                    <a
                        href="#operatory"
                        className="text-navy-900 hover:bg-primary-100 inline-flex min-h-12 items-center rounded-full bg-white px-6 text-[17px] font-semibold transition-[background-color,transform] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:active:scale-[0.97]"
                    >
                        Equip a clinic
                    </a>
                    <a href="#team" className="inline-flex min-h-11 items-center text-[17px] font-medium underline underline-offset-4 hover:no-underline">
                        Meet the team
                    </a>
                </div>
            </Reveal>
        </section>
    );
}

/** The Admetec film as a muted loop; it holds on its poster for visitors who asked for less motion. */
function LoopingClip({ className }: { className?: string }) {
    const ref = useRef<HTMLVideoElement>(null);
    const reduced = useReducedMotion();
    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        if (reduced) video.pause();
        else video.play().catch(() => undefined); // a blocked autoplay leaves the poster, which is fine
    }, [reduced]);
    return <video ref={ref} className={className} poster={ADMETEC_CLIP.poster} src={ADMETEC_CLIP.src} muted loop playsInline preload="metadata" aria-label="Admetec loupes, close up" />;
}

function Board() {
    return (
        <section aria-labelledby="board-heading" className="bg-white p-1.5 md:p-2">
            <div className="grid grid-cols-2 gap-1.5 md:grid-cols-12 md:grid-rows-[38svh_38svh] md:gap-2">
                <Reveal className="bg-primary-800 col-span-2 flex h-[46svh] items-end p-5 md:col-span-8 md:row-span-2 md:h-auto">
                    <h2 id="board-heading" className="text-[11vw] leading-[0.88] font-bold tracking-[-0.04em] text-white uppercase md:text-[clamp(56px,7.4vw,120px)]">
                        Six makers.
                        <br />
                        One partner.
                    </h2>
                </Reveal>
                <Reveal delay={80} className="bg-primary-100 text-navy-900 flex aspect-square items-end overflow-hidden p-5 md:col-span-4 md:aspect-auto">
                    <p className="text-[17vw] leading-[0.82] font-bold tracking-[-0.045em] tabular-nums md:text-[clamp(56px,7.4vw,120px)]">
                        2011
                        <span className="sr-only">, the year Haitech was founded</span>
                    </p>
                </Reveal>
                <Reveal delay={160} className="bg-navy-900 relative aspect-square overflow-hidden md:col-span-4 md:aspect-auto">
                    <LoopingClip className="absolute inset-0 size-full object-cover" />
                </Reveal>
                <div className="col-span-2 grid bg-white px-3 py-10 md:col-span-12 md:grid-cols-12 md:px-8 md:py-16">
                    <Reveal className="md:col-span-6 md:col-start-7">
                        <p className="text-[17px] leading-[1.5] text-neutral-900 md:text-[22px] md:leading-[1.4]">{linkAdmetec(STORY)}</p>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

function Dealers() {
    return (
        <section aria-labelledby="dealers-heading" className="bg-primary-500 text-navy-900">
            <div className="container flex min-h-[80svh] flex-col py-14 md:min-h-[92svh] md:py-20">
                <Reveal>
                    <h2 id="dealers-heading" className="text-[28px] leading-[1.1] font-semibold tracking-[-0.02em] md:text-[clamp(36px,3vw,44px)]">
                        Dealers across India
                    </h2>
                </Reveal>
                <div className="mt-auto pt-[18vh]">
                    <Reveal delay={90}>
                        <p className="text-[46vw] leading-[0.8] font-bold tracking-[-0.05em] tabular-nums md:text-[clamp(180px,22vw,380px)]">
                            27<sup className="ml-[0.04em] align-top text-[0.33em] leading-none">+</sup>
                        </p>
                    </Reveal>
                    <Reveal delay={180}>
                        <p className="mt-6 max-w-[32ch] text-[16px] leading-relaxed md:text-[17px]">
                            Dealer partners who sell and service our six brands, from Mumbai to Delhi, Bangalore, Chennai and Pune. Counted in 2026.
                        </p>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

interface Moment {
    year: string;
    title: string;
    body: string;
    /** Where the tile sits in the staggered grid; some cells stay empty on purpose. */
    place: string;
    /** The picture's frame: its proportion and the flat ground behind it. */
    frame: string;
    media: ReactNode;
}

const MOMENTS: Moment[] = [
    {
        year: "2011",
        title: "Founded in Mumbai",
        body: "Incorporated to import precision dental instruments, in the port city where every shipment still lands.",
        place: "col-span-2 lg:col-start-1 lg:row-start-1",
        frame: "aspect-[3/2] bg-navy-900",
        media: (
            <Image
                src="/images/site/about/bombay-harbour-sache.webp"
                alt="Bombay Harbour in the 1870s, sailing ships at anchor beyond the stone quay"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
            />
        ),
    },
    {
        year: "2015",
        title: "Admetec partnership",
        body: "Became the authorised distributor of Admetec loupes and headlights across India.",
        place: "col-start-2 lg:col-start-4 lg:row-start-1",
        frame: "aspect-[4/5] bg-navy-50",
        media: (
            <Image
                src={`${CDN}/image/upload/v1785308171/haitech/images/products/admetec/galilean/galilean-2-7x-blues-bronze.jpg`}
                alt="Admetec Galilean 2.7x loupes on a bronze Blues frame"
                fill
                sizes="(min-width: 1024px) 23vw, 50vw"
                className="object-contain p-[12%] mix-blend-multiply"
            />
        ),
    },
    {
        year: "2018",
        title: "A national network",
        body: "Grew to 15 dealer partners across the major metros: Delhi, Bangalore, Chennai and Pune.",
        place: "col-start-1",
        frame: "aspect-[4/5] bg-navy-900",
        media: (
            <p aria-hidden="true" className="text-primary-400 absolute inset-0 flex items-end p-5 text-[24vw] leading-[0.8] font-bold tracking-[-0.05em] lg:text-[clamp(56px,7.4vw,120px)]">
                15+
            </p>
        ),
    },
    {
        year: "2026",
        title: "Six brands, 27+ dealers",
        body: "Six makers from Israel, Italy, Finland and beyond, supplied to clinics across India by one team.",
        place: "col-start-2 lg:col-start-3",
        frame: "aspect-[4/5] bg-primary-50",
        media: (
            <Image
                src={`${CDN}/image/upload/v1785308052/haitech/images/products/almadent/almadent-primary.jpg`}
                alt="Almadent dental treatment chair"
                fill
                sizes="(min-width: 1024px) 23vw, 50vw"
                className="object-contain p-[12%] mix-blend-multiply"
            />
        ),
    },
];

function Years() {
    return (
        <section aria-labelledby="years-heading" className="bg-white">
            <div className="grid grid-cols-2 gap-x-2.5 gap-y-10 px-[5vw] py-20 lg:grid-cols-4 lg:gap-x-4 lg:gap-y-16 lg:py-32">
                <Reveal className="col-span-2 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:self-end">
                    <h2 id="years-heading" className="text-navy-900 text-[10vw] leading-[0.95] font-bold tracking-[-0.035em] lg:text-[clamp(40px,4.5vw,68px)]">
                        Fifteen
                        <br />
                        years
                    </h2>
                </Reveal>
                {MOMENTS.map((moment, i) => (
                    <Reveal as="figure" key={moment.year} delay={(i % 2) * 90} className={moment.place}>
                        <div className={cn("relative overflow-hidden", moment.frame)}>{moment.media}</div>
                        <figcaption className="mt-3">
                            <span className="flex items-baseline justify-between gap-3 text-[17px] font-semibold text-neutral-900">
                                <span>{moment.title}</span>
                                <span className="tabular-nums">{moment.year}</span>
                            </span>
                            <span className="mt-1 block text-[17px] leading-relaxed text-neutral-700">{linkAdmetec(moment.body)}</span>
                        </figcaption>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

// Four palette tints, in a fixed order, so mixed headshots read as one set.
const TINTS = ["bg-primary-200", "bg-navy-200", "bg-primary-100", "bg-navy-100"];

function Team({ members, onSelect }: { members: TeamMemberData[]; onSelect: (member: TeamMemberData) => void }) {
    return (
        <section id="team" aria-labelledby="team-heading" className="bg-navy-50 scroll-mt-24">
            <div className="container py-20 md:py-28">
                <Reveal>
                    <h2 id="team-heading" className="text-navy-900 text-[28px] leading-tight font-semibold tracking-[-0.02em] md:text-[clamp(36px,3vw,44px)]">
                        The {members.length} of us
                    </h2>
                </Reveal>
                <ul className="mt-10 grid grid-cols-3 gap-x-2 gap-y-6 sm:grid-cols-4 md:gap-x-3 md:gap-y-9 lg:grid-cols-6">
                    {members.map((member, i) => (
                        <Reveal as="li" key={member.id} delay={(i % 6) * 60}>
                            <button
                                type="button"
                                onClick={() => onSelect(member)}
                                className="group focus-visible:outline-primary-500 block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4"
                            >
                                <span className={cn("relative block aspect-[4/5] overflow-hidden", TINTS[i % TINTS.length])}>
                                    {member.image && (
                                        <Image
                                            src={member.image}
                                            alt=""
                                            fill
                                            sizes="(min-width: 1024px) 16vw, (min-width: 640px) 25vw, 33vw"
                                            className="object-cover mix-blend-multiply contrast-[1.15] grayscale transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                                        />
                                    )}
                                </span>
                                <span className="mt-2.5 block text-[15px] leading-snug font-semibold text-neutral-900 group-hover:underline">{member.name}</span>
                                <span className="mt-0.5 hidden text-[13px] leading-snug text-neutral-700 sm:block">{member.designation}</span>
                            </button>
                        </Reveal>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function EnquireBand({ href, count }: { href: string; count: number }) {
    const next =
        count > 0
            ? `Send one enquiry for the ${count} ${count === 1 ? "item" : "items"} on your list. The sales team usually replies within 24 hours.`
            : "Tell us what your clinic needs. The sales team usually replies within 24 hours.";
    return (
        <a
            href={href}
            className="group bg-primary-800 hover:text-primary-800 focus-visible:text-primary-800 relative flex min-h-[46svh] flex-col justify-between overflow-hidden px-4 pt-5 pb-6 text-white outline-none hover:bg-white focus-visible:bg-white md:min-h-[60svh] md:px-10 md:pt-8"
        >
            <span className="flex items-start justify-between gap-6">
                <span className="max-w-[36ch] text-[17px] leading-snug md:text-[20px]">{next}</span>
                <svg
                    aria-hidden="true"
                    viewBox="0 0 48 48"
                    className="size-8 shrink-0 transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 md:size-12"
                >
                    <path d="M12 36 36 12M16 12h20v20" fill="none" stroke="currentColor" strokeWidth="3.5" />
                </svg>
            </span>
            <span className="block text-[22vw] leading-[0.8] font-bold tracking-[-0.05em] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-active:scale-[0.99]">
                Enquire
            </span>
        </a>
    );
}

export default function AboutPageClient({ teamMembers }: { teamMembers: TeamMemberData[] }) {
    const [activeMember, setActiveMember] = useState<TeamMemberData | null>(null);
    const [picked, setPicked] = useState<string[]>([]);
    const closeDialog = useCallback(() => setActiveMember(null), []);
    const toggle = useCallback((id: string) => setPicked((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])), []);
    const href = enquiryHref(siteConfig.company.email, picked);

    return (
        <>
            <Hero />
            <Board />
            <Operatory picked={picked} onToggle={toggle} enquiryHref={href} />
            <Dealers />
            <Years />
            <Team members={teamMembers} onSelect={setActiveMember} />
            <EnquireBand href={href} count={picked.length} />
            <TeamMemberDialog member={activeMember} onClose={closeDialog} />
        </>
    );
}
