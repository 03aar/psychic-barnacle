import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Looply - AI-Powered Feedback Experience Platform",
  description: "Create immersive, adaptive branded feedback experiences that go beyond traditional forms. Built with AI, designed for emotion.",
  keywords: ["feedback", "survey", "forms", "AI", "experience", "NPS", "customer satisfaction"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
