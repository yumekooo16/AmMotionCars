import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";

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
    name: "Portfolio AM Motion Cars",
    description:
      "Galerie de la flotte AM Motion Cars à Paris : véhicules avec chauffeur, SUV et sportives.",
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
    <div className="bg-[#050505]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />

      <div className="sr-only">
        <h2>Portfolio conciergerie automobile Paris</h2>
        <p>
          AM Motion Cars présente son portfolio de véhicules premium à Paris :
          berlines avec chauffeur privé, SUV de prestige et sportives.
          Conciergerie automobile, transferts VIP et location voiture luxe
          en Île-de-France.
        </p>
      </div>

      <section className="relative w-full h-screen overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/image/ManRS6.jpeg"
            alt="Portfolio AM Motion Cars — Flotte de prestige Paris"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
            quality={85}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-8 md:px-14 pb-14 md:pb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/40 mb-4">
              Conciergerie automobile · Paris
            </p>
            <h1 className="text-[11vw] md:text-[8vw] lg:text-[6.5vw] font-light leading-none tracking-tight text-white">
              Portfolio
            </h1>
          </div>
          <Link
            href="/contact"
            className="btn-primary self-start md:self-auto shrink-0 text-[11px] tracking-[0.2em] uppercase"
          >
            Réserver
          </Link>
        </div>
      </section>

      <PortfolioGallery />

      <section className="px-8 md:px-14 py-20 md:py-28 border-t border-white/8">
        <div className="max-w-3xl">
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-4">
            Sur mesure
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-white mb-5 leading-tight">
            Une flotte adaptée à chaque mission
          </h2>
          <p className="text-sm font-light text-white/45 leading-relaxed mb-8 max-w-2xl">
            Chauffeur privé, SUV ou sportive : chaque catégorie répond à un usage précis.
            Contactez-nous pour composer la prestation adaptée à votre agenda.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/tarifs"
              className="btn-secondary text-[11px] tracking-[0.2em] uppercase"
            >
              Notre flotte
            </Link>
            <Link
              href="/contact"
              className="btn-primary text-[11px] tracking-[0.2em] uppercase"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
