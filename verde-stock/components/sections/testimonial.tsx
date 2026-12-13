import { QuoteMark } from "@/components/lottie/quote-mark";

export function Testimonial() {
  return (
    <section className="py-32">
      <div className="container">
        <div className="relative max-w-3xl">
          <QuoteMark className="absolute -top-10 -left-10 w-24 h-24 opacity-60 pointer-events-none" />
          <q className="font-display italic text-2xl md:text-4xl leading-snug block">
            Verde Stock is the only manager we&apos;ve worked with who sends worse news faster
            than good news. That&apos;s why we&apos;ve stayed eleven years.
          </q>
          <div className="mt-9 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="w-10 h-px bg-gold-dim" />
            Family Office Principal, Partner since 2015
          </div>
        </div>
      </div>
    </section>
  );
}
