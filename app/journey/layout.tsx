import type { Metadata } from "next";

// The journey page is a client component, so its metadata lives in this layout
export const metadata: Metadata = {
  title: "My Developer Journey",
  description: "How Jj Mcdal Nabong went from figuring out tech to building real systems for real organizations.",
  alternates: { canonical: "/journey" },
};

export default function JourneyLayout({ children }: { children: React.ReactNode }) {
  return children;
}