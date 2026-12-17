import { defaultOgImage } from "../seo";

export const metadata = {
  title: "AM Motion Cars — Portfolio",
  description:
    "Production photo automobile à Paris : 18 shootings — chauffeur, SUV et sport. Portfolio AM Motion Cars.",
  keywords: [
    "portfolio AM Motion Cars",
    "production photo automobile Paris",
    "shooting voiture luxe Paris",
    "chauffeur SUV sport portfolio",
  ],
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  alternates: { canonical: "/portfolio" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "AM Motion Cars",
    title: "AM Motion Cars — Portfolio",
    description:
      "Production photo automobile · 18 shootings · Paris — chauffeur, SUV et sport.",
    url: "/portfolio",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "AM Motion Cars — Portfolio",
    description:
      "Production photo automobile · 18 shootings · Paris.",
    images: [defaultOgImage.url],
  },
};

export default function PortfolioLayout({ children }) {
  return children;
}
