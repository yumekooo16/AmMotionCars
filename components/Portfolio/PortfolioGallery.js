'use client';

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  FILTERS,
  PORTFOLIO_PHOTO_COUNT,
  PORTFOLIO_SHOOTING_COUNT,
  PORTFOLIO_VEHICLES,
} from "./portfolioData";

function PlaceholderSlot({ index, total, vehicleName }) {
  return (
    <div
      className="relative overflow-hidden bg-[#0c0c0e] break-inside-avoid mb-2 md:mb-3"
      style={{ aspectRatio: index % 3 === 0 ? "3/4" : "4/3" }}
      aria-label={`${vehicleName}, photo ${index + 1}`}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(201,178,139,0.1), transparent 55%), linear-gradient(160deg, #101012 0%, #080809 100%)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center">
        <span className="text-[9px] tracking-[0.3em] uppercase text-white/20">
          Photo à venir
        </span>
        <span className="text-[10px] font-light tracking-wide text-white/30 tabular-nums">
          {index + 1} / {total}
        </span>
      </div>
    </div>
  );
}

function PhotoGrid({ vehicle, onOpen }) {
  if (!vehicle.photos.length) {
    return (
      <div className="max-w-xl mx-auto">
        <PlaceholderSlot index={0} total={1} vehicleName={vehicle.name} />
      </div>
    );
  }

  return (
    <div className="columns-2 md:columns-3 gap-2 md:gap-3 max-w-6xl mx-auto">
      {vehicle.photos.map((src, index) => (
        <button
          key={src}
          type="button"
          onClick={() => onOpen(vehicle, index)}
          className="group relative block w-full break-inside-avoid mb-2 md:mb-3 overflow-hidden bg-[#0c0c0e] text-left"
          aria-label={`${vehicle.name}, photo ${index + 1}`}
        >
          <Image
            src={src}
            alt={`${vehicle.name}, photo ${index + 1}`}
            width={800}
            height={1200}
            className="w-full h-auto object-cover transition-opacity duration-500 group-hover:opacity-80"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </button>
      ))}
    </div>
  );
}

function Lightbox({ vehicle, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onPrev, onNext]);

  if (!vehicle) return null;
  const src = vehicle.photos[index];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Photo en plein écran"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 text-white/70 hover:text-white text-2xl"
        aria-label="Fermer"
      >
        ×
      </button>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-3 md:left-6 text-white/50 hover:text-white text-3xl px-2"
        aria-label="Photo précédente"
      >
        ‹
      </button>
      <div className="max-w-[92vw] max-h-[88vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <Image
          src={src}
          alt={`${vehicle.name}, photo ${index + 1}`}
          width={1600}
          height={1600}
          className="max-h-[80vh] w-auto h-auto object-contain"
          sizes="92vw"
          priority
        />
        <p className="mt-4 text-[11px] tracking-[0.2em] uppercase text-white/45">
          {vehicle.name} · {index + 1} / {vehicle.photos.length}
        </p>
      </div>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-3 md:right-6 text-white/50 hover:text-white text-3xl px-2"
        aria-label="Photo suivante"
      >
        ›
      </button>
    </div>
  );
}

function VehicleSection({ vehicle, onOpen }) {
  return (
    <section id={vehicle.id} className="scroll-mt-28 px-4 md:px-8 mb-16 md:mb-24">
      <div className="text-center mb-8 md:mb-10">
        <h3 className="text-2xl md:text-4xl font-light text-white tracking-wide mb-3">
          {vehicle.name}
        </h3>
        <p className="text-sm font-light text-white/40 tracking-wide">
          {vehicle.description}
        </p>
      </div>
      <PhotoGrid vehicle={vehicle} onOpen={onOpen} />
    </section>
  );
}

export default function PortfolioGallery() {
  const [activeFilter, setActiveFilter] = useState("tout");
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("amc-cat2");
      if (saved && FILTERS.some((filter) => filter.id === saved)) {
        setActiveFilter(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const filteredVehicles = useMemo(() => {
    if (activeFilter === "tout") return PORTFOLIO_VEHICLES;
    return PORTFOLIO_VEHICLES.filter((vehicle) => vehicle.category === activeFilter);
  }, [activeFilter]);

  const handleFilter = (filterId) => {
    setActiveFilter(filterId);
    try {
      window.localStorage.setItem("amc-cat2", filterId);
    } catch {
      // ignore
    }
    document.getElementById("portfolio-filters")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const openLightbox = (vehicle, index) => {
    if (!vehicle.photos.length) return;
    setLightbox({ vehicleId: vehicle.id, index });
  };

  const lightboxVehicle = lightbox
    ? PORTFOLIO_VEHICLES.find((v) => v.id === lightbox.vehicleId)
    : null;

  return (
    <section className="border-t border-white/8">
      <div
        id="portfolio-filters"
        className="sticky top-16 z-20 border-b border-white/8 backdrop-blur-md"
        style={{ background: "rgba(5,5,5,0.88)" }}
      >
        <div
          className="flex flex-wrap items-center justify-center gap-2 md:gap-4 px-4 py-4"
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
                onClick={() => handleFilter(filter.id)}
                className={`px-3 py-2 text-[10px] md:text-[11px] tracking-[0.25em] uppercase transition-colors duration-300 ${
                  isActive
                    ? "text-white border-b border-white"
                    : "text-white/40 hover:text-white/70 border-b border-transparent"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 md:px-8 pt-8 pb-4 text-center">
        <p className="text-[10px] tracking-[0.2em] uppercase text-white/25 tabular-nums">
          {filteredVehicles.length} shooting{filteredVehicles.length > 1 ? "s" : ""}
          {" · "}
          {filteredVehicles.reduce((sum, vehicle) => sum + vehicle.photos.length, 0)} photos
          {activeFilter === "tout" && (
            <>
              {" · "}
              {PORTFOLIO_SHOOTING_COUNT} séries / {PORTFOLIO_PHOTO_COUNT} photos chargées
            </>
          )}
        </p>
      </div>

      <div className="pt-6 pb-10">
        {filteredVehicles.map((vehicle) => (
          <VehicleSection key={vehicle.id} vehicle={vehicle} onOpen={openLightbox} />
        ))}
      </div>

      {lightboxVehicle && (
        <Lightbox
          vehicle={lightboxVehicle}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onPrev={() =>
            setLightbox((current) => ({
              ...current,
              index:
                (current.index - 1 + lightboxVehicle.photos.length) %
                lightboxVehicle.photos.length,
            }))
          }
          onNext={() =>
            setLightbox((current) => ({
              ...current,
              index: (current.index + 1) % lightboxVehicle.photos.length,
            }))
          }
        />
      )}
    </section>
  );
}
