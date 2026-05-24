import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const siteUrl = "https://devrohitraj.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rohit Raj — Senior AI Engineer",
    template: "%s | Rohit Raj",
  },
  description:
    "Projects, case studies, research notes, and writing from Rohit Raj on LLM systems, agentic workflows, ML infrastructure, and AI in fintech.",
  keywords: [
    "AI Engineer",
    "LLM",
    "Machine Learning",
    "Agentic Workflows",
    "Fintech AI",
    "American Express",
    "RAG",
    "AI Research",
  ],
  authors: [{ name: "Rohit Raj" }],
  alternates: {
    canonical: siteUrl,
    types: {
      "application/rss+xml": `${siteUrl}/feed.xml`,
    },
  },
  openGraph: {
    title: "Rohit Raj — Senior AI Engineer",
    description:
      "Projects, research notes, and production AI writing from Rohit Raj.",
    url: siteUrl,
    siteName: "Rohit Raj",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/header-background.jpg",
        width: 1600,
        height: 900,
        alt: "Rohit Raj site header image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@devrohitraj",
    title: "Rohit Raj — Senior AI Engineer",
    description: "Projects, research notes, and production AI writing.",
    images: ["/images/header-background.jpg"],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ? (
          <Script
            defer
            data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
            src={process.env.NEXT_PUBLIC_PLAUSIBLE_SRC ?? "https://plausible.io/js/script.js"}
          />
        ) : null}
        <Navigation />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
