import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

export const metadata: Metadata = {
  title: "Abhinav Gautam — Software Developer",
  description:
    "Software developer specializing in full-stack development, backend engineering, distributed systems, and AI-powered applications.",
  keywords: [
    "Abhinav Gautam",
    "Software Developer",
    "Full-Stack Developer",
    "Backend Engineer",
    "Next.js",
    "Node.js",
    "AI Engineering",
  ],
  authors: [{ name: "Abhinav Gautam" }],
  openGraph: {
    title: "Abhinav Gautam — Software Developer",
    description:
      "Full-stack development, backend engineering, distributed systems, and AI-powered applications.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
