import type { Metadata, Viewport } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandSearchModal } from "@/components/CommandSearchModal";
import { PlanDetailModal } from "@/components/PlanDetailModal";
import { getSiteUrl } from "@/lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#007abc",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "MetLife Egypt | Insurance & Financial Services",
    template: "%s",
  },
  description:
    "Explore MetLife Egypt life insurance, unit-linked savings & investment plans (Indexa, IWB, Super Saver), employee benefits, 3,227+ approved medical providers, and online claims tools.",
  applicationName: "MetLife Egypt",
  keywords: [
    "MetLife Egypt",
    "ميت لايف مصر",
    "Life Insurance Egypt",
    "تأمين الحياة مصر",
    "Indexa",
    "IWB",
    "Employee Benefits Egypt",
    "Medical Network Egypt",
    "OneShield",
  ],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    siteName: "MetLife Egypt | ميت لايف مصر",
    locale: "en_EG",
    alternateLocale: ["ar_EG"],
    title: "MetLife Egypt | Insurance & Financial Services",
    description:
      "Life insurance, unit-linked wealth & savings, medical network locator, claims tracker, and corporate benefits across Egypt.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "MetLife Egypt — Insurance, Savings & Employee Benefits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MetLife Egypt | Insurance & Financial Services",
    description:
      "Life insurance, unit-linked wealth & savings, medical network locator, claims tracker, and corporate benefits across Egypt.",
    images: ["/twitter-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${plusJakarta.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-ink">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CommandSearchModal />
          <PlanDetailModal />
        </Providers>
      </body>
    </html>
  );
}
