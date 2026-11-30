// Shared surface + action styles. One card material, one CTA shape, one motion curve.
// Motion is transform/opacity only (ease-out, 200ms) and gated behind motion-safe.

/** Resting card material: white, a 1px low-contrast hairline, no resting shadow (the shadow appears on hover only). */
export const SURFACE_CARD = "rounded-xl bg-white ring-1 ring-neutral-900/[0.09]";

/** A whole-card link: lifts on hover, compresses on press. Pair with CARD_HOVER_SHADOW. */
export const INTERACTIVE_CARD = `group relative isolate flex flex-col ${SURFACE_CARD} transition-transform duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.985] motion-safe:active:duration-100`;

/** Deeper shadow on its own layer, so hover only animates opacity. Render as an aria-hidden first child. */
export const CARD_HOVER_SHADOW =
    "pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 shadow-[0_14px_32px_-14px_rgba(14,42,59,0.22)] transition-opacity duration-200 ease-out group-hover:opacity-100";

const PILL_BASE =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-semibold transition-[transform,background-color] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:active:scale-[0.97] motion-safe:active:duration-100";

/** Primary action on a light surface. primary-800 keeps white text at AA contrast. */
export const PILL_PRIMARY = `${PILL_BASE} bg-primary-800 text-white hover:bg-primary-900 focus-visible:outline-primary-500`;

/** Primary action on a dark or brand-gradient surface. */
export const PILL_ON_DARK = `${PILL_BASE} bg-white text-primary-800 hover:bg-primary-50 focus-visible:outline-white`;

/** Secondary action on a dark or brand-gradient surface. */
export const PILL_GHOST_ON_DARK = `${PILL_BASE} text-white ring-1 ring-inset ring-white/30 hover:bg-white/10 focus-visible:outline-white`;
