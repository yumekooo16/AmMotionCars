import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const PORTFOLIO_SERIES = new Set([
  "vclass",
  "s580",
  "ghost",
  "cullinan",
  "gls",
  "g63",
  "brabus",
  "cayenne",
  "m5",
  "m3",
  "m2",
  "sl63",
  "amggt",
  "rs6",
  "rs3",
  "golfduo",
  "golfr",
  "golfrblue",
]);

const ALLOWED_HOSTS = new Set([
  "ammotioncars.com",
  "www.ammotioncars.com",
  "am-motion-cars.vercel.app",
  "localhost",
  "127.0.0.1",
]);

export function isValidPortfolioPhoto(id, file) {
  return PORTFOLIO_SERIES.has(id) && /^\d{2}\.jpg$/.test(file);
}

function hostAllowed(value) {
  if (!value) return false;
  try {
    const host = new URL(value).hostname.toLowerCase();
    return ALLOWED_HOSTS.has(host) || host.endsWith(".vercel.app");
  } catch {
    return false;
  }
}

/** Autorise l'affichage dans la page, bloque l'ouverture directe et le hotlink. */
export function canServePortfolioPhoto(request) {
  const dest = request.headers.get("sec-fetch-dest");
  const site = request.headers.get("sec-fetch-site");
  const referer = request.headers.get("referer");

  if (site === "cross-site") return false;
  if (dest === "document" || dest === "iframe" || dest === "object" || dest === "embed") {
    return false;
  }
  // Navigateurs modernes : uniquement l'affichage <img> depuis le site.
  if (dest) {
    return dest === "image" && (site === "same-origin" || site === "same-site");
  }
  // Anciens clients sans Sec-Fetch : referer du site uniquement.
  return hostAllowed(referer);
}

function watermarkSvg(width, height) {
  const fontSize = Math.max(16, Math.round(Math.min(width, height) / 22));
  const stepX = Math.round(fontSize * 13);
  const stepY = Math.round(fontSize * 5.5);
  let texts = "";
  for (let y = -height; y < height * 2; y += stepY) {
    for (let x = -width; x < width * 2; x += stepX) {
      texts += `<text x="${x}" y="${y}" fill="rgba(255,255,255,0.18)" font-size="${fontSize}" font-family="Arial, Helvetica, sans-serif" letter-spacing="2">AM MOTION CARS</text>`;
    }
  }
  const corner = Math.max(14, fontSize - 2);
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <g transform="rotate(-28 ${width / 2} ${height / 2})">${texts}</g>
      <text x="${width - 20}" y="${height - 18}" text-anchor="end" fill="rgba(255,255,255,0.42)" font-size="${corner}" font-family="Arial, Helvetica, sans-serif">© AM Motion Cars</text>
    </svg>`
  );
}

export async function getWatermarkedPhoto(id, file) {
  const original = path.join(process.cwd(), "content/portfolio", id, file);
  const cached = path.join(process.cwd(), "content/portfolio-web", id, file);

  try {
    return await fs.readFile(cached);
  } catch {
    // generate below
  }

  const image = sharp(original).rotate();
  const meta = await image.metadata();
  const width = meta.width || 1200;
  const height = meta.height || 1600;
  const buffer = await image
    .composite([{ input: watermarkSvg(width, height), blend: "over" }])
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();

  try {
    await fs.mkdir(path.dirname(cached), { recursive: true });
    await fs.writeFile(cached, buffer);
  } catch {
    // cache best-effort (Vercel FS is ephemeral)
  }

  return buffer;
}
