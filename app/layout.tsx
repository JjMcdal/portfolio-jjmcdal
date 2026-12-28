// app/layout.tsx
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ScrollToTop from "@/components/ScrollToTop";
import { SITE } from "@/lib/data";

const geist = localFont({
  src: [
    { path: "./fonts/geist-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/geist-latin-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Jj Mcdal Nabong | Software Developer",
    template: "%s | Jj Mcdal Nabong",
  },
  description: "Jj Mcdal Nabong is a software developer at SERVXBIT in the Philippines. Explore his projects in school inventory, regulatory compliance, and web development.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Jj Mcdal Nabong",
    locale: "en_PH",
  },
  twitter: { card: "summary_large_image" },
};

// Runs before paint so the saved theme is applied without a flash.
// Only "dark" and "light" are accepted from localStorage, anything else falls back to the system theme.
const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior tells Next.js the page uses smooth scrolling, so route transitions can handle it properly
    <html className={geist.variable} lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* Browser extensions like Grammarly add attributes to <body> before React loads, which causes a hydration warning */}
      <body suppressHydrationWarning>
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}