import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neighborhood Convenience | South Dallas",
  description:
    "Serving the South Dallas community with daily essentials, fresh snacks, and a friendly face. Located on Malcolm X Blvd.",
  openGraph: {
    title: "Neighborhood Convenience",
    description: "More than just a quick stop — South Dallas essentials, 7 days a week.",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(dmSans.variable, fraunces.variable)}>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
