
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./../globals.css";
import { cn } from "@/lib/utils";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/ui/bar/Navbar";
import BackToTop from "../../components/BackToTop";
import Footer from "@/components/ui/bar/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tasty Momo",
  description: "Great food, great experience, great memories.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        inter.variable,
        "font-sans"
      )}
    >
      <body className="min-h-svh flex flex-col cursor-none">
        <Navbar />
        <SmoothCursor />

        <SmoothScroll>
          {children}
          <BackToTop />
        </SmoothScroll>

        <Footer />
      </body>
    </html>
  );
}
