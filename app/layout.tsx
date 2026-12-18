import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Imran Khan | Frontend Developer",
  description:
    "Frontend Developer student at Futuregames in Stockholm, building web apps with React, Next.js, TypeScript and Supabase. Available for LIA from 4 January to 21 May 2027.",
  openGraph: {
    title: "Imran Khan | Frontend Developer",
    description:
      "Frontend Developer student at Futuregames, Stockholm. Available for LIA from 4 January to 21 May 2027.",
    images: ["/imran.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
