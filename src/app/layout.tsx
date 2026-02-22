import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hilux Technology | Building the Future",
  description: "Premium web development, digital marketing, and UI/UX design agency.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
