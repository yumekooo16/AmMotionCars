'use client';

import { useMemo, useState } from "react";
import Link from "next/link";

const FILTERS = [
  { id: "tous", label: "Tous" },
  { id: "chauffeur", label: "Chauffeur" },
  { id: "suv", label: "SUV" },
  { id: "sport", label: "Sport" },
];

const MARQUES = [
  { id: "mercedes", nom: "Mercedes" },
  { id: "audi", nom: "Audi" },
  { id: "bmw", nom: "BMW" },
  { id: "porsche", nom: "Porsche" },
  { id: "volkswagen", nom: "Volkswagen" },
];

const PORTFOLIO_ITEMS = [
  // Chauffeur
  {
    id: "classe-s",
    title: "Classe S",
    marque: "mercedes",
    category: "chauffeur",
    categoryLabel: "Chauffeur",
    description: "Berline de représentation pour transferts VIP et missions discrètes.",
  },
  {
    id: "maybach",
    title: "Maybach",
    marque: "mercedes",
    category: "chauffeur",
    categoryLabel: "Chauffeur",
    description: "Confort absolu pour les trajets corporate et aéroportuaires.",
  },
  {
    id: "a8",
    title: "A8",
    marque: "audi",
    category: "chauffeur",
    categoryLabel: "Chauffeur",
    description: "Berline premium pour une présence discrète et soignée.",
  },
  {
    id: "serie-7",
    title: "Série 7",
    marque: "bmw",
    category: "chauffeur",
    categoryLabel: "Chauffeur",
    description: "Élégance contemporaine pour une présence maîtrisée en ville.",
  },
  // SUV
  {
    id: "g63",
    title: "G63 AMG",
    marque: "mercedes",
    category: "suv",
    categoryLabel: "SUV",
    description: "SUV iconique, stature affirmée pour événements et déplacements premium.",
  },
  {
    id: "gle63",
    title: "GLE 63 AMG",
    marque: "mercedes",
    category: "suv",
    categoryLabel: "SUV",
    description: "SUV de performance pour un usage urbain et périurbain.",
  },
  {
    id: "rsq8",
    title: "RS Q8",
    marque: "audi",
    category: "suv",
    categoryLabel: "SUV",
    description: "Puissance et stature pour une présence haute gamme.",
  },
  {
    id: "x5m",
    title: "X5 M",
    marque: "bmw",
    category: "suv",
    categoryLabel: "SUV",
    description: "Polyvalence sportive pour un usage urbain et périurbain.",
  },
  {
    id: "cayenne",
    title: "Cayenne",
    marque: "porsche",
    category: "suv",
    categoryLabel: "SUV",
    description: "SUV sportif, signature Porsche pour une allure affirmée.",
  },
  {
    id: "touareg",
    title: "Touareg",
    marque: "volkswagen",
    category: "suv",
    categoryLabel: "SUV",
    description: "SUV premium, confort et présence pour les trajets longue distance.",
  },
  // Sport
  {
    id: "a45s",
    title: "A45 S",
    marque: "mercedes",
    category: "sport",
    categoryLabel: "Sport",
    description: "Compacte extrême, design affûté et sensations immédiates.",
  },
  {
    id: "c63",
    title: "C63 AMG",
    marque: "mercedes",
    category: "sport",
    categoryLabel: "Sport",
    description: "Berline sportive radicale pour une présence affirmée.",
  },
  {
    id: "rs6",
    title: "RS6 Performance",
    marque: "audi",
    category: "sport",
    categoryLabel: "Sport",
    description: "Break de performance pour une allure discrète et radicale.",
  },
  {
    id: "rs3",
    title: "RS3",
    marque: "audi",
    category: "sport",
    categoryLabel: "Sport",
    description: "Compacte sportive dans sa forme la plus aboutie.",
  },
  {
    id: "m3",
    title: "M3 Competition",
    marque: "bmw",
    category: "sport",
    categoryLabel: "Sport",
    description: "Berline sportive, précision et caractère M.",
  },
  {
    id: "911",
    title: "911",
    marque: "porsche",
    category: "sport",
    categoryLabel: "Sport",
    description: "Icône sportive pour les sorties d'exception.",
  },
  {
    id: "golf-8r",
    title: "Golf 8R",
    marque: "volkswagen",
    category: "sport",
    categoryLabel: "Sport",
    description: "Compacte iconique dans sa version la plus radicale.",
  },
];

function PlaceholderMedia({ title }) {
  return (
    <div
      className="relative overflow-hidden bg-[#0c0c0e]"
      style={{ aspectRatio: "4/3" }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(201,178,139,0.12), transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(255,255,255,0.04), transparent 50%), linear-gradient(160deg, #101012 0%, #080809 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="text-[9px] tracking-[0.35em] uppercase text-white/25">
          Photo à venir
        </span>
        <span className="text-sm font-light tracking-wide text-white/45">{title}</span>
      </div>
    </div>
  );
}

function BrandSection({ marque, items }) {
  if (items.length === 0) return null;

  return (
    <div className="scroll-mt-20 mb-4 md:mb-8">
      <div className="px-8 md:px-14 flex items-baseline gap-4 mt-10 mb-8 pb-4 border-b border-white/8">
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/25">Marque</span>
        <h3 className="text-2xl font-light text-white tracking-wide">{marque.nom}</h3>
        <span className="text-[10px] tracking-[0.2em] uppercase text-white/20 ml-auto tabular-nums">
          {items.length} véhicule{items.length > 1 ? "s" : ""}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/8 border-t border-white/8">
        {items.map((item) => (
          <article
            key={item.id}
            className="group bg-[#050505] border-b border-white/8 sm:border-b-0"
          >
            <PlaceholderMedia title={`${marque.nom} ${item.title}`} />
            <div className="px-6 md:px-8 py-7 flex flex-col gap-3 border-t border-white/8">
              <span className="text-[9px] tracking-[0.3em] uppercase text-white/30">
                {item.categoryLabel}
              </span>
              <h4 className="text-base font-light text-white tracking-wide">
                {marque.nom} {item.title}
              </h4>
              <p className="text-sm font-light text-white/40 leading-relaxed">
                {item.description}
              </p>
              <Link
                href="/contact"
                className="mt-2 text-[10px] tracking-[0.25em] uppercase text-white/30 group-hover:text-white/70 transition-colors border-b border-white/10 group-hover:border-white/30 pb-[2px] w-fit"
              >
                Réserver
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function PortfolioGallery() {
  const [activeFilter, setActiveFilter] = useState("tous");

  const filteredItems = useMemo(() => {
    if (activeFilter === "tous") return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const brandSections = useMemo(() => {
    return MARQUES.map((marque) => ({
      marque,
      items: filteredItems.filter((item) => item.marque === marque.id),
    })).filter((section) => section.items.length > 0);
  }, [filteredItems]);

  return (
    <section className="border-t border-white/8">
      <div className="px-8 md:px-14 pt-16 md:pt-20 pb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 mb-3">
            Galerie
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-white mb-3">
            Notre portfolio
          </h2>
          <p className="text-sm font-light text-white/40 max-w-xl leading-relaxed">
            Sélection de prestations et de véhicules — les visuels seront ajoutés prochainement.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2 md:gap-3"
          role="tablist"
          aria-label="Filtrer le portfolio"
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 text-[10px] tracking-[0.25em] uppercase border transition-colors duration-300 ${
                  isActive
                    ? "border-white/40 text-white bg-white/8"
                    : "border-white/10 text-white/40 hover:text-white hover:border-white/25"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-8 md:px-14 pb-2">
        <p className="text-[10px] tracking-[0.2em] uppercase text-white/25 tabular-nums">
          {filteredItems.length} véhicule{filteredItems.length > 1 ? "s" : ""}
          {brandSections.length > 0 && (
            <>
              {" · "}
              {brandSections.length} marque{brandSections.length > 1 ? "s" : ""}
            </>
          )}
        </p>
      </div>

      {brandSections.length > 0 ? (
        <div className="pb-10">
          {brandSections.map(({ marque, items }) => (
            <BrandSection key={marque.id} marque={marque} items={items} />
          ))}
        </div>
      ) : (
        <div className="px-8 md:px-14 py-20 border-t border-white/8">
          <p className="text-sm font-light text-white/35 tracking-wide">
            Aucun véhicule dans cette catégorie pour le moment.
          </p>
        </div>
      )}
    </section>
  );
}
