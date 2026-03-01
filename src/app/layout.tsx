import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { SearchProvider, useSearch } from "@/context/SearchContext";
import Navigation from "@/components/Navigation";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ToastProvider } from "@/components/ToastProvider";
import GlobalSearch from "@/components/GlobalSearch";
import { AnimatePresence, motion } from "framer-motion";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // ... existing metadata ...
  title: {
    default: "Prep-In | Free Interview Preparation for Developers",
    template: "%s | Prep-In"
  },
  description: "Master frontend interviews with 400+ free practice questions, interactive coding challenges, mock interviews, and comprehensive study materials for JavaScript, React, HTML, CSS, Next.js, and Node.js.",
  keywords: [
    "interview preparation",
    "developer interview questions",
    "JavaScript interview",
    "React interview questions",
    "frontend interview prep",
    "coding practice",
    "mock interview",
    "technical interview",
    "web developer career",
    "free interview questions",
    "HTML CSS questions",
    "Next.js tutorial",
    "Node.js interview"
  ],
  authors: [{ name: "Prep-In" }],
  creator: "Prep-In",
  publisher: "Prep-In",
  metadataBase: new URL('https://prep-in.com'),
  alternates: {
    canonical: '/'
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://prep-in.com',
    title: 'Prep-In | Free Interview Preparation for Developers',
    description: 'Master frontend interviews with 400+ free practice questions, interactive coding challenges, and mock interviews.',
    siteName: 'Prep-In',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Prep-In - Interview Preparation Platform'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prep-In | Free Interview Preparation for Developers',
    description: 'Master frontend interviews with 400+ free practice questions and interactive coding challenges.',
    images: ['/og-image.png'],
    creator: '@prepin'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ErrorBoundary>
          <ToastProvider>
            <AuthProvider>
              <SearchProvider>
                <ScrollToTop />
                <Header />
                <Navigation />
                <main className="lg:pl-64 pt-14 min-h-screen">
                  {children}
                </main>
              </SearchProvider>
            </AuthProvider>
          </ToastProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
