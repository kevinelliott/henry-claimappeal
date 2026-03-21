import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ClaimAppeal — Fight Insurance Denials",
  description: "80% of insurance appeals succeed, but only 1% of patients file them. Get your personalized appeal letter with ACA legal citations for $14.99 — vs $500+ for an attorney.",
  openGraph: {
    title: "ClaimAppeal — Fight Insurance Denials",
    description: "Your insurer denied your claim. Fight back. Free analysis + $14.99 appeal letter with ACA law citations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
