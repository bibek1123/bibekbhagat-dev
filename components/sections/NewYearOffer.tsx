import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { newYearOfferConfig, offerCreatives } from "@/config/offers";

export function NewYearOffer() {
  return (
    <section
      id="offer"
      aria-labelledby="offer-heading"
      className="py-16 md:py-24 bg-[#090A10] text-white relative overflow-hidden"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="absolute -top-24 left-1/4 w-[480px] h-[360px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 right-1/4 w-[420px] h-[340px] bg-amber-500/15 blur-[120px] rounded-full pointer-events-none"
      />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 mb-4">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-300 m-0">
              {newYearOfferConfig.eyebrow}
            </p>
          </div>

          <h2
            id="offer-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.08] m-0"
          >
            {newYearOfferConfig.heading}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-gray-300 leading-relaxed">
            {newYearOfferConfig.subheading}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="px-3.5 py-1.5 rounded-lg bg-red-600/20 border border-red-500/40 text-red-300 text-xs font-extrabold uppercase tracking-wider">
              {newYearOfferConfig.discountLabel}
            </span>
            <span className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/15 text-gray-200 text-xs font-semibold">
              Starting at <strong className="text-white">{newYearOfferConfig.offerPrice}</strong>{" "}
              <span className="line-through text-gray-400 ml-1">
                {newYearOfferConfig.originalPrice}
              </span>
            </span>
            <span className="px-3.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
              {newYearOfferConfig.deadlineLabel}
            </span>
          </div>
        </div>

        {/* 3 Ad Creative Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {offerCreatives.map((creative) => (
            <div
              key={creative.id}
              className="rounded-2xl bg-white/[0.04] border border-white/12 p-4 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:border-indigo-400/50 transition-all duration-300"
            >
              <div>
                {/* Exact 4:5 creative frame */}
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-gray-950 border border-white/10">
                  <Image
                    src={creative.image}
                    alt={creative.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover"
                  />
                </div>

                <div className="mt-4 px-1">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-0.5 rounded-full">
                    {creative.badge}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-2 mb-1.5 leading-snug">
                    {creative.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed m-0">
                    {creative.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 px-1">
                <WhatsAppButton
                  size="md"
                  message={creative.whatsappMessage}
                  ctaLocation={`new_year_offer_${creative.id}`}
                  className="w-full justify-center font-bold"
                >
                  {creative.ctaLabel} →
                </WhatsAppButton>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom link to full package breakdown */}
        <div className="mt-10 text-center">
          <Link
            href="/#pricing"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-indigo-300 hover:text-white transition-colors"
          >
            <span>Compare standard Starter &amp; Business package deliverables below</span>
            <span aria-hidden="true">↓</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
