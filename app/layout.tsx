import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ElderLink Care — Local Senior Support",
  description: "Match families with local non-medical caregivers for aging in place.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}