export * from "./Icons";

// Lordicon pulls in lottie-web (about 90 KB gzipped). Every page imports this barrel for its plain icons, so the
// eager re-export shipped lottie-web everywhere although nothing renders <Lordicon>. LordiconLazy loads it on first use.
export { Lordicon } from "./LordiconLazy";
export type { IconName } from "./LordiconProvider";
