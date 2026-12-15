import fs from "node:fs";
import path from "node:path";
import { DEFAULTS } from "@/data/site";

// width/height of a local .webp (reads only the header) — used so every card has the exact ratio of its image (no layout shift)
function webpSize(file) {
  try {
    const fd = fs.openSync(file, "r"); const b = Buffer.alloc(40); fs.readSync(fd, b, 0, 40, 0); fs.closeSync(fd);
    if (b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WEBP") return null;
    const k = b.toString("ascii", 12, 16);
    if (k === "VP8 ") return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff };
    if (k === "VP8L") { const v = b.readUInt32LE(21); return { w: (v & 0x3fff) + 1, h: ((v >> 14) & 0x3fff) + 1 }; }
    if (k === "VP8X") return { w: 1 + b.readUIntLE(24, 3), h: 1 + b.readUIntLE(27, 3) };
  } catch {}
  return null;
}

function withImages(c) {
  const items = c.WORK.items.map((it) => {
    if (it.images?.length) return it;
    const images = Array.from({ length: it.count || 0 }, (_, i) => {
      const src = `/projects/${it.dir}/${i + 1}.webp`;
      const d = webpSize(path.join(process.cwd(), "public", src));
      return { src, alt: `${it.title} — ${it.sector} design ${i + 1}`, w: d?.w || 4, h: d?.h || 5 };
    });
    return { ...it, images };
  });
  return { ...c, WORK: { ...c.WORK, items } };
}

// The ONE place the site reads its content from.
// Today: the static file src/data/site.js.  Later (dashboard): fetch from Firestore here and fall back to DEFAULTS.
export async function getContent() {
  return withImages(DEFAULTS);
}

export const waLink = (c) => `https://wa.me/${c.CONTACT.whatsapp}?text=${encodeURIComponent(c.CONTACT.message)}`;
