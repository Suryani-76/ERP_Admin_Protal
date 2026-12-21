
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ERP Admin Portal",
  description: "ERP Administration Dashboard",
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
