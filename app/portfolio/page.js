import Image from "next/image";
import dynamic from "next/dynamic";
import ProtectPortfolio from "@/components/Portfolio/ProtectPortfolio";

const PortfolioGallery = dynamic(
  () => import("@/components/Portfolio/PortfolioGallery"),
  {
    loading: () => <div className="h-96 bg-[#050505]" />,
    ssr: true,
  }
);

export default function PortfolioPage() {
  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "AM Motion Cars — Portfolio",
    description:
      "Production photo automobile à Paris : 18 shootings, chauffeur, SUV et sport — AM Motion Cars.",
    url: "https://www.ammotioncars.com/portfolio",
    about: {
      "@type": "Organization",
      name: "AM Motion Cars",
      url: "https://www.ammotioncars.com",
    },
    hasPart: [
      { "@type": "ItemList", name: "Chauffeur" },
      { "@type": "ItemList", name: "SUV" },
      { "@type": "ItemList", name: "Sport" },
    ],
  };

  return (
    <ProtectPortfolio>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />

      <div className="sr-only">
        <h2>Portfolio production photo automobile Paris</h2>
        <p>
          AM Motion Cars — production photo automobile et conciergerie.
          18 shootings à Paris : chauffeur, SUV et sport.
        </p>
      </div>

      <section className="relative w-full h-screen overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/image/ManRS6.jpeg"
            alt="Audi RS6 Avant — portfolio AM Motion Cars"
            fill
            className="object-cover object-center opacity-85"
            priority
            sizes="100vw"
            quality={85}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-end px-8 pb-16 md:pb-24 text-center">
          <p className="text-[10px] tracking-[0.35em] uppercase text-white/45 mb-5">
            AM Motion Cars
          </p>
          <h1 className="text-[14vw] md:text-[9vw] lg:text-[6.5vw] font-light leading-none tracking-tight text-white mb-6">
            Portfolio
          </h1>
          <p className="text-sm font-light text-white/45 tracking-wide">
            Production photo automobile · 18 shootings · Paris
          </p>
        </div>
      </section>

      <PortfolioGallery />
    </ProtectPortfolio>
  );
}
