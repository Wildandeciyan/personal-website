import type { Metadata } from "next";
import "@fontsource/wix-madefor-display/600.css";
import "@fontsource/wix-madefor-display/700.css";
import "@fontsource/radio-canada-big/400.css";
import "@fontsource/radio-canada-big/500.css";
import "@fontsource/radio-canada-big/600.css";
import "@fontsource/radio-canada-big/700.css";
import "@fontsource/spline-sans-mono/400.css";
import "@fontsource/spline-sans-mono/500.css";
import "@fontsource/spline-sans-mono/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wildan de ciyan — Software Developer, AI & Data Analyst",
  description:
    "Portofolio Wildan de ciyan: aplikasi web Next.js, sistem otomasi data, dan model Machine Learning.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/google-font-display */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
