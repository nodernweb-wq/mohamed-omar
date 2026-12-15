import { DEFAULTS } from "@/data/site";

export default function manifest() {
  const s = DEFAULTS.SITE;
  return { name: s.name, short_name: s.shortName, description: s.description, start_url: "/", display: "standalone", background_color: s.themeColor, theme_color: s.themeColor, icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }] };
}
