import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Inquiry } from "@/components/sections/inquiry";
import { Powerhouse } from "@/components/sections/powerhouse";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { TrackRecord } from "@/components/sections/track-record";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Work } from "@/components/sections/work";
import { RevealObserver } from "@/components/ui/reveal-observer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Services />
      <Work />
      <Process />
      <TrackRecord />
      <Powerhouse />
      <Testimonials />
      <Faq />
      <Inquiry />
      {/* In the page, not the layout: it must start only after these sections hydrate. */}
      <RevealObserver />
    </>
  );
}
