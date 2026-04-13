import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATLAS — AI Handles Qualifying Calls. You Close Deals.",
  description: "Stop managing 10,000 conversations. AI chatbot vets, schedules, and collects payment. You handle closing. Used by 10K+ professionals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ background: "#faf9f7" }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ minHeight: "100vh", background: "#faf9f7", margin: 0 }}>
        <main>{children}</main>
      </body>
    </html>
  );
}
