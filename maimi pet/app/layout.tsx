import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Westernlady Pets | Premium Dogs & Grooming",
  description: "Verified healthy dogs and luxury grooming care from Westernlady Pets."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
