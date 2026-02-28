import "./globals.css";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  metadataBase: new URL("https://hydroinnov.com"),

  // ✅ ROOT page canonical ONLY
  alternates: {
    canonical: "/",
  },

  title: "Hydro Innov - Innovative Water, Solar & HVAC Solutions",
  description:
    "Transforming water, solar energy, and HVAC systems with cutting-edge technology for a healthier, more sustainable tomorrow.",

  robots: {
    index: true,
    follow: true,
    noimageindex: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "Hydro Innov - Innovative Water, Solar & HVAC Solutions",
    description:
      "Transforming water, solar energy, and HVAC systems with cutting-edge technology",
    url: "https://hydroinnov.com/",
    siteName: "Hydro Innov",
    images: [
      {
        url: "/og-image.jpg",
        width: 400,
        height: 400,
        alt: "Hydro Innov - Innovative Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Hydro Innov - Innovative Water, Solar & HVAC Solutions",
    description: "Transforming water, solar energy, and HVAC systems",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}