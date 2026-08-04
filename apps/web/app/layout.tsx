import { Footer } from "@/components/shared/footer";
import { Header } from "@/components/shared/header";
import "lenis/dist/lenis.css";
import ReactLenis from "lenis/react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const font = localFont({
  src: [
    {
      path: "../assets/fonts/SuisseIntl-Regular.woff2",
      style: "normal",
      weight: "400",
    },
    {
      path: "../assets/fonts/SuisseIntl-RegularItalic.woff2",
      style: "italic",
      weight: "400",
    },
    {
      path: "../assets/fonts/SuisseIntl-Medium.woff2",
      style: "normal",
      weight: "500",
    },
    {
      path: "../assets/fonts/SuisseIntl-MediumItalic.woff2",
      style: "italic",
      weight: "500",
    },
    {
      path: "../assets/fonts/SuisseIntl-SemiBold.woff2",
      style: "normal",
      weight: "600",
    },
    {
      path: "../assets/fonts/SuisseIntl-SemiBoldItalic.woff2",
      style: "italic",
      weight: "600",
    },
    {
      path: "../assets/fonts/SuisseIntl-Bold.woff2",
      style: "normal",
      weight: "700",
    },
    {
      path: "../assets/fonts/SuisseIntl-BoldItalic.woff2",
      style: "italic",
      weight: "700",
    },
  ],
});

export const metadata: Metadata = {
  title: "Glicksberg Lab",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={font.className}>
      <body>
        <Header />
        {children}
        <Footer />
        <ReactLenis root />
      </body>
    </html>
  );
}
