import type { Metadata } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import Preloader from "@/components/Preloader";

export const metadata: Metadata = {
  title: "GroundTruth — Check the Land Before You Pay",
  description:
    "Free, open-source spatial and title-audit tool helping Indian families verify lake boundaries, 40-year satellite water history, and land-portal loopholes before paying an advance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Preloader />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
