'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  FILTERS,
  PORTFOLIO_PHOTO_COUNT,
  PORTFOLIO_SHOOTING_COUNT,
  PORTFOLIO_VEHICLES,
} from "./portfolioData";

const HEADER_OFFSET = 64;
const TILE_GAP = 10;
const TARGET_ROW_HEIGHT = 300;
const MAX_ROW_HEIGHT = 400;
const MAX_PHOTOS_PER_ROW_DESKTOP = 4;
const MAX_PHOTOS_PER_ROW_MOBILE = 2;

function readStoredFilter() {
  try {
    const saved = window.localStorage.getItem("amc-cat2");
    if (saved && FILTERS.some((filter) => filter.id === saved)) return saved;
  } catch {
    // ignore
  }
  return "tout";
}

/** Rangées justifiées : chaque ligne occupe 100% de la largeur, aucun trou. */
function buildJustifiedRows(
  photos,
  containerWidth,
  gap,
  targetHeight,
  maxHeight,
  maxPerRow
) {
  if (!photos.length || containerWidth <= 0) return [];

  const aspectOf = (photo) => photo.width / photo.height;
  const rawRows = [];
  let current = [];

  photos.forEach((photo, index) => {
    const next = [...current, { photo, index }];
    const sumAspect = next.reduce((sum, item) => sum + aspectOf(item.photo), 0);
    const gapsTotal = gap * (next.length - 1);
    const rowHeightAtTarget = (containerWidth - gapsTotal) / sumAspect;
    const tooMany = next.length > maxPerRow;
    const tooShort = current.length > 0 && rowHeightAtTarget < targetHeight * 0.85;
    if (tooMany || tooShort) {
      rawRows.push(current);
      current = [{ photo, index }];
    } else {
      current = next;
    }
  });
  if (current.length) rawRows.push(current);

  // Evite une dernière photo seule en bandeau trop cropé.
  if (rawRows.length >= 2 && rawRows[rawRows.length - 1].length === 1) {
    const orphan = rawRows.pop()[0];
    rawRows[rawRows.length - 1].push(orphan);
  }

  return rawRows.map((row) => {
    const aspects = row.map((item) => aspectOf(item.photo));
    const sumAspect = aspects.reduce((sum, value) => sum + value, 0);
    const gapsTotal = gap * (row.length - 1);
    const available = containerWidth - gapsTotal;
    let rowHeight = available / sumAspect;
    if (rowHeight > maxHeight) rowHeight = maxHeight;
    if (rowHeight < targetHeight * 0.72) rowHeight = targetHeight * 0.72;
    const widths = aspects.map((aspect) => aspect * rowHeight);
    const widthSum = widths.reduce((sum, value) => sum + value, 0);
    const fix = available / widthSum;
    return row.map((item, i) => ({
      ...item,
      displayWidth: widths[i] * fix,
      displayHeight: rowHeight,
    }));
  });
}

function protectImageEvent(event) {
  event.preventDefault();
}

function PortfolioPhoto({
  photo,
  vehicleName,
  index,
  onOpen,
  displayWidth,
  displayHeight,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      onContextMenu={protectImageEvent}
      className="group relative overflow-hidden bg-[#1a1a1e] text-left shrink-0 select-none"
      style={{ width: displayWidth, height: displayHeight }}
      aria-label={`${vehicleName}, photo ${index + 1}`}
    >
      {!loaded && (
        <span
          className="absolute inset-0 animate-pulse"
          style={{
            background:
              "linear-gradient(160deg, #222226 0%, #141416 45%, #1c1c20 100%)",
          }}
          aria-hidden="true"
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={`${vehicleName}, photo ${index + 1}`}
        draggable={false}
        onDragStart={protectImageEvent}
        onContextMenu={protectImageEvent}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        onLoad={() => setLoaded(true)}
      />
      <span
        className="absolute inset-0 z-[1]"
        aria-hidden="true"
        onContextMenu={protectImageEvent}
        onDragStart={protectImageEvent}
      />
    </button>
  );
}

function PhotoGrid({ vehicle, onOpen }) {
  const photos = vehicle.photos;
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const node = containerRef.current;
    if (!node) return undefined;
    const update = () => {
      const next = Math.round(node.getBoundingClientRect().width);
      setWidth((prev) => (prev === next ? prev : next));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  const isMobile = width > 0 && width < 640;
  const targetHeight = isMobile ? 220 : TARGET_ROW_HEIGHT;
  const maxHeight = isMobile ? 300 : MAX_ROW_HEIGHT;
  const maxPerRow = isMobile ? MAX_PHOTOS_PER_ROW_MOBILE : MAX_PHOTOS_PER_ROW_DESKTOP;

  const rows = useMemo(
    () =>
      buildJustifiedRows(
        photos,
        width,
        TILE_GAP,
        targetHeight,
        maxHeight,
        maxPerRow
      ),
    [photos, width, targetHeight, maxHeight, maxPerRow]
  );

  if (!photos.length) return null;

  return (
    <div ref={containerRef} className="max-w-6xl mx-auto">
      {width > 0 ? (
        <div className="flex flex-col" style={{ gap: TILE_GAP }}>
          {rows.map((row) => (
            <div
              key={row.map((item) => item.photo.src).join("-")}
              className="flex w-full"
              style={{ gap: TILE_GAP, height: row[0]?.displayHeight }}
            >
              {row.map(({ photo, index, displayWidth, displayHeight }) => (
                <PortfolioPhoto
                  key={photo.src}
                  photo={photo}
                  vehicleName={vehicle.name}
                  index={index}
                  displayWidth={displayWidth}
                  displayHeight={displayHeight}
                  onOpen={(photoIndex) => onOpen(vehicle, photoIndex)}
                />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="h-40 bg-[#0c0c0e]" aria-hidden="true" />
      )}
    </div>
  );
}

function Lightbox({ vehicle, index, onClose, onPrev, onNext }) {
  const [loaded, setLoaded] = useState(false);
  const src = vehicle.photos[index]?.src;
  const photo = vehicle.photos[index];

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onPrev, onNext]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-black flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Photo en plein écran"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 z-10 text-white/80 hover:text-white text-2xl leading-none"
        aria-label="Fermer"
      >
        ×
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white/85 hover:text-white text-2xl"
        aria-label="Photo précédente"
      >
        ‹
      </button>

      <div
        className="flex-1 flex items-center justify-center px-14 md:px-20 pt-16 pb-20 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex items-center justify-center min-h-[40vh] w-full">
          {!loaded && (
            <span
              className="absolute inset-0 m-auto h-24 w-24 rounded-full border border-white/15 border-t-white/50 animate-spin"
              aria-hidden="true"
            />
          )}
          <div className="relative max-h-[78vh] max-w-[92vw]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={src}
              src={src}
              alt={`${vehicle.name}, photo ${index + 1}`}
              width={photo.width}
              height={photo.height}
              draggable={false}
              onDragStart={protectImageEvent}
              onContextMenu={protectImageEvent}
              className={`max-h-[78vh] max-w-[92vw] w-auto h-auto object-contain select-none transition-opacity duration-200 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setLoaded(true)}
            />
            <span
              className="absolute inset-0 z-[1]"
              aria-hidden="true"
              onContextMenu={protectImageEvent}
              onDragStart={protectImageEvent}
            />
          </div>
        </div>
      </div>

      <p className="absolute bottom-6 left-0 right-0 text-center text-[11px] tracking-[0.2em] uppercase text-white/55 pointer-events-none">
        {vehicle.name} · {index + 1} / {vehicle.photos.length}
      </p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white/85 hover:text-white text-2xl"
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
  const [activeFilter, setActiveFilter] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  useLayoutEffect(() => {
    setActiveFilter(readStoredFilter());
  }, []);

  useEffect(() => {
    const block = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest("img, [data-photo-protect]")) {
        event.preventDefault();
      }
    };
    const blockKeys = (event) => {
      const key = event.key?.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && (key === "s" || key === "u")) {
        event.preventDefault();
      }
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    document.addEventListener("keydown", blockKeys);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
      document.removeEventListener("keydown", blockKeys);
    };
  }, []);

  const filteredVehicles = useMemo(() => {
    if (!activeFilter || activeFilter === "tout") return PORTFOLIO_VEHICLES;
    return PORTFOLIO_VEHICLES.filter((vehicle) => vehicle.category === activeFilter);
  }, [activeFilter]);

  const getGalleryTop = useCallback(() => {
    const el = document.getElementById("portfolio-gallery-top");
    if (!el) return 0;
    return Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
    );
  }, []);

  const handleFilter = (filterId) => {
    // Remonter avant de raccourcir la page pour éviter un flash du footer.
    window.scrollTo({ top: getGalleryTop(), behavior: "auto" });
    flushSync(() => {
      setActiveFilter(filterId);
    });
    try {
      window.localStorage.setItem("amc-cat2", filterId);
    } catch {
      // ignore
    }
    window.scrollTo({ top: getGalleryTop(), behavior: "auto" });
  };

  const openLightbox = (vehicle, index) => {
    if (!vehicle.photos.length) return;
    setLightbox({ vehicleId: vehicle.id, index });
  };

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const lightboxVehicle = lightbox
    ? PORTFOLIO_VEHICLES.find((v) => v.id === lightbox.vehicleId)
    : null;

  const goPrev = useCallback(() => {
    setLightbox((current) => {
      if (!current) return current;
      const vehicle = PORTFOLIO_VEHICLES.find((v) => v.id === current.vehicleId);
      if (!vehicle?.photos.length) return current;
      return {
        ...current,
        index: (current.index - 1 + vehicle.photos.length) % vehicle.photos.length,
      };
    });
  }, []);

  const goNext = useCallback(() => {
    setLightbox((current) => {
      if (!current) return current;
      const vehicle = PORTFOLIO_VEHICLES.find((v) => v.id === current.vehicleId);
      if (!vehicle?.photos.length) return current;
      return {
        ...current,
        index: (current.index + 1) % vehicle.photos.length,
      };
    });
  }, []);

  const filterReady = activeFilter !== null;
  const displayFilter = activeFilter ?? "tout";

  return (
    <section className="border-t border-white/8 select-none" data-photo-protect>
      <div id="portfolio-gallery-top" className="h-0 w-full" aria-hidden="true" />
      <div
        id="portfolio-filters"
        className="sticky top-16 z-20 border-b border-white/8 backdrop-blur-md"
        style={{ background: "rgba(5,5,5,0.94)" }}
      >
        <div
          className="flex flex-wrap items-center justify-center gap-2 md:gap-4 px-4 py-4"
          role="tablist"
          aria-label="Filtrer le portfolio"
        >
          {FILTERS.map((filter) => {
            const isActive = filterReady && displayFilter === filter.id;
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

      <div
        className={`px-4 md:px-8 pt-8 pb-4 text-center transition-opacity duration-200 ${
          filterReady ? "opacity-100" : "opacity-0"
        }`}
      >
        <p className="text-[10px] tracking-[0.2em] uppercase text-white/25 tabular-nums">
          {filteredVehicles.length} shooting{filteredVehicles.length > 1 ? "s" : ""}
          {" · "}
          {filteredVehicles.reduce((sum, vehicle) => sum + vehicle.photos.length, 0)} photos
          {displayFilter === "tout" && (
            <>
              {" · "}
              {PORTFOLIO_SHOOTING_COUNT} séries / {PORTFOLIO_PHOTO_COUNT} photos chargées
            </>
          )}
        </p>
      </div>

      <div
        className={`pt-6 pb-10 transition-opacity duration-200 ${
          filterReady ? "opacity-100" : "opacity-0"
        }`}
      >
        {filterReady &&
          filteredVehicles.map((vehicle) => (
            <VehicleSection key={vehicle.id} vehicle={vehicle} onOpen={openLightbox} />
          ))}
      </div>

      {lightboxVehicle && (
        <Lightbox
          vehicle={lightboxVehicle}
          index={lightbox.index}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </section>
  );
}
