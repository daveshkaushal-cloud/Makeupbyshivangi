import type { Metadata } from "next";
import { Cormorant_Garamond, Alex_Brush, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const alexBrush = Alex_Brush({
  variable: "--font-alex-brush",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gilded Glow by Shivangi | Bridal & Editorial Makeup Artist",
  description:
    "Timeless bridal radiance crafted for your forever. Luxury HD & airbrush bridal makeup by Shivangi — pan-India & destination weddings. Charlotte Tilbury, NARS, Dior, MAC vanity.",
  keywords: [
    "Indian bridal makeup artist",
    "bridal makeup Delhi",
    "HD bridal makeup",
    "airbrush makeup",
    "destination wedding makeup",
    "Shivangi makeup artist",
    "Gilded Glow",
    "editorial makeup India",
    "sangeet makeup",
    "reception makeup",
  ],
  authors: [{ name: "Shivangi — Gilded Glow" }],
  openGraph: {
    title: "Gilded Glow by Shivangi | Bridal & Editorial Makeup Artist",
    description:
      "Timeless bridal radiance, crafted for your forever. Pan-India & destination weddings.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gilded Glow by Shivangi",
    description: "Timeless bridal radiance, crafted for your forever.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${alexBrush.variable} ${montserrat.variable}`}
    >
      <body className="font-sans antialiased bg-cream text-espresso">
        {children}
      </body>
    </html>
  );
}
