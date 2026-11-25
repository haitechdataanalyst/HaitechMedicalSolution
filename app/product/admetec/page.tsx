import type { Metadata } from "next";
import { getDynamicMetadata } from "@/lib/metadata";
import { AdmetecFlamingo } from "@/components/admetec/AdmetecFlamingo";
import { AdmetecLights } from "@/components/admetec/AdmetecLights";
import { ErgoMagnificationSelector } from "@/components/admetec/ErgoMagnificationSelector";
import { BrandAbout } from "@/components/brand/BrandAbout";
import { linkAdmetec } from "@/components/brand/AdmetecText";
import { AdmetecLoupes, type LoupeSeries } from "@/components/admetec/AdmetecLoupes";
import AdmetecBrandBadge from "@/components/brand/AdmetecBrandBadge";
import { BrandCTA, BrandHero, BrandSection, BrandStatement } from "@/components/brand/BrandSections";
import { AdmetecVideo } from "@/components/admetec/AdmetecVideo";
import { ADMETEC_VIDEOS } from "@/lib/admetec-videos";
import SectionHeader from "@/components/misc/SectionHeader";
import { getHeadlightsData, getProductBySlug, getProductPath } from "@/lib/catalog";
import { headlightFigures } from "@/lib/headlight-specs";
import { FAQ } from "@/components/misc";
import JsonLd from "@/components/ui/JsonLd";
import { ADMETEC_FAQ } from "@/lib/admetec-faq";
import { faqSchema } from "@/lib/structured-data";

export const metadata: Metadata = getDynamicMetadata(
    "Admetec: Israeli Loupes & Headlights in India",
    "Admetec, the Israeli maker of dental loupes and LED headlights. Haitech Medical is its authorised dealer in India: Galilean, prismatic and Ergo loupes.",
    { path: "/product/admetec" }
);

export default async function AboutAdmetecPage() {
    const headlights = await getHeadlightsData();
    const lightModels = headlightFigures(headlights.categories).models;
    const flamingo = await getProductBySlug("flamingo");
    const flamingoHref = flamingo ? await getProductPath(flamingo) : null;
    const loupeSeries: LoupeSeries[] = [
        {
            name: "Galilean",
            mags: "2.5x · 2.7x · 3.2x",
            description: "Lightweight, with a wide field and excellent depth of field. For general dentistry and routine procedures.",
            image: "https://res.cloudinary.com/gwnakzdo/image/upload/v1785308169/haitech/images/products/admetec/galilean/galilean-2-5x-blues-pink.jpg",
            href: "/product-category/admetec/galilean-loupes",
        },
        {
            name: "Prismatic",
            mags: "3.8x · 4.8x · 5.8x · 7.2x",
            description: "High magnification and a sharp, true-colour image from edge to edge.",
            image: "https://res.cloudinary.com/gwnakzdo/image/upload/v1785308182/haitech/images/products/admetec/prismatic/prismatic-1.jpg",
            href: "/product-category/admetec/prismatic-loupes",
        },
        {
            name: "Ergo",
            mags: "3.0x to 10x",
            description: "Higher magnification with an ergonomic declination angle that promotes natural posture.",
            image: "https://res.cloudinary.com/gwnakzdo/image/upload/v1785308147/haitech/images/products/admetec/ergo/ergo-5-0x-blues-rose-gold.jpg",
            href: "/product-category/admetec/ergo-loupes",
        },
    ];

    return (
        <>
            <BrandHero
                underName={<AdmetecBrandBadge size="brand" />}
                name="Admetec"
                tagline="Israeli precision, made for dentistry"
                description="World-leading manufacturer of dental loupes, surgical magnification systems, and LED headlights — empowering professionals with unmatched clarity and precision."
                primary={{ href: "/product-category/admetec", label: "Explore Loupes" }}
                secondary={{ href: "/our-headlights", label: "Explore Lights" }}
            />

            <BrandStatement
                quote="Precision magnification engineered for the clinicians who demand the best — because every detail matters in dentistry."
                stats={[
                    { v: "2.5x–10x", l: "Magnification Range" },
                    { v: "ISO", l: "Certified Quality" },
                    { v: "500+", l: "Clinicians Served" },
                    { v: String(lightModels), l: "LED Headlight Models" },
                ]}
            />

            <AdmetecLoupes series={loupeSeries}>
                {/* Ergo V / Ergo V Pro, with the magnification chooser, continue the same section */}
                <ErgoMagnificationSelector embedded />
            </AdmetecLoupes>

            {/* Admetec's films sit right after the loupes they explain, before the lights; the India facts close the set */}
            <BrandSection tone="gray" id="watch">
                <SectionHeader title="Watch before you choose" subtitle="Five short films from Admetec on its loupes, posture and getting fitted." />
                {/* Phone: the five films are a snapping row you swipe (the next one peeks in); from sm up they stack as before. */}
                <div className="space-y-6 max-sm:relative max-sm:-mx-[var(--container-padding)] max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-pl-[var(--container-padding)] max-sm:[scrollbar-width:none] max-sm:items-start max-sm:gap-4 max-sm:space-y-0 max-sm:overflow-x-auto max-sm:px-[var(--container-padding)] max-sm:pb-3 md:space-y-8 max-sm:[&::-webkit-scrollbar]:hidden">
                    {ADMETEC_VIDEOS.map((video, index) => (
                        <AdmetecVideo
                            key={video.id}
                            video={video}
                            showIndiaFacts={index === ADMETEC_VIDEOS.length - 1}
                            className="max-sm:w-[86vw] max-sm:max-w-[360px] max-sm:shrink-0 max-sm:snap-start"
                        />
                    ))}
                </div>
            </BrandSection>

            {/* Lights get a full-width band of their own: both series, headline figures and a way into /our-headlights */}
            <AdmetecLights {...headlights} />

            {/* Flamingo, the loupe camera + light, gets its own section right after the lights */}
            {flamingo && flamingoHref && <AdmetecFlamingo product={flamingo} href={flamingoHref} />}

            <BrandAbout
                brand="Admetec"
                title="About Admetec"
                highlights={[
                    { title: "Since 2006", text: "Founded in Haifa, Israel, where every product is made." },
                    { title: "45+ countries", text: "Used by dental and medical professionals worldwide." },
                ]}
            >
                <p>
                    {linkAdmetec(
                        "Admetec is an Israeli company that designs and manufactures custom ergonomic loupes, LED headlights and the Flamingo procedure camera. Every pair of loupes is handcrafted to the clinician's own measurements, and Admetec develops its optics, electronics and software in-house."
                    )}
                </p>
            </BrandAbout>

            {/* The same list is shown here and published as FAQPage JSON-LD (lib/admetec-faq.ts). */}
            <JsonLd data={faqSchema([...ADMETEC_FAQ])} />
            <FAQ
                groups={[{ id: "admetec", label: "Admetec", faqs: ADMETEC_FAQ.map((entry, index) => ({ id: index + 1, question: entry.question, answer: entry.answer })) }]}
                title="Admetec questions, answered"
                subtitle="Who makes the loupes, how they are fitted, and what Haitech does for you in India."
            />

            <BrandCTA
                title="Try Before You Order"
                description="Book a demo — see the loupes in person, and our team takes your working distance and interpupillary distance so your loupes are dialed in before they ship."
                primary={{ href: "/product-category/admetec", label: "Browse Products" }}
                secondary={{ href: "/book-demo", label: "Book a Demo" }}
            />
        </>
    );
}
