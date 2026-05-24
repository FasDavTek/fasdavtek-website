import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://fasdavtek.com"),
  title: "FasDavTek | Enterprise Software, AI and Infrastructure",
  description:
    "FasDavTek is an enterprise software and AI company. We build web and mobile apps, AI agents, LLM integrations, fintech systems, and enterprise platforms for institutions across Nigeria and beyond.",
  keywords: [
    "enterprise software Nigeria",
    "AI software development",
    "web app development Nigeria",
    "mobile app development Nigeria",
    "LLM integration",
    "AI consulting",
    "FasDavTek",
  ],
  openGraph: {
    title: "FasDavTek | Enterprise Software, AI and Infrastructure",
    description:
      "AI-powered enterprise software. 10 years. 50+ enterprise clients. Built in Nigeria.",
    url: "https://fasdavtek.com",
    siteName: "FasDavTek",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FasDavTek | Enterprise Software, AI and Infrastructure",
    description: "AI-powered enterprise software. 10 years. 50+ enterprise clients.",
    images: ["/images/og-image.png"],
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
