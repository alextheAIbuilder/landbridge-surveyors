import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LandBridge Surveyors | Precision Land Surveying",
  description:
    "Professional land surveying services — Boundary, Topographic, ALTA/NSPS, Construction, Subdivision, and Flood Certification surveys. Serving clients with precision and integrity.",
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
