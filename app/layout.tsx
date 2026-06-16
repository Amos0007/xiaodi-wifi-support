import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "XiaoDi WiFi-Support",
  description: "Malaysia WiFi fibre application platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}