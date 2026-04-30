import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Morphose | Agence de refonte web premium",
  description: "Transformation radicale de votre présence en ligne. Design moderne, performances optimales et SEO sur mesure.",
  keywords: ["refonte site web", "agence web premium", "optimisation SEO", "Next.js", "Framer Motion", "web design"],
  authors: [{ name: "Morphose" }],
  openGraph: {
    title: "Morphose | Agence de refonte web premium",
    description: "Transformation radicale de votre présence en ligne. Design moderne, performances optimales et SEO sur mesure.",
    url: "https://morphose.fr",
    siteName: "Morphose",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Morphose | Agence de refonte web premium",
    description: "Transformation radicale de votre présence en ligne. Design moderne, performances optimales et SEO sur mesure.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen bg-black text-zinc-50 flex flex-col selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}