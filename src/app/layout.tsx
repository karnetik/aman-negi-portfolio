
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aman Negi | Software Developer Portfolio",
  description:
    "Portfolio of Aman Negi, a Computer Science Engineering student interested in software development, algorithms and problem solving.",
  keywords: [
    "Aman Negi",
    "Software Developer",
    "B.Tech CSE",
    "Portfolio",
    "C++",
    "DSA",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

