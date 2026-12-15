import { DEFAULTS } from "@/data/site";

export const dynamic = "force-static";
export function GET() {
  const { SITE, ABOUT, WORK, CONTACT } = DEFAULTS;
  const t = `# ${SITE.name} — ${SITE.role}\n\n> ${SITE.description}\n\n## About\n${ABOUT.text}\n\n## Sectors\n${ABOUT.chips.map((x) => `- ${x}`).join("\n")}\n\n## Work folders\n${WORK.items.map((x) => `- ${x.title} (${x.sector})`).join("\n")}\n\n## Contact\n- WhatsApp: https://wa.me/${CONTACT.whatsapp}\n- Site: ${SITE.url}\n`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
