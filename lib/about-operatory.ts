/**
 * The About page's operatory: one item per brand Haitech supplies, in the order a clinic is furnished. Import-free
 * (testable with node --test). Every fact here is already stated on that brand's own page; keep new ones to that rule.
 */
export interface OperatoryItem {
    id: string;
    /** What it is in the room, as the list names it. */
    part: string;
    brand: string;
    fact: string;
    href: string;
    photo: string;
    alt: string;
}

const CDN = "https://res.cloudinary.com/gwnakzdo/image/upload";

export const OPERATORY: OperatoryItem[] = [
    {
        id: "chair",
        part: "The chair",
        brand: "Almadent",
        fact: "Almadent treatment chairs and units, CE marked, in three series.",
        href: "/product/almadent",
        photo: `${CDN}/v1785308202/haitech/images/products/almadent/chairs/ay-6000-1.jpg`,
        alt: "Almadent AY-6000 dental treatment chair with its delivery unit",
    },
    {
        id: "stool",
        part: "The stool",
        brand: "Salli",
        fact: "Salli saddle stools, engineered in Finland to keep the spine upright through long procedures.",
        href: "/product/salli",
        photo: `${CDN}/v1785308128/haitech/images/products/salli/triple-fit-black.jpg`,
        alt: "Salli Triple Fit saddle stool in black",
    },
    {
        id: "loupes",
        part: "The loupes",
        brand: "Admetec",
        fact: "Admetec loupes and LED headlights, handcrafted in Haifa, Israel, to each clinician's measurements.",
        href: "/product/admetec",
        photo: `${CDN}/v1785308413/haitech/images/products/admetec/loupes-ergo-5-0x/blues-frame/blues-black-ergo-5.jpg`,
        alt: "Admetec Ergo 5.0x loupes on a black Blues frame",
    },
    {
        id: "imaging",
        part: "The scan",
        brand: "Bondent",
        fact: "Bondent CBCT imaging and endodontic systems, from a German-registered dental technology group.",
        href: "/product/bondent",
        photo: `${CDN}/v1785308054/haitech/images/products/bondent/bondent-cbct-1030-pro.png`,
        alt: "Bondent CBCT-1030 Pro imaging system",
    },
    {
        id: "instruments",
        part: "The instruments",
        brand: "Medesy",
        fact: "Medesy instruments, made in Maniago, Italy, a town that has made blades for six centuries.",
        href: "/product/medesy",
        photo: `${CDN}/v1785308213/haitech/images/products/medesy/elevator/700slash8.jpg`,
        alt: "Medesy straight elevator in stainless steel",
    },
    {
        id: "burs",
        part: "The burs",
        brand: "Strauss",
        fact: "Strauss diamond burs and rotary instruments, made under ISO 9001.",
        href: "/product/strauss",
        photo: `${CDN}/v1785308257/haitech/images/products/strauss/a-series/a1c.jpg`,
        alt: "Strauss round diamond bur",
    },
];

/**
 * One enquiry for everything the visitor picked, as a mailto link to the sales team. With nothing picked it is still
 * a plain enquiry, so the link always works.
 */
export function enquiryHref(email: string, picked: readonly string[]): string {
    const items = OPERATORY.filter((item) => picked.includes(item.id));
    const subject = items.length > 0 ? `Enquiry: ${items.map((item) => item.brand).join(", ")}` : "Enquiry from the About page";
    const lines =
        items.length > 0
            ? ["I would like a quote for:", ...items.map((item) => `- ${item.part.replace(/^The /, "")} (${item.brand})`), "", "My clinic is in:"]
            : ["I would like to know more about:", "", "My clinic is in:"];
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
