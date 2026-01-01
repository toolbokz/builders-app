import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ROC Build | Auckland Builders & Construction Company",
    template: "%s | ROC Build",
  },
  description:
    "ROC Build are trusted Auckland builders specialising in residential builds, renovations, and general construction. Call 022 676 8816 for a free quote.",
  openGraph: {
    type: "website",
    title: "ROC Build | Auckland Builders & Construction Company",
    description:
      "Trusted Auckland builders for residential builds, renovations, extensions, and general building. Call 022 676 8816 for a free quote.",
    siteName: "ROC Build",
    locale: "en_NZ",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-NZ" className="h-full scroll-smooth">
      <body
        className={`${geist.className} min-h-full antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
