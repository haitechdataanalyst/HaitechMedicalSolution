"use client";

import { createContext } from "react";

/** The field errors of the form a field sits in, so extra fields passed into ContactForm can show theirs. */
export const FormErrorsContext = createContext<Record<string, string> | undefined>(undefined);
