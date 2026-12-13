import { Hero } from "@/components/sections/hero";
import { Ticker } from "@/components/sections/ticker";
import { Approach } from "@/components/sections/approach";
import { Performance } from "@/components/sections/performance";
import { Access } from "@/components/sections/access";
import { Testimonial } from "@/components/sections/testimonial";
import { Cta } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Ticker />
      <Approach />
      <Performance />
      <Access />
      <Testimonial />
      <Cta />
      <Footer />
    </main>
  );
}
