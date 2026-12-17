import { defaultOgImage } from "../seo";

export const metadata = {
  title: "Portfolio — Flotte chauffeur, SUV et sport Paris",
  description:
    "Découvrez le portfolio AM Motion Cars : véhicules avec chauffeur, SUV de prestige et sportives à Paris. Galerie de notre flotte premium.",
  keywords: [
    "portfolio AM Motion Cars",
    "flotte véhicule luxe Paris",
    "chauffeur privé Paris portfolio",
    "SUV luxe Paris",
    "voiture sport location Paris",
    "galerie conciergerie automobile Paris",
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
    title: "Portfolio | AM Motion Cars Paris",
    description:
      "Galerie de notre flotte : chauffeur, SUV et sport — conciergerie automobile premium à Paris.",
    url: "/portfolio",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio | AM Motion Cars Paris",
    description:
      "Chauffeur, SUV et sport — portfolio de la flotte AM Motion Cars à Paris.",
    images: [defaultOgImage.url],
  },
};

export default function PortfolioLayout({ children }) {
  return children;
}
