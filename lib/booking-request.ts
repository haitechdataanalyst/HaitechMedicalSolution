/**
 * The Book a Demo form asks where the clinic is, when suits, and what the visitor wants to see. The wording that turns
 * those answers into the email subject and message lives here, so the server action stays small and the result is easy
 * to test. Import-free (testable with node --test).
 */
export const DEMO_SUBJECT = "Product demo request";

export interface DemoDetails {
    city: string;
    preferredTiming: string;
    /** The equipment the visitor wants to see. */
    products: string;
}

const MESSAGE_MAX = 5000;

/** The answers as short labelled lines, then the visitor's own notes. Empty answers are left out. */
export function composeDemoMessage(details: DemoDetails, notes: string): string {
    const lines: [string, string][] = [
        ["City", details.city],
        ["Preferred days and times", details.preferredTiming],
        ["Equipment to see", details.products],
    ];
    const body = lines
        .filter(([, value]) => value.trim() !== "")
        .map(([label, value]) => `${label}: ${value.trim()}`)
        .join("\n");
    const trimmedNotes = notes.trim();
    return (trimmedNotes ? `${body}\n\nNotes:\n${trimmedNotes}` : body).slice(0, MESSAGE_MAX);
}
