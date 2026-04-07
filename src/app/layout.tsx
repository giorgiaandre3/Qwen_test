import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CareerPath India - Your Guide to Software Industry Success",
  description: "Personalized career roadmaps for Indian students to enter the software industry. Get step-by-step guidance based on your education level and career goals.",
  keywords: ["career path", "software engineer", "India", "tech jobs", "placement", "roadmap", "web development", "data science", "IT careers"],
  authors: [{ name: "CareerPath India" }],
  openGraph: {
    title: "CareerPath India - Your Guide to Software Industry Success",
    description: "Personalized career roadmaps for Indian students to enter the software industry.",
    type: "website",
    locale: "en_IN",
    siteName: "CareerPath India",
  },
  twitter: {
    card: "summary_large_image",
    title: "CareerPath India",
    description: "Personalized career roadmaps for Indian students.",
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
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
