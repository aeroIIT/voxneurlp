import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/sections/hero";
import { Products } from "@/components/sections/products";
import { AiVoice } from "@/components/sections/ai-voice";
import { Features } from "@/components/sections/features";
import { Partners } from "@/components/sections/partners";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Products />
        <AiVoice />
        <Features />
        <Partners />
        <Faq />
        <Cta />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
