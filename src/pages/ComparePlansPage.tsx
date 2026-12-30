import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PLAN_COMPARISON } from '../data/siteData';
import { CtaSection } from '../components/CtaSection';

interface ComparePlansPageProps {
  onOpenAuth: (mode: 'signup') => void;
}

export function ComparePlansPage({ onOpenAuth }: ComparePlansPageProps) {
  return (
    <>
      <SeoHead
        title="Compare Plans – Free, Professional & Team | CoCraf"
        description="Side-by-side comparison of CoCraf authoring, interactivity, collaboration, and publishing capabilities across Free, Professional ($599/yr), and Team plans."
        path="/pricing/compare"
      />

      <section className="relative overflow-hidden border-b border-[#E3E8EF] bg-hero-aura">
        <div
          className="pointer-events-none absolute inset-0 bg-design-dots opacity-35"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
          <Link
            to="/pricing"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#55657E] hover:text-[#101B35]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Pricing</span>
          </Link>
          <h1 className="mt-5 text-[34px] sm:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#101B35]">
            Compare CoCraf Plans Side by Side
          </h1>
          <p className="mt-4 max-w-2xl text-[16.5px] leading-relaxed text-[#55657E]">
            Review exact authoring, quiz, collaboration, and export capabilities across our sample
            pricing tiers.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="overflow-x-auto rounded-2xl border border-[#E3E8EF] bg-white shadow-[0_8px_28px_rgba(16,27,53,0.04)]">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E3E8EF] bg-[#F7F9FC]">
                  <th className="py-5 pl-6 pr-4 text-[14px] font-semibold text-[#101B35]">
                    Capability
                  </th>
                  <th className="py-5 px-5 text-[14px] font-bold text-[#101B35]">
                    <div>Free</div>
                    <div className="mt-0.5 text-[12px] font-medium text-[#55657E] tabular-nums">
                      $0 / year
                    </div>
                  </th>
                  <th className="py-5 px-5 text-[14px] font-bold text-[#101B35] bg-[#ECFAE9]">
                    <div>Professional</div>
                    <div className="mt-0.5 text-[12px] font-medium text-[#247812] tabular-nums">
                      $599 / year
                    </div>
                  </th>
                  <th className="py-5 pl-5 pr-6 text-[14px] font-bold text-[#1D4ED8] bg-[#EDF5FF]">
                    <div>Team / Business</div>
                    <div className="mt-0.5 text-[12px] font-medium text-[#1D4ED8]/80 tabular-nums">
                      $1,199 / year
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E8EF]">
                {PLAN_COMPARISON.map((row) => (
                  <tr key={row.capability} className="hover:bg-[#F7F9FC]/70 transition-colors">
                    <td className="py-4 pl-6 pr-4 text-[14.5px] font-medium text-[#101B35]">
                      {row.capability}
                    </td>
                    <td className="py-4 px-5 text-[14px] text-[#55657E]">{row.free}</td>
                    <td className="py-4 px-5 text-[14px] font-semibold text-[#101B35] bg-[#ECFAE9]/35">
                      {row.professional}
                    </td>
                    <td className="py-4 pl-5 pr-6 text-[14px] text-[#101B35] bg-[#EDF5FF]/35">
                      {row.team}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[12.5px] text-[#55657E]">
            Sample pricing shown for preview purposes · Final commercial rates remain configurable.
          </p>
        </div>
      </section>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="Contact Sales" secondaryTo="/contact" />
    </>
  );
}
