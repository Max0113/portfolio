import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/components/portfolio/i18n";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["500"],
  display: "swap",
});

export const metadata = {
  title: "Younes Amzil — Software Development Student",
  description:
    "The macOS-inspired portfolio of Younes Amzil, a software development student at ESTA looking for a two-month end-of-studies internship.",
  openGraph: {
    title: "Younes Amzil — Software Development Student",
    description:
      "The macOS-inspired portfolio of Younes Amzil, a software development student at ESTA looking for a two-month end-of-studies internship.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Younes Amzil — Software Development Student",
    description:
      "The macOS-inspired portfolio of Younes Amzil, a software development student at ESTA looking for a two-month end-of-studies internship.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d14" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${playfair.variable}`}
    >
      <body className="min-h-svh bg-background font-sans text-foreground">
        <ThemeProvider>
          <LanguageProvider>
            <TooltipProvider delay={180}>{children}</TooltipProvider>
            <Toaster
              position="top-center"
              offset={{ top: 44 }}
              toastOptions={{ className: "font-sans" }}
            />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
