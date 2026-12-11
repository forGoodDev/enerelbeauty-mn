import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import type { ReactNode } from "react";
import { StoreProvider } from "@/context/StoreContext";
import { ScrollBar } from "@/components/ScrollBar";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { DemoCheckoutModal } from "@/components/DemoCheckoutModal";
import { BeautyAdvisorWidget } from "@/components/BeautyAdvisorWidget";
import { STORE } from "@/lib/store";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${STORE.name} — Seoul Clean K-Beauty Atelier · Since 2019`,
    template: `%s | ${STORE.name}`,
  },
  description: `${STORE.taglineMn} ${STORE.address} · Утас: ${STORE.phone}.`,
  openGraph: {
    title: STORE.name,
    description: STORE.tagline,
    images: [{ url: STORE.campaignAestura }],
    type: "website",
  },
};

const THEME_INIT = `
(function() {
  try {
    var saved = localStorage.getItem('enerelbeauty-theme');
    var mode = (saved === 'day' || saved === 'night')
      ? saved
      : (new Date().getHours() >= 6 && new Date().getHours() < 19 ? 'day' : 'night');
    document.documentElement.dataset.theme = mode;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mn" className={playfair.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body>
        <StoreProvider>
          <ScrollBar />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <CartDrawer />
          <QuickViewModal />
          <DemoCheckoutModal />
          <BeautyAdvisorWidget />
        </StoreProvider>
      </body>
    </html>
  );
}
