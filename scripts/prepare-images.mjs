// Prepares optimized WebP images in public/images before every build.
// - Source PNGs live in images-src/ (not shipped with the site).
// - A WebP is (re)built whenever its PNG is newer, so replacing a PNG is enough.
// - The original photos are downloaded from the original site if missing.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const SOURCE = "https://vaknin-holdings-us.jetflamingo16.chatgpt.site/assets";
const DIR = join(process.cwd(), "public", "images");
const SRC = join(process.cwd(), "images-src");

const IMAGES = [
  { name: "family-opening-full", download: true },
  { name: "living-neighborhood", download: true },
  { name: "dream-home", download: true },
  // Vision section collage (2 × 2)
  { name: "vision-field" },
  { name: "vision-family" },
  { name: "vision-day" },
  { name: "vision-sunset" },
];

mkdirSync(DIR, { recursive: true });
mkdirSync(SRC, { recursive: true });

for (const { name, download } of IMAGES) {
  const webp = join(DIR, `${name}.webp`);
  const png = join(SRC, `${name}.png`);

  if (!existsSync(png)) {
    if (existsSync(webp)) continue;
    if (!download) {
      console.warn(`! missing images-src/${name}.png`);
      continue;
    }
    console.log(`↓ downloading ${name}.png`);
    const res = await fetch(`${SOURCE}/${name}.png`);
    if (!res.ok) throw new Error(`Failed to download ${name}.png: ${res.status}`);
    writeFileSync(png, Buffer.from(await res.arrayBuffer()));
  }

  if (existsSync(webp) && statSync(webp).mtimeMs >= statSync(png).mtimeMs) continue;

  await sharp(png).resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 82 }).toFile(webp);
  console.log(`✓ ${name}.webp`);
}
