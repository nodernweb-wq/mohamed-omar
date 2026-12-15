// Usage (from the project root):  node scripts/convert-projects.mjs
// - matches every sub-folder of public/projects by its ARABIC name (see ORDER below), so the order/numbering is fixed
// - converts images to WebP and renames them 1.webp, 2.webp ... (by name order)
// - project folders are renamed 1..11 in ORDER;  the "لوجهات العملاء" folder is moved to public/brands (1.webp ...)
// - ORIGINALS are moved (not deleted) to <project>/projects_originals/<folder>
// - counts are saved to src/data/project-counts.json
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
sharp.cache(false);

// order of the project cards = order here. key = word inside the folder name (alef/ya/ta-marbuta are normalised)
const ORDER = ["دلتا", "بيتي", "اليوم الوطني", "المستقبل", "بارقه", "ارقي", "ماري", "صحتي", "تجميل", "اسنان", "مازيا"];
const LOGOS = "لوجهات";

const root = path.resolve("public", "projects");
const brandsDir = path.resolve("public", "brands");
const backup = path.resolve("projects_originals");
const countsFile = path.resolve("src", "data", "project-counts.json");
const nat = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
const norm = (s) => s.normalize("NFC").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[ً-ْ]/g, "");
const IMG = /\.(png|jpe?g|webp|avif|tiff?|gif|bmp)$/i;

if (!fs.existsSync(root)) { console.error("Folder not found:", root); process.exit(1); }
const dirs = fs.readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith("__")).map((d) => d.name);
const find = (key) => dirs.filter((d) => norm(d).includes(norm(key)));
const plan = [];
for (const key of ORDER) {
  const m = find(key);
  if (m.length !== 1) { console.error(`Expected exactly 1 folder matching "${key}", found ${m.length}: ${m.join(" | ") || "-"}\nFolders here: ${dirs.join(" | ")}`); process.exit(1); }
  plan.push(m[0]);
}
const logo = find(LOGOS);
const extra = dirs.filter((d) => !plan.includes(d) && !logo.includes(d));
if (extra.length) { console.error("Unmatched folders (add them to ORDER):", extra.join(" | ")); process.exit(1); }

async function convert(dir, name, width) {
  const bk = path.join(backup, name);
  fs.mkdirSync(bk, { recursive: true });
  const all = () => fs.readdirSync(dir);
  // already converted in a previous run -> keep as is
  if (all().length && all().every((f) => /^\d+\.webp$/.test(f)) && fs.readdirSync(bk).length) return all().length;
  // interrupted run -> put originals back, drop temp files
  for (const f of fs.readdirSync(bk)) if (!fs.existsSync(path.join(dir, f))) fs.copyFileSync(path.join(bk, f), path.join(dir, f));
  for (const f of all()) if (f.startsWith("~conv_")) fs.rmSync(path.join(dir, f), { force: true });
  const files = all().filter((f) => IMG.test(f)).sort(nat);
  const tmp = [];
  for (let j = 0; j < files.length; j++) {
    const out = path.join(dir, `~conv_${j + 1}.webp`);
    await sharp(fs.readFileSync(path.join(dir, files[j])), { failOn: "none" }).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 88, effort: 5 }).toFile(out);
    tmp.push(out);
  }
  for (const f of files) {
    const to = path.join(bk, f), from = path.join(dir, f);
    fs.copyFileSync(from, to);
    fs.rmSync(from, { force: true, maxRetries: 5, retryDelay: 200 });
  }
  tmp.forEach((t, j) => fs.renameSync(t, path.join(dir, `${j + 1}.webp`)));
  return tmp.length;
}

const counts = {};
for (let i = 0; i < plan.length; i++) {
  counts[i + 1] = await convert(path.join(root, plan[i]), plan[i], 2000);
  console.log(`${plan[i]}  ->  ${i + 1}   (${counts[i + 1]} images)`);
}
if (logo.length) {
  counts._brands = await convert(path.join(root, logo[0]), logo[0], 600);
  fs.rmSync(brandsDir, { recursive: true, force: true });
  fs.renameSync(path.join(root, logo[0]), brandsDir);
  console.log(`${logo[0]}  ->  public/brands   (${counts._brands} logos)`);
}
plan.forEach((d, i) => fs.renameSync(path.join(root, d), path.join(root, `__f${i + 1}`)));
plan.forEach((d, i) => fs.renameSync(path.join(root, `__f${i + 1}`), path.join(root, String(i + 1))));
fs.mkdirSync(path.dirname(countsFile), { recursive: true });
fs.writeFileSync(countsFile, JSON.stringify(counts, null, 2) + "\n");
console.log("\nDone.", JSON.stringify(counts));
