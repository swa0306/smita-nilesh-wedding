
import type { Metadata, Viewport } from "next";

import "@fontsource/noto-serif-devanagari/400.css";
import "@fontsource/noto-serif-devanagari/600.css";
import "@fontsource/noto-serif-devanagari/700.css";
import "@fontsource/mukta/300.css";
import "@fontsource/mukta/400.css";
import "@fontsource/mukta/600.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";

import "./globals.css";

const SITE_URL = "https://smita-nilesh-wedding.vercel.app";
const PREVIEW_IMAGE = `${SITE_URL}/images/preview.jpg`;

const title = "स्मिता × निलेश | शुभविवाह २४ जानेवारी २०२७";

const description =
  "सस्नेह निमंत्रण. रविवार, २४ जानेवारी २०२७, दुपारी १२:२७ वाजता. वधूचे घरी, हरळी बु.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title,
  description,

  alternates: {
    canonical: SITE_URL,
  },

  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: "स्मिता × निलेश शुभविवाह",
    locale: "mr_IN",
    type: "website",

    images: [
      {
        url: PREVIEW_IMAGE,
        secureUrl: PREVIEW_IMAGE,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "स्मिता आणि निलेश यांचा शुभविवाह, २४ जानेवारी २०२७",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [PREVIEW_IMAGE],
  },

  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#351321",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
