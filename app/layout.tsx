import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Press_Start_2P, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Oneko from "@/components/Oneko";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans-alt" });
const pressStart2P = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://yumngauhar.fyi"),
  title: {
    default: "Yumn Gauhar — Software Engineer",
    template: "%s — Yumn Gauhar",
  },
  description:
    "Backend-focused software engineer building robust systems with Java, Spring Boot, and TypeScript — and shipping local-first products like Aerion and LockedIn.",
  keywords: [
    "Software Engineer",
    "Backend Developer",
    "Java",
    "Spring Boot",
    "REST APIs",
    "TypeScript",
    "Next.js",
    "Kotlin",
    "Local-First",
  ],
  authors: [{ name: "Yumn Gauhar" }],
  creator: "Yumn Gauhar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Yumn Gauhar — Portfolio",
    title: "Yumn Gauhar — Software Engineer",
    description:
      "Backend-focused software engineer building robust systems with Java, Spring Boot, and TypeScript — and shipping local-first products like Aerion and LockedIn.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Yumn Gauhar — Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yumn Gauhar — Software Engineer",
    description:
      "Backend-focused software engineer building robust systems with Java, Spring Boot, and TypeScript.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${pressStart2P.variable} ${jetbrainsMono.variable}`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <div className="fixed inset-0 pointer-events-none z-50 opacity-10 dark:opacity-20 crt-scanline"></div>
          <Navbar />
          <Oneko />
          {children}
          <Footer />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
