"use client";

import dynamic from "next/dynamic";

// Client-only and lazy: lottie-web (about 90 KB gzipped) is fetched when a <Lordicon> is first rendered, not with every page.
export const Lordicon = dynamic(() => import("./LordiconProvider").then((m) => m.Lordicon), { ssr: false });
