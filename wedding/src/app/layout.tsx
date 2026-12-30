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

// तुमच्या live website चा पत्ता इथे टाका, उदा. "https://smita-nilesh.vercel.app"
const liveSiteUrl = "https://smita-nilesh-wedding.vercel.app/";

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const rawSite =
  liveSiteUrl.trim() ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  vercelHost ||
  process.env.URL || // Netlify
  "http://localhost:3000";
// https:// लिहायचे राहिले तरी build थांबू नये
const site = /^https?:\/\//.test(rawSite) ? rawSite : `https://${rawSite}`;

const title = "स्मिता × निलेश | शुभविवाह २४ जानेवारी २०२७";
const description = "सस्नेह निमंत्रण. रविवार, २४ जानेवारी २०२७, दुपारी १२:२७ वाजता. वधूचे घरी, हरळी बु.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  // WhatsApp, Facebook इ. वर link पाठवल्यावर दिसणारा preview
  openGraph: {
    title, description, url: "/", siteName: "स्मिता × निलेश", type: "website", locale: "mr_IN",
    images: [{ url: "/images/preview.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "स्मिता आणि निलेश यांचा शुभविवाह, २४ जानेवारी २०२७" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/preview.jpg"] },
  robots: { index: false, follow: false }, // कौटुंबिक निमंत्रण: सर्च इंजिनपासून दूर
};
export const viewport: Viewport = { themeColor: "#351321" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="mr" data-scroll-behavior="smooth"><body>{children}</body></html>;
}