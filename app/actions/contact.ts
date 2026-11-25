"use server";

import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";
import type { CountryCode } from "libphonenumber-js";
import { sendContactEmail } from "@/lib/email";
import { DEMO_SUBJECT, composeDemoMessage } from "@/lib/booking-request";
import { createLead, markLeadEmailSent } from "@/lib/api/leads";
import { getTrustedClientIp, getClientUserAgent } from "@/lib/client-ip";

// Sanitize string input - remove potentially harmful characters
function sanitizeString(input: string): string {
    return (
        input
            .trim()
            // Remove any HTML tags
            .replace(/<[^>]*>/g, "")
            // Remove potentially dangerous characters for injection attacks
            .replace(/[<>'"&;]/g, "")
            // Normalize whitespace
            .replace(/\s+/g, " ")
            // Limit length
            .substring(0, 5000)
    );
}

// Sanitize phone number - only allow digits, spaces, dashes, parentheses, and plus
function sanitizePhone(input: string): string {
    return input
        .trim()
        .replace(/[^\d\s\-+()]/g, "")
        .substring(0, 20);
}

// Sanitize postcode - alphanumeric and spaces only
function sanitizePostcode(input: string): string {
    return input
        .trim()
        .replace(/[^\w\s\-]/g, "")
        .substring(0, 15);
}

// Validation schema with sanitization
const contactSchema = z
    .object({
        name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters").transform(sanitizeString),
        email: z
            .string()
            .email("Please enter a valid email address")
            .max(255, "Email must be less than 255 characters")
            .transform((val) => val.trim().toLowerCase()),
        phone: z.string().min(6, "Phone number must be at least 6 digits").max(20, "Phone number is too long").transform(sanitizePhone),
        state: z.string().max(100, "State is too long").transform(sanitizeString),
        postcode: z.string().max(15, "Postcode is too long").transform(sanitizePostcode),
        country: z
            .string()
            .length(2, "Please select a country")
            .transform((val) => val.toUpperCase()),
        subject: z.string().min(5, "Subject must be at least 5 characters").max(200, "Subject must be less than 200 characters").transform(sanitizeString),
        // The 10-character minimum applies to the contact form only (see superRefine): a booking's answers are its message.
        message: z.string().max(5000, "Message must be less than 5000 characters").transform(sanitizeString),
        // Book a Demo form only (bookingForm = "1"): where the clinic is, when suits, and what to see.
        bookingForm: z.string().optional(),
        city: z.string().max(100, "City is too long").transform(sanitizeString),
        preferredTiming: z.string().max(200, "Please keep this under 200 characters").transform(sanitizeString),
        products: z.string().max(200, "Please keep this under 200 characters").transform(sanitizeString),
        // Honeypot field - must stay empty; non-semantic name prevents browser auto-fill
        _h_check: z.string().max(0, "Bot detected").optional(),
        // Timestamp validation - form should take at least 1.5 seconds to fill
        formTimestamp: z.string().transform((val) => {
            const timestamp = parseInt(val, 10);
            const now = Date.now();
            const timeTaken = now - timestamp;
            // Form filled in less than 1.5 seconds is likely a bot
            if (timeTaken < 1500) {
                throw new Error("Form submitted too quickly");
            }
            // Form older than 1 hour is suspicious
            if (timeTaken > 3600000) {
                throw new Error("Form session expired");
            }
            return timestamp;
        }),
    })
    .superRefine((data, ctx) => {
        // Cross-field: a phone number's valid length/format depends on the country
        // it's for (e.g. India is 10 digits, US is 10, UK varies) — libphonenumber-js
        // is the industry-standard source for these rules rather than a hand-rolled
        // digit-count check.
        if (!isValidPhoneNumber(data.phone, data.country as CountryCode)) {
            ctx.addIssue({
                code: "custom",
                path: ["phone"],
                message: "Please enter a valid phone number for the selected country",
            });
        }

        if (data.bookingForm === "1") {
            if (data.products.length < 3) ctx.addIssue({ code: "custom", path: ["products"], message: "Tell us which equipment you would like to see" });
            if (data.city.length < 2) ctx.addIssue({ code: "custom", path: ["city"], message: "Enter the city your clinic is in" });
            if (data.preferredTiming.length < 3) ctx.addIssue({ code: "custom", path: ["preferredTiming"], message: "Tell us which days and times suit you" });
        } else if (data.message.length < 10) {
            ctx.addIssue({ code: "custom", path: ["message"], message: "Message must be at least 10 characters" });
        }
    });

export type ContactFormState = {
    success: boolean;
    error?: string;
    fieldErrors?: Record<string, string>;
};

export async function submitContactForm(prevState: ContactFormState, formData: FormData): Promise<ContactFormState> {
    try {
        // Extract form data
        const rawData = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            state: formData.get("state"),
            postcode: formData.get("postcode"),
            country: formData.get("country"),
            subject: formData.get("subject"),
            message: formData.get("message"),
            _h_check: formData.get("_h_check"), // Honeypot
            formTimestamp: formData.get("formTimestamp"),
            bookingForm: formData.get("bookingForm") ?? undefined,
            city: formData.get("city") ?? "",
            preferredTiming: formData.get("preferredTiming") ?? "",
            products: formData.get("products") ?? "",
        };

        // Validate and sanitize
        const validatedFields = contactSchema.safeParse(rawData);

        if (!validatedFields.success) {
            const fieldErrors: Record<string, string> = {};
            validatedFields.error.issues.forEach((issue) => {
                if (issue.path[0]) {
                    fieldErrors[issue.path[0].toString()] = issue.message;
                }
            });

            // Check for bot-related errors
            if (fieldErrors._h_check || fieldErrors.formTimestamp) {
                // Don't reveal bot detection to potential attackers
                return {
                    success: false,
                    error: "An error occurred. Please try again.",
                };
            }

            return {
                success: false,
                error: "Please check the form for errors",
                fieldErrors,
            };
        }

        const data = validatedFields.data;

        // A Book a Demo request: the subject is fixed and the answers become the message the team reads.
        const isBooking = data.bookingForm === "1";
        const subject = isBooking ? DEMO_SUBJECT : data.subject;
        const message = isBooking ? composeDemoMessage({ city: data.city, preferredTiming: data.preferredTiming, products: data.products }, data.message) : data.message;

        // DB-backed rate limit + durable persistence (replaces the old
        // in-memory Map, which reset on every redeploy).
        const clientIp = await getTrustedClientIp();
        const userAgent = await getClientUserAgent();

        const leadResult = await createLead(
            {
                source: "contact_form",
                name: data.name,
                email: data.email,
                phone: data.phone,
                state: data.state || undefined,
                postcode: data.postcode || undefined,
                country: data.country,
                subject,
                message,
                userAgent,
            },
            clientIp
        );

        // Only the rate limit stops a submission. If the lead could not be saved (backend down), the email below still
        // delivers the request, which is what the form is for.
        if (leadResult.statusCode === 429) {
            return { success: false, error: "Too many requests. Please wait a minute before trying again." };
        }
        const lead = leadResult.data?.lead ?? null;
        if (!lead) console.error("Submission continues without a saved lead (status", leadResult.statusCode, ")");

        // Send email — the lead row above is already durably stored, so a
        // failure here does not lose the submission (unlike the old
        // email-only flow).
        try {
            await sendContactEmail({
                to: process.env.CONTACT_EMAIL || "sales@haitech-group.com",
                from: data.email,
                name: data.name,
                phone: data.phone,
                state: data.state,
                postcode: data.postcode,
                country: data.country,
                subject,
                message,
            });
            if (lead) await markLeadEmailSent(lead.id).catch((err) => console.error("Failed to mark lead email as sent:", err));
        } catch (emailError) {
            console.error("Contact email send error:", emailError);
            return {
                success: false,
                error: "Failed to send message. Please try again or contact us directly.",
            };
        }

        return { success: true };
    } catch (error) {
        console.error("Contact form error:", error);

        return {
            success: false,
            error: "Failed to send message. Please try again or contact us directly.",
        };
    }
}
