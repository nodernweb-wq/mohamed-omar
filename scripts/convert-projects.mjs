// Usage (from the project root):  node scripts/convert-projects.mjs
//  - every sub-folder of public/projects is converted to WebP and the images are renamed 1.webp, 2.webp, ... (by name order)
//  - the folders themselves are renamed 1, 2, 3 ... (by name order: "New folder", "New folder (2)", ...)
//  - the ORIGINAL files are moved (not deleted) to  <project>/projects_originals/<folder>
//  - the number of images per folder is saved to src/data/project-counts.json (the site reads it)
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public", "projects");
const backup = path.resolve("projects_originals");
const countsFile = path.resolve("src", "data", "project-counts.json");
const nat = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
const IMG = /\.(png|jpe?g|webp|avif|tiff?|gif|bmp)$/i;

if (!fs.existsSync(root)) { console.error("Folder not found:", root); process.exit(1); }
const dirs = fs.readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith("__")).map((d) => d.name).sort(nat);
if (!dirs.length) { console.error("No folders inside", root); process.exit(1); }

const counts = {};
for (let i = 0; i < dirs.length; i++) {
  const dir = path.join(root, dirs[i]);
  const files = fs.readdirSync(dir).filter((f) => IMG.test(f)).sort(nat);
  const bk = path.join(backup, dirs[i]);
  fs.mkdirSync(bk, { recursive: true });
  const tmp = [];
  for (let j = 0; j < files.length; j++) {
    const out = path.join(dir, `__${j + 1}.webp`);
    await sharp(path.join(dir, files[j]), { failOn: "none" }).rotate().resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 88, effort: 5 }).toFile(out);
    tmp.push(out);
  }
  for (const f of files) { const to = path.join(bk, f); if (fs.existsSync(to)) fs.rmSync(to); fs.renameSync(path.join(dir, f), to); }
  tmp.forEach((t, j) => fs.renameSync(t, path.join(dir, `${j + 1}.webp`)));
  counts[i + 1] = files.length;
  console.log(`${dirs[i]}  ->  ${i + 1}   (${files.length} images)`);
}
// rename folders to 1..N (two steps to avoid name clashes)
dirs.forEach((d, i) => fs.renameSync(path.join(root, d), path.join(root, `__f${i + 1}`)));
dirs.forEach((d, i) => fs.renameSync(path.join(root, `__f${i + 1}`), path.join(root, String(i + 1))));

fs.mkdirSync(path.dirname(countsFile), { recursive: true });
fs.writeFileSync(countsFile, JSON.stringify(counts, null, 2) + "\n");
console.log("\nDone. Saved", countsFile);
console.log("Counts:", Object.values(counts).join(", "));
