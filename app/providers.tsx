"use client";

import { ReactNode } from "react";
import { CartProvider, CartDrawer } from "@/components/cart";
import { WishlistProvider } from "@/components/cart/WishlistProvider";
import { CompareProvider } from "@/components/compare";
import { AuthProvider } from "@/components/auth/AuthProvider";

interface ProvidersProps {
    children: ReactNode;
}

// Google sign-in: no page has a Google button (no useGoogleLogin / GoogleLogin anywhere), but wrapping the whole app in
// <GoogleOAuthProvider> made every page download Google's 75 KB accounts.google.com/gsi/client script. It is not wrapped
// here any more. The @react-oauth/google package and NEXT_PUBLIC_GOOGLE_CLIENT_ID are kept: when a Google button is built
// (the backend already has POST /auth/google/signin), wrap only the login and register pages in
// <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>.
export default function Providers({ children }: ProvidersProps) {
    return (
        <AuthProvider>
            <WishlistProvider>
                <CartProvider>
                    <CompareProvider>
                        {children}
                        <CartDrawer />
                    </CompareProvider>
                </CartProvider>
            </WishlistProvider>
        </AuthProvider>
    );
}
