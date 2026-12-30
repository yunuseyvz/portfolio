import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { DATA } from "../data/resume";
import { cn } from "../lib/utils";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const fontDisplay = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-display",
  weight: "400 700",
});

const fontBody = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-body",
  weight: "400 600",
});

const fontMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-mono",
  weight: "400 500",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: `${DATA.name}`,
    template: `%s — ${DATA.name}`,
  },
  description: DATA.summary,
  // Title and description of the preview follow each page's own metadata.
  openGraph: {
    siteName: `${DATA.name}`,
    locale: "en_US",
    type: "website",
    images: ["/projects/eazi/eazi_2.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className={cn(
          "min-h-dvh bg-background font-body text-foreground antialiased",
          fontDisplay.variable,
          fontBody.variable,
          fontMono.variable
        )}
      >
        <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-6">
          <Navbar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
