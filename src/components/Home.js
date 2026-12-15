import { getContent, waLink } from "@/lib/content";
import Nav from "./Nav";
import Hero from "./Hero";
import Brands from "./Brands";
import Work from "./Work";
import About from "./About";
import Process from "./Process";
import Contact from "./Contact";
import Footer from "./Footer";
import Reveal from "./Reveal";
import { jsonLd } from "@/lib/seo";

export default async function Home() {
  const c = await getContent();
  const wa = waLink(c);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(c)).replace(/</g, "\\u003c") }} />
      <Nav site={c.SITE} nav={c.NAV} ui={c.UI} wa={wa} />
      <main>
        <Hero c={c} wa={wa} />
        <Brands c={c} />
        <Work c={c} />
        <About c={c} />
        <Process c={c} />
        <Contact c={c} wa={wa} />
      </main>
      <Footer c={c} />
      <Reveal />
    </>
  );
}
