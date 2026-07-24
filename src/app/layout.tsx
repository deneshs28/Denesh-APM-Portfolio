import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MouseGlowBackground } from "@/components/mouse-glow-background";
import { SiteNav } from "@/components/sections/site-nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Denesh S | Associate Product Manager, Agentic AI Platforms",
  description:
    "Portfolio of Denesh S, an Associate Product Manager building agentic AI products end to end.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-50 bg-[radial-gradient(var(--color-foreground)_1px,transparent_1px)] bg-[size:24px_24px] opacity-[0.035]"
        />
        <MouseGlowBackground />
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
