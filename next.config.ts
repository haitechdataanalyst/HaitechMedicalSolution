import type { NextConfig } from "next";
import fs from "fs";
import path from "path";

const isDev = process.env.NODE_ENV !== "production";

// Catalogue URLs that used to exist and where the same category or product lives now (e.g. Bondent's "endo" became
// "endo-device" / "endo-files"). Generated from git history by scripts/build-url-redirects.mjs; rerun it after
// changing a category slug or moving a product, and commit the result.
const catalogueRedirects: { from: string; to: string }[] = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "url-redirects.json"), "utf8"));
// Static files that moved when public/ was reorganised (see public/README.md): their old URLs may still be cached, bookmarked or sent in emails.
const assetRedirects: { from: string; to: string }[] = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "asset-redirects.json"), "utf8"));

const nextConfig: NextConfig = {
    transpilePackages: ["lucide-react"],

    turbopack: {
        root: path.resolve(__dirname),
    },

    // Image optimization — allow local images and future CDN/backend sources
    images: {
        // Cloudinary resizes and re-encodes every product image (f_auto, q_auto, one width per breakpoint) instead of this server.
        loader: "custom",
        loaderFile: "./lib/cloudinary-loader.ts",
        remotePatterns: [
            {
                protocol: "https",
                hostname: "**.haitechmedical.com.au",
            },
            {
                protocol: "https",
                hostname: "**.haitech-group.com",
            },
            {
                // Google profile pictures
                protocol: "https",
                hostname: "lh3.googleusercontent.com",
            },
            {
                // Cloudinary-hosted product media
                protocol: "https",
                hostname: "res.cloudinary.com",
            },
        ],
    },

    // Security headers for all routes
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    // Prevent clickjacking
                    { key: "X-Frame-Options", value: "DENY" },
                    // Prevent MIME-type sniffing
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    // Referrer policy
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    // Permissions policy — payment= and accelerometer= must stay open
                    // because Razorpay uses the Payment Request API and device fingerprinting
                    {
                        key: "Permissions-Policy",
                        value: "camera=(), microphone=(), geolocation=(), accelerometer=*, payment=*",
                    },
                    // Strict Transport Security (HTTPS only — production)
                    ...(!isDev ? [{ key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" }] : []),
                    // Cross-Origin-Opener-Policy — use unsafe-none so Google's postMessage
                    // (OAuth popup) can communicate back to the opener window
                    { key: "Cross-Origin-Opener-Policy", value: "unsafe-none" },
                    // Content Security Policy
                    {
                        key: "Content-Security-Policy",
                        value: [
                            "default-src 'self'",
                            // Google Identity Services + Razorpay (checkout + CDN assets) + GA4 + Turnstile
                            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.lordicon.com https://accounts.google.com https://checkout.razorpay.com https://cdn.razorpay.com https://www.googletagmanager.com https://challenges.cloudflare.com",
                            "style-src 'self' 'unsafe-inline' https://accounts.google.com https://fonts.googleapis.com",
                            "img-src 'self' data: blob: https:",
                            // Video is served from Cloudinary (home page hero, About page clip)
                            "media-src 'self' https://res.cloudinary.com",
                            // fonts.gstatic.com serves the actual font files referenced by the
                            // Google Fonts stylesheet the Google Identity Services widget injects
                            "font-src 'self' data: https://fonts.gstatic.com",
                            // Allow backend API, Google OAuth, Razorpay API, GA4, and Supabase Auth calls
                            [
                                "connect-src 'self'",
                                isDev ? "http://localhost:5000" : "",
                                "https://cdn.lordicon.com",
                                "https://accounts.google.com",
                                "https://oauth2.googleapis.com",
                                "https://www.googleapis.com",
                                "https://api.razorpay.com",
                                "https://cdn.razorpay.com",
                                "https://lumberjack.razorpay.com",
                                "https://www.googletagmanager.com",
                                "https://www.google-analytics.com",
                                "https://analytics.google.com",
                                "https://*.google-analytics.com",
                                "https://*.supabase.co",
                                "https://challenges.cloudflare.com",
                            ]
                                .filter(Boolean)
                                .join(" "),
                            // Google + Razorpay iframes + Turnstile challenge widget + Admetec's YouTube films (privacy-enhanced embed only)
                            "frame-src 'self' https://www.google.com https://maps.google.com https://accounts.google.com https://api.razorpay.com https://checkout.razorpay.com https://workdrive.zohoexternal.com https://challenges.cloudflare.com https://www.youtube-nocookie.com",
                            "object-src 'none'",
                            "base-uri 'self'",
                            "form-action 'self'",
                        ].join("; "),
                    },
                ],
            },
        ];
    },

    // URL redirects — keep old paths alive for SEO/bookmarks
    async redirects() {
        return [
            {
                source: "/signup",
                destination: "/register",
                permanent: true,
            },
            // The separate loupe-fitting booking page is gone; old links, bookmarks and search results land on Book a Demo.
            {
                source: "/book-loupe-fitting",
                destination: "/book-demo",
                permanent: true,
            },
            {
                source: "/our-instruments",
                destination: "/product-category/medesy",
                permanent: true,
            },
            {
                source: "/our-instruments/:path*",
                destination: "/product-category/medesy/:path*",
                permanent: true,
            },
            ...catalogueRedirects.map(({ from, to }) => ({ source: from, destination: to, permanent: true })),
            ...assetRedirects.map(({ from, to }) => ({ source: from, destination: to, permanent: true })),
        ];
    },

    // Optimize server external packages
    serverExternalPackages: ["pdfkit", "nodemailer"],

    experimental: {
        // Lets <ViewTransition> cross-fade page content on client navigations (see PageTransition)
        viewTransition: true,
    },
};

export default nextConfig;
