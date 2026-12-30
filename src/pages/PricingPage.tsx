import { SeoHead } from '../components/SeoHead';
import { PricingSection } from '../components/PricingSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { FAQ_ITEMS } from '../data/siteData';
import { CtaSection } from '../components/CtaSection';

interface PricingPageProps {
  onOpenAuth: (mode: 'signup') => void;
}

export function PricingPage({ onOpenAuth }: PricingPageProps) {
  const pricingFaqs = FAQ_ITEMS.filter(
    (item) => item.category === 'Pricing' || item.category === 'Publishing' || item.id === 'what-is-cocraf'
  );

  return (
    <>
      <SeoHead
        title="Pricing – Flexible Plans | CoCraf"
        description="Explore CoCraf's Free, Professional, and Team / Business plan structure with configurable pricing placeholders and full capability comparison."
        path="/pricing"
      />

      <section className="relative overflow-hidden border-b border-[#E3E8EF] bg-hero-aura">
        <div className="pointer-events-none absolute inset-0 bg-design-dots opacity-35" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-12 lg:pt-20 lg:pb-16 text-center">
          <p className="text-[13px] font-semibold text-[#247812]">Pricing</p>
          <h1 className="mx-auto mt-3 max-w-2xl text-[34px] sm:text-[46px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101B35]">
            Simple plans for every learning team
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[16.5px] leading-relaxed text-[#64748B]">
            Review our configurable plan tiers below. Official commercial rates will be published
            once billing launches.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16 lg:py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <PricingSection onOpenAuth={onOpenAuth} showComparison={true} showHeading={false} />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <h2 className="text-[26px] sm:text-[32px] font-bold text-[#101B35] text-center mb-10">
            Plan &amp; Publishing Questions
          </h2>
          <FaqAccordion items={pricingFaqs} />
        </div>
      </section>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="Contact Sales" secondaryTo="/contact" />
    </>
  );
}
