import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { QuoteProvider } from "@/context/QuoteContext";
import { QuoteDrawer } from "@/components/QuoteDrawer";
import { CatalogModalProvider } from "@/components/CatalogModalProvider";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "KYIE Power Tools | Factory Direct OEM/ODM Manufacturer for European & Global Markets",
    template: "%s",
  },
  description:
    "Yongkang Kangye Import and Export Co., Ltd. (Zhejiang Relentless Sea Tool Co., Ltd.) — GS/CE/EMC certified OEM/ODM power tools factory in China. Angle grinders, drywall sanders, multifunction sanders, oscillating tools & 20V garden tools. MOQ 500 pcs, FOB Ningbo Port.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  keywords: [
    "OEM power tools China",
    "GS CE EMC power tools manufacturer",
    "Yongkang power tools factory",
    "angle grinder OEM supplier",
    "drywall sander wholesale Europe",
    "KYIE power tools",
    "private label power tools DIY chain",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: "KYIE Professional Power Tools",
    title:
      "KYIE Power Tools | Factory Direct OEM/ODM Manufacturer for European & Global Markets",
    description:
      "GS/CE/EMC certified OEM/ODM power tools direct from Yongkang factory. MOQ 500 pcs, 60–90 days lead time, FOB Ningbo Port.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased">
        <CatalogModalProvider>
          <QuoteProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppFloat />
            <QuoteDrawer />
          </QuoteProvider>
        </CatalogModalProvider>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "znmqcdustw");`}
        </Script>
      </body>
    </html>
  );
}
