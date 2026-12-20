import fs from "node:fs/promises";
import path from "node:path";
import { getWatermarkedPhoto, PORTFOLIO_SERIES } from "../lib/portfolioPhotos.js";

const root = path.join(process.cwd(), "content/portfolio");

async function main() {
  let count = 0;
  for (const id of PORTFOLIO_SERIES) {
    const dir = path.join(root, id);
    let files = [];
    try {
      files = (await fs.readdir(dir)).filter((name) => /^\d{2}\.jpg$/.test(name));
    } catch {
      continue;
    }
    for (const file of files) {
      await getWatermarkedPhoto(id, file);
      count += 1;
    }
  }
  console.log(`Watermarked ${count} portfolio photos.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
