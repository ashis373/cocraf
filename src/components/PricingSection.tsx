import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { PLAN_COMPARISON, PRICING_PLANS } from '../data/siteData';

interface PricingSectionProps {
  onOpenAuth: (mode: 'signup') => void;
  showComparison?: boolean;
  showHeading?: boolean;
}

export function PricingSection({
  onOpenAuth,
  showComparison = true,
  showHeading = true,
}: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const navigate = useNavigate();

  return (
    <div id="plans">
      {showHeading && (
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#247812]">
            <span className="h-[2px] w-5 bg-[#42BC24]" aria-hidden="true" />
            <span>Transparent Plans</span>
          </div>
          <h2 className="mt-3 text-[28px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#101B35]">
            Simple Plans for Every Learning Need
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#55657E]">
            Choose the right plan to create, manage and publish your learning content.
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col items-center gap-2">
        <div
          role="group"
          aria-label="Billing period"
          className="inline-flex items-center rounded-xl border border-[#DCE3EC] bg-white p-1 shadow-[0_2px_10px_rgba(16,27,53,0.04)]"
        >
          <button
            type="button"
            onClick={() => setBilling('monthly')}
            className={`rounded-lg px-4 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              billing === 'monthly'
                ? 'bg-[#101B35] text-white'
                : 'text-[#55657E] hover:text-[#101B35]'
            }`}
          >
            Monthly billing
          </button>
          <button
            type="button"
            onClick={() => setBilling('annual')}
            className={`rounded-lg px-4 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              billing === 'annual'
                ? 'bg-[#101B35] text-white'
                : 'text-[#55657E] hover:text-[#101B35]'
            }`}
          >
            Yearly billing
          </button>
        </div>
        <p className="text-[12px] text-[#55657E]">
          Sample pricing shown for preview · Final pricing may be updated
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const isPro = Boolean(plan.highlighted);
          const isTeam = plan.id === 'team';

          return (
            <div
              key={plan.id}
              className={`relative flex flex-col rounded-2xl p-7 transition-transform duration-200 hover:-translate-y-0.5 ${
                isPro
                  ? 'bg-[#101B35] text-white border-2 border-[#42BC24] shadow-[0_20px_50px_rgba(16,27,53,0.22)] lg:-my-3 lg:py-9'
                  : isTeam
                  ? 'bg-[#EDF5FF] text-[#101B35] border border-[#CFE0F8]'
                  : 'bg-white text-[#101B35] border border-[#E3E8EF]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3
                    className={`font-display text-[21px] font-bold ${
                      isPro ? 'text-white' : 'text-[#101B35]'
                    }`}
                  >
                    {plan.name}
                  </h3>
                  {isPro && (
                    <span className="text-[12px] font-semibold text-[#6EE84E]">
                      Recommended
                    </span>
                  )}
                </div>
                <p
                  className={`mt-1.5 text-[14px] leading-snug ${
                    isPro ? 'text-[#B9C6DC]' : 'text-[#55657E]'
                  }`}
                >
                  {plan.audience}
                </p>

                <div
                  className={`mt-6 pb-6 border-b ${
                    isPro
                      ? 'border-white/15'
                      : isTeam
                      ? 'border-[#CFE0F8]'
                      : 'border-[#E3E8EF]'
                  }`}
                >
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className={`font-display text-[40px] leading-none font-bold tracking-[-0.03em] tabular-nums ${
                        isPro ? 'text-white' : 'text-[#101B35]'
                      }`}
                    >
                      {billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                    </span>
                    <span
                      className={`text-[14px] font-medium ${
                        isPro ? 'text-[#B9C6DC]' : 'text-[#55657E]'
                      }`}
                    >
                      {billing === 'monthly' ? plan.monthlyUnit : plan.annualUnit}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-[12px] ${
                      isPro ? 'text-[#9FB1CE]' : 'text-[#55657E]'
                    }`}
                  >
                    {plan.billingNote}
                  </p>
                </div>
              </div>

              <ul className="mt-6 mb-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-start gap-2.5 text-[14px] leading-snug ${
                      isPro ? 'text-[#E7EEF9]' : 'text-[#101B35]'
                    }`}
                  >
                    <Check
                      className={`h-4 w-4 shrink-0 mt-0.5 ${
                        isPro ? 'text-[#42BC24]' : isTeam ? 'text-[#1D4ED8]' : 'text-[#42BC24]'
                      }`}
                      strokeWidth={2.5}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  plan.ctaAction === 'contact' ? navigate('/contact') : onOpenAuth('signup')
                }
                className={`w-full rounded-xl py-3 px-4 text-[14px] font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isPro
                    ? 'bg-[#42BC24] text-[#101B35] hover:bg-[#52D033]'
                    : isTeam
                    ? 'bg-[#101B35] text-white hover:bg-[#1B2B52]'
                    : 'border border-[#DCE3EC] bg-white text-[#101B35] hover:bg-[#ECFAE9] hover:border-[#42BC24]'
                }`}
              >
                {plan.ctaLabel}
              </button>
            </div>
          );
        })}
      </div>

      {showComparison && (
        <div id="compare" className="mt-16 pt-12 border-t border-[#E3E8EF]">
          <div className="max-w-xl">
            <h3 className="font-display text-[22px] font-bold text-[#101B35]">
              Compare Plans
            </h3>
            <p className="mt-1.5 text-[14px] text-[#55657E]">
              A straightforward overview of authoring, review, and export capabilities by tier.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-[#E3E8EF] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E3E8EF] bg-[#F7F9FC]">
                  <th className="py-3.5 pl-5 pr-4 text-[13px] font-semibold text-[#101B35]">
                    Capability
                  </th>
                  <th className="py-3.5 px-4 text-[13px] font-semibold text-[#101B35]">
                    Free
                  </th>
                  <th className="py-3.5 px-4 text-[13px] font-semibold text-[#101B35] bg-[#ECFAE9]/80">
                    Professional
                  </th>
                  <th className="py-3.5 pl-4 pr-5 text-[13px] font-semibold text-[#1D4ED8]">
                    Team / Business
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E8EF]">
                {PLAN_COMPARISON.map((row) => (
                  <tr key={row.capability} className="hover:bg-[#F7F9FC]/70 transition-colors">
                    <td className="py-3.5 pl-5 pr-4 text-[14px] font-medium text-[#101B35]">
                      {row.capability}
                    </td>
                    <td className="py-3.5 px-4 text-[14px] text-[#55657E]">{row.free}</td>
                    <td className="py-3.5 px-4 text-[14px] text-[#101B35] font-semibold bg-[#ECFAE9]/40">
                      {row.professional}
                    </td>
                    <td className="py-3.5 pl-4 pr-5 text-[14px] text-[#55657E]">{row.team}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
