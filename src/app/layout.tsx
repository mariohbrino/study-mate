import AuthNavigation from "@/components/AuthNavigation";
import ThemeProvider from "@/providers/ThemeProvider";
import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Study Mate | Your Learning Companion",
    template: "%s | Study Mate",
  },
  description:
    "Study Mate helps students organize courses, manage assignments, plan study sessions, and stay on track with their academic goals.",
  applicationName: "Study Mate",
  keywords: [
    "Study Mate",
    "student planner",
    "study planner",
    "course management",
    "assignment tracking",
    "study sessions",
    "student productivity",
  ],
  openGraph: {
    type: "website",
    title: "Study Mate | Your Learning Companion",
    description:
      "Organize your courses, manage assignments, and plan productive study sessions with Study Mate.",
    siteName: "Study Mate",
  },
  twitter: {
    card: "summary",
    title: "Study Mate | Your Learning Companion",
    description:
      "Organize your courses, manage assignments, and plan productive study sessions with Study Mate.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <ClerkProvider>
          <ThemeProvider>
            <Suspense
              fallback={
                <header className="sticky top-0 z-50 h-19.25 border-b border-zinc-200 bg-white/95 md:h-17.75 dark:border-zinc-800 dark:bg-zinc-950/95" />
              }
            >
              <AuthNavigation />
            </Suspense>
            {children}
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
