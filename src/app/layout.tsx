import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bagas Aryo Dananjoyo",
  description: "Personal website of Bagas Aryo Dananjoyo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#09090B] text-[#FAFAFA] antialiased selection:bg-[#93C5FD]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
