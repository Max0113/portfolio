import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable}`}
    >
      <body className="min-h-svh bg-background font-sans text-foreground">
        <TooltipProvider delay={180}>{children}</TooltipProvider>
        <Toaster
          theme="light"
          position="top-center"
          offset={{ top: 44 }}
          toastOptions={{ className: "font-sans" }}
        />
      </body>
    </html>
  );
}
