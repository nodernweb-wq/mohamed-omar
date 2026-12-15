import { DEFAULTS } from "@/data/site";

const { SITE, HERO, WORK, ABOUT } = DEFAULTS;

export function meta() {
  const url = SITE.url;
  return {
    metadataBase: new URL(url),
    title: SITE.title,
    description: SITE.description,
    keywords: SITE.keywords,
    authors: [{ name: SITE.name }],
    creator: SITE.name,
    alternates: { canonical: "/" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: { type: "website", url: "/", siteName: SITE.name, title: SITE.title, description: SITE.description, locale: SITE.locale, images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: `${SITE.name} — ${SITE.role}` }] },
    twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, images: [SITE.ogImage] },
    manifest: "/manifest.webmanifest",
  };
}

export function jsonLd(c) {
  const { SITE: s, HERO: h, ABOUT: a, CONTACT } = c;
  const url = s.url;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${url}/#site`, url, name: s.name, inLanguage: "en", publisher: { "@id": `${url}/#person` } },
      {
        "@type": "Person", "@id": `${url}/#person`, name: s.name, alternateName: [s.shortName, "Mohamed Mohsen"], jobTitle: s.role, url,
        image: `${url}${h.photo.src}`, description: s.description, knowsAbout: s.knowsAbout, knowsLanguage: ["en", "ar"],
        areaServed: "Saudi Arabia", nationality: "Egyptian", sameAs: [`https://wa.me/${CONTACT.whatsapp}`],
      },
      { "@type": "ProfessionalService", "@id": `${url}/#service`, name: `${s.name} — ${s.role}`, url, provider: { "@id": `${url}/#person` }, areaServed: "Saudi Arabia", serviceType: ["Social media campaign design", "Brand visual design", ...a.chips] },
    ],
  };
}
