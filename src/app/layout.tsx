import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plex",
});

export const metadata: Metadata = {
  title: "MKoBi",
  description: "Michigan Korean Business Society",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            (function() {
              try {
                var mode = localStorage.getItem("theme-mode") || "system";
                var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                var dark = mode === "dark" || (mode === "system" && prefersDark);
                document.documentElement.classList.toggle("dark", dark);
              } catch (e) {}
            })();
          `}
        </Script>
      </head>
      <body className={`${plex.variable} font-sans antialiased`}>
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[var(--surface)] focus:px-4 focus:py-2"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </div>
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}