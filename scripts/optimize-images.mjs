/*
  Makes small WebP versions of the website pictures.
  Run:  npm run images
  - process-01..04           -> max 800 px wide WebP, same shape as the original (not cropped)
  - res/com/ind before/after -> max 1000 px wide WebP (not cropped, so object-position tweaks in CSS still work)
  - logo.png, logo-white.png -> logo-600.webp, logo-white-600.webp (600 px wide, transparent background kept)
  Your original files are NOT touched. After checking the site you can delete the old .jpeg files.
*/
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const DIR = "public/images";
const JOBS = [
  { match: /^process-0\d\.jpe?g$/i, resize: { width: 800, withoutEnlargement: true }, webp: { quality: 78 } },
  { match: /^(res|com|ind)-(before|after)\.jpe?g$/i, resize: { width: 1000, withoutEnlargement: true }, webp: { quality: 78 } },
  { match: /^logo(-white)?\.png$/i, suffix: "-600", resize: { width: 600, withoutEnlargement: true }, webp: { lossless: true } },
];

const kb = (n) => `${Math.round(n / 1024)} KB`;
const files = (await fs.readdir(DIR)).sort();
const rows = [];

for (const file of files) {
  const job = JOBS.find((j) => j.match.test(file));
  if (!job) continue;
  const input = path.join(DIR, file);
  const output = path.join(DIR, file.replace(/\.(jpe?g|png)$/i, `${job.suffix ?? ""}.webp`));
  const before = await sharp(input).metadata();
  const info = await sharp(input).rotate().resize(job.resize).webp({ effort: 5, ...job.webp }).toFile(output);
  rows.push({
    file,
    original: `${before.width}x${before.height}`,
    "orig size": kb((await fs.stat(input)).size),
    "new file": path.basename(output),
    "new size": `${info.width}x${info.height}`,
    "new KB": kb(info.size),
  });
}

if (rows.length === 0) console.log(`No matching pictures found in ${DIR}`);
else console.table(rows);