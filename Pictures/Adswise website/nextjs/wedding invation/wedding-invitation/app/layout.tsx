import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sourabh & Priyanka — Engagement Ceremony",
  description: "Together with their families, Sourabh & Priyanka invite you to celebrate their Engagement Ceremony.",
  openGraph: {
    title: "Sourabh & Priyanka  — Engagement Ceremony",
    description: "You are cordially invited to celebrate their Engagement Ceremony.",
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
      <body className="antialiased">{children}</body>
    </html>
  );
}
