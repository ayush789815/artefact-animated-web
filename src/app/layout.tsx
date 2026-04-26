import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Artefakt — Hybrid Production Frankfurt",
  description:
    "A hybrid production company fusing high-end commercial work with a drive to explore the unconventional.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="uppercase body-12">
        {children}
      </body>
    </html>
  );
}
