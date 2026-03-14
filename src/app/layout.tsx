import type { Metadata } from "next";
import { Exo } from "next/font/google";
import "./globals.css";
import EmergencyBanner from "@/components/EmergencyBanner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PulsingCallButton from "@/components/PulsingCallButton";
import MobileCallBar from "@/components/MobileCallBar";

const exo = Exo({
  variable: "--font-exo",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Fix-It Right Plumbing | Professional Plumbing Services Melbourne, Geelong & Canberra",
  description: "Professional plumbing services in Melbourne, Geelong & Canberra. 24/7 emergency plumbing, blocked drains, hot water systems, leak detection. 3,384+ reviews, 4.9-star rating. $0 call-out fee.",
  keywords: "plumber, plumbing, Melbourne, Geelong, Canberra, emergency plumber, blocked drains, hot water, leak detection, gas fitting",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${exo.variable} font-sans antialiased`} suppressHydrationWarning>
        <EmergencyBanner />
        <Header />
        <main className="pb-20 lg:pb-0">{children}</main>
        <Footer />
        <PulsingCallButton />
        <MobileCallBar />
      </body>
    </html>
  );
}
