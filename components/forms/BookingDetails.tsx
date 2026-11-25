"use client";

import { useContext } from "react";
import { Input } from "@/components/ui";
import { FormErrorsContext } from "./FormErrorsContext";

/**
 * The Book a Demo questions: what to see, where, and when. Rendered inside ContactForm, which sends them with the
 * visitor's contact details through the one contact action (bookingForm = "1" tells it to treat the request as a demo).
 */
export default function BookingDetails() {
    const errors = useContext(FormErrorsContext) ?? {};

    return (
        <div className="space-y-5">
            <input type="hidden" name="bookingForm" value="1" />

            <Input
                label="Equipment you would like to see"
                name="products"
                type="text"
                required
                placeholder="e.g. Admetec loupes, Almadent dental chair, Bondent CBCT"
                maxLength={200}
                error={errors.products}
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Input label="Clinic city" name="city" type="text" required placeholder="Where is your clinic?" maxLength={100} error={errors.city} />
                <Input label="Preferred days and times" name="preferredTiming" type="text" required placeholder="e.g. weekday mornings" maxLength={200} error={errors.preferredTiming} />
            </div>
        </div>
    );
}
