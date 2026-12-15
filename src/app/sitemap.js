import { DEFAULTS } from "@/data/site";

export default function sitemap() {
  return [{ url: `${DEFAULTS.SITE.url}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
