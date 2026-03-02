import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Indresh Tomar | AI-Focused Full Stack Engineer",
  description: "Portfolio of Indresh Tomar, Early-stage AI systems engineer building production-ready applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased text-gray-300 bg-background`}>
        {children}
      </body>
    </html>
  );
}
