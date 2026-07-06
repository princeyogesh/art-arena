import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import NavBar from "./_componenets/NavBar";
import FootBar from "./_componenets/FootBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Abstract Acrylic & Oil Paintings on Canvas | Art Arena",
    template: "%s | Art Arena",
  },
  description:
    "Explore original abstract, acrylic, and oil paintings on canvas by an experienced artist. Discover contemporary fine art, commissions, and exhibitions.",
  keywords: [
    "abstract paintings",
    "acrylic paintings on canvas",
    "oil paintings",
    "contemporary art",
    "canvas art",
    "artist portfolio",
    "fine art commissions",
  ],
  authors: [{ name: "Bhalchandra Mandke" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Abstract Acrylic & Oil Paintings on Canvas",
    description:
      "Original abstract artworks in acrylic and oil on canvas created by an experienced artist.",
    url: "/",
    siteName: "Art Arena",
    type: "website",
    images: [
      {
        url: "/_images/abstracts/1/1.jpg",
        width: 1200,
        height: 630,
        alt: "Abstract acrylic painting on canvas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abstract Acrylic & Oil Paintings on Canvas",
    description:
      "Discover contemporary abstract, acrylic, and oil paintings on canvas by Bhalchandra Mandke.",
    images: ["/_images/abstracts/1/1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NavBar />
        {children}
        <FootBar />
        <Script
          id="artist-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Bhalchandra Mandke",
              jobTitle: "Artist",
              description:
                "Artist specializing in abstract, acrylic, and oil paintings on canvas.",
              url: "https://example.com",
              sameAs: [
                "https://www.instagram.com/mandkeartarena",
                "https://www.facebook.com/mandkeartarena",
              ],
              knowsAbout: [
                "Abstract painting",
                "Acrylic painting",
                "Oil painting",
                "Canvas art",
                "Contemporary fine art",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
