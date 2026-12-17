'use client';

import { useEffect, useMemo, useState } from "react";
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

function VehicleSection({ vehicle }) {
  const slots = Array.from({ length: vehicle.photoCount }, (_, index) => index);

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

      <div className="columns-2 md:columns-3 gap-2 md:gap-3 max-w-6xl mx-auto">
        {slots.map((index) => (
          <PlaceholderSlot
            key={`${vehicle.id}-${index}`}
            index={index}
            total={vehicle.photoCount}
            vehicleName={vehicle.name}
          />
        ))}
      </div>
    </section>
  );
}

export default function PortfolioGallery() {
  const [activeFilter, setActiveFilter] = useState("tout");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("amc-cat2");
      if (saved && FILTERS.some((filter) => filter.id === saved)) {
        setActiveFilter(saved);
      }
    } catch {
      // ignore storage errors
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
      // ignore storage errors
    }
    const bar = document.getElementById("portfolio-filters");
    bar?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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
          {filteredVehicles.reduce((sum, vehicle) => sum + vehicle.photoCount, 0)} photos
          {activeFilter === "tout" && (
            <>
              {" · "}
              {PORTFOLIO_SHOOTING_COUNT}/{PORTFOLIO_PHOTO_COUNT} au total
            </>
          )}
        </p>
      </div>

      <div className="pt-6 pb-10">
        {filteredVehicles.length > 0 ? (
          filteredVehicles.map((vehicle) => (
            <VehicleSection key={vehicle.id} vehicle={vehicle} />
          ))
        ) : (
          <div className="px-8 py-20 text-center">
            <p className="text-sm font-light text-white/35 tracking-wide">
              Aucun shooting dans cette catégorie pour le moment.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
