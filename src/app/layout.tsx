import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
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
      <body className={inter.className}>
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}