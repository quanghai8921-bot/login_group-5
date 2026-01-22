import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lab 1: Login Page",
  description: "FPT University Lab 1 Submission",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}