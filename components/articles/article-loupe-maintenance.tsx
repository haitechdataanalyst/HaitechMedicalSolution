import Image from "next/image";
import { ArticleData } from "./articleTypes";
import { AdmetecLink } from "@/components/brand/AdmetecText";

export const articleLoupeMaintenance: ArticleData = {
    id: 3,
    title: "How to Clean and Maintain Your Loupes and Lights",
    seoTitle: "How to Clean and Maintain Loupes and Lights",
    slug: "clean-maintain-loupes-lights",
    category: "Lights & Loupes",
    summary:
        "Separate the battery before cleaning, wipe loupes and lights with a neutral detergent or a lens cleaner under 30% alcohol, and dry them with a microfiber cloth. Never submerge loupes, lights or batteries. Let batteries cool before charging, do not leave them on the charger overnight, and store everything in a cool, dry place.",
    excerpt: "A step-by-step guide to keeping your surgical loupes and LED lights clean, safe, and long-lasting.",
    content: (
        <>
            {/* Top Image */}
            <Image src="https://res.cloudinary.com/gwnakzdo/image/upload/v1785308016/haitech/images/admetec-butterfly-s-case-loupes-included.jpg" width={1536} height={1536} sizes="(min-width: 448px) 448px, 100vw" alt="Admetec Butterfly headlight case with loupes, batteries, charger and accessories" className="mx-auto mb-10 block h-auto w-full max-w-md" />

            {/* Intro */}
            <p className="mb-6">
                Loupes, including Ergo Loupes (also known as Ergonomic loupes), are essential tools for medical professionals, providing enhanced vision and precision during procedures. Proper care
                and maintenance of your loupes and lights are crucial to ensure their longevity and optimal performance.
            </p>

            <p className="mb-10">
                This comprehensive guide, brought to you by Byron Medical and <AdmetecLink />, will walk you through the necessary steps to clean and maintain your surgical loupes effectively.
            </p>

            {/* Cleaning */}
            <h2 className="mb-4">Cleaning Your Loupes</h2>

            <ol className="mb-10 list-decimal space-y-3 pl-5">
                <li>
                    <strong>Separate Battery from Light:</strong> Before cleaning your loupes light, always separate the battery from the light to avoid any electrical issues.
                </li>
                <li>
                    <strong>Remove Debris and Wipe Down:</strong> Use a neutral detergent or a lens cleaner with less than 30% alcohol content to remove any accumulated debris from your loupes. Gently
                    wipe down the loupes and lights.
                </li>
                <li>
                    <strong>Drying:</strong> After cleaning your loupes, dry any moisture with a microfiber cloth. Avoid using paper towels on your loupes’ lens as they can scratch the lens coating.
                </li>
                <li>
                    <strong>Avoid Submersion:</strong> Never submerge your loupes, lights, or batteries in water. This can cause irreparable damage.
                </li>
            </ol>

            {/* Charging */}
            <h2 className="mb-4">Charging Your Lights</h2>

            <ol className="mb-10 list-decimal space-y-3 pl-5">
                <li>
                    <strong>Cool Down:</strong> Allow your LED light batteries to cool after use before charging them.
                </li>
                <li>
                    <strong>Proper Docking:</strong> Ensure that cordless Butterfly batteries are placed correctly on the charging dock with the light display on. Improper docking can cause
                    overheating and failure of the batteries or charger.
                </li>
                <li>
                    <strong>Avoid Overcharging:</strong> Do not leave batteries docked on the charger for extended periods or overnight.
                </li>
                <li>
                    <strong>Safety Precautions:</strong> Do not charge lithium-ion batteries near flammable substances.
                </li>
            </ol>

            {/* Storage */}
            <h2 className="mb-4">Storing Your Ergo Loupes, TTL Loupes, or Surgical Loupes</h2>

            <ol className="mb-10 list-decimal space-y-3 pl-5">
                <li>
                    <strong>Cool, Dry Place:</strong> Store batteries, loupes, and lights in a cool, dry place when not in use.
                </li>
                <li>
                    <strong>Remove from Charger:</strong> Remove and store batteries from the charger when fully charged to preserve battery life and prevent overheating.
                </li>
                <li>
                    <strong>Loosen Head Strap:</strong> Loosen the head strap when removing loupes to avoid wear on the strap.
                </li>
                <li>
                    <strong>Avoid Extreme Temperatures:</strong> Do not expose batteries or chargers to extreme temperatures.
                </li>
                <li>
                    <strong>Proper Disposal:</strong> Dispose of lithium-ion batteries at an authorized recycler at the end of their life.
                </li>
            </ol>

            {/* Closing */}
            <p className="mt-6">
                By following these guidelines, you can ensure that your loupes remain in excellent condition, providing you with reliable performance for years to come. If you have any questions,
                Byron Medical’s friendly customer service team is always happy to assist.
            </p>
        </>
    ),
    publishedAt: "2024-12-11",
    author: "Tom Mittelman",
    readTime: "5 min read",
    publishedTime: "02:39pm",
    views: 127,
    imageSrc: "https://res.cloudinary.com/gwnakzdo/image/upload/v1785308016/haitech/images/admetec-butterfly-s-case-loupes-included.jpg",
    imageAlt: "Admetec Butterfly headlight case with loupes, batteries, charger and accessories",
};
