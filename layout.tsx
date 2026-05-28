import type { Metadata } from "next";
import { Sora, Chakra_Petch } from "next/font/google";
import { AuthProvider } from "@/components/layout/session-provider";
import "./globals.css";

// Design system fontları (preview.html-dəki kimi)
const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const chakra = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AutoChina AI — Çin avtomobil ehtiyat hissələri",
    template: "%s | AutoChina AI",
  },
  description:
    "AI köməkçisi ilə Chery, BYD, Geely, Haval və digər Çin avtomobilləri üçün orijinal ehtiyat hissələrini tapın. Azərbaycanın ən ağıllı marketplace-i.",
  keywords: ["Çin avtomobil hissələri", "Chery", "BYD", "Geely", "Haval", "ehtiyat hissələri", "Azərbaycan"],
  openGraph: {
    title: "AutoChina AI",
    description: "AI-powered Çin avtomobil hissələri marketplace",
    type: "website",
    locale: "az_AZ",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az" className={`${sora.variable} ${chakra.variable}`}>
      <body className="font-body antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
