import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { DedicatedPageSpec } from '../data/pageCatalog';
import { SeoHead } from '../components/SeoHead';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  AiAuthoringShowcase,
  CourseEditorShowcase,
  InteractiveQuizShowcase,
  ResponsivePreviewShowcase,
} from '../components/mockups/ProductShowcases';
import { CollaborationMockup } from '../components/mockups/CollaborationMockup';
import { CtaSection } from '../components/CtaSection';

interface DetailPageProps {
  spec: DedicatedPageSpec;
  onOpenAuth: (mode: 'signup') => void;
  onOpenDemo: () => void;
}

const TONE_MAP = {
  green: { ink: 'text-[#247812]', bar: 'bg-[#42BC24]', tint: 'bg-[#ECFAE9]', border: 'border-[#CBEBC5]' },
  blue: { ink: 'text-[#1D4ED8]', bar: 'bg-[#3B82F6]', tint: 'bg-[#EDF5FF]', border: 'border-[#CFE0F8]' },
  violet: { ink: 'text-[#6D28D9]', bar: 'bg-[#7C3AED]', tint: 'bg-[#F3F0FF]', border: 'border-[#DDD5FE]' },
  amber: { ink: 'text-[#B45309]', bar: 'bg-[#F59E0B]', tint: 'bg-[#FFF7E8]', border: 'border-[#F5E0BC]' },
  teal: { ink: 'text-[#0F766E]', bar: 'bg-[#14B8A6]', tint: 'bg-[#EAFBF8]', border: 'border-[#C6EDE5]' },
};

export function DetailPage({ spec, onOpenAuth, onOpenDemo }: DetailPageProps) {
  const tone = TONE_MAP[spec.tone];

  const renderShowcase = () => {
    switch (spec.showcase) {
      case 'editor':
        return <CourseEditorShowcase />;
      case 'quiz':
        return <InteractiveQuizShowcase />;
      case 'ai':
        return <AiAuthoringShowcase />;
      case 'responsive':
        return <ResponsivePreviewShowcase />;
      case 'collab':
        return <CollaborationMockup />;
      case 'photo':
      default:
        return (
          <div className={`overflow-hidden rounded-3xl border p-3 ${tone.tint} ${tone.border}`}>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
              <ImageWithFallback
                src={spec.image || '/src/assets/images/template_development_1798614844910.jpg'}
                alt={spec.imageAlt || spec.headline}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <SeoHead
        title={spec.seoTitle}
        description={spec.seoDescription}
        path={spec.path}
      />

      {/* Colored Design-Tool Hero */}
      <section className="relative overflow-hidden border-b border-[#E3E8EF] bg-hero-aura">
        <div
          className="pointer-events-none absolute inset-0 bg-design-dots opacity-35"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <Link
            to={spec.sectionBackTo}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#55657E] hover:text-[#101B35] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to {spec.sectionLabel}</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 animate-subtle-enter">
              <div className={`inline-flex items-center gap-2 text-[13px] font-semibold ${tone.ink}`}>
                <span className={`h-[2.5px] w-5 rounded-full ${tone.bar}`} aria-hidden="true" />
                <span>{spec.sectionLabel}</span>
              </div>
              <h1 className="mt-3 text-[32px] sm:text-[44px] font-bold leading-[1.08] tracking-[-0.03em] text-[#101B35]">
                {spec.headline}
              </h1>
              <p className="mt-4 text-[16px] leading-[1.65] text-[#55657E]">
                {spec.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#42BC24] px-5 py-3 text-[14.5px] font-semibold text-[#101B35] hover:bg-[#52D033] transition-colors"
                >
                  <span>Start Creating Free</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="rounded-xl border border-[#DCE3EC] bg-white px-5 py-3 text-[14.5px] font-medium text-[#101B35] hover:bg-[#F7F9FC] transition-colors"
                >
                  Watch Demo
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">{renderShowcase()}</div>
          </div>
        </div>
      </section>

      {/* Highlights Row */}
      <section className="bg-white py-20 border-b border-[#E3E8EF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {spec.highlights.map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl border p-6 ${tone.tint} ${tone.border}`}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#101B35]">
                  <Check className={`h-4 w-4 ${tone.ink}`} strokeWidth={2.5} />
                </div>
                <h2 className="mt-4 font-display text-[19px] font-bold text-[#101B35]">
                  {item.title}
                </h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#425573]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Steps (Deep Navy Contrast Strip) */}
      <section className="relative overflow-hidden bg-[#101B35] py-20 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-design-grid-dark opacity-50"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
          <h2 className="text-[26px] sm:text-[34px] font-bold text-white">
            How it fits into your workflow
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {spec.steps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <span className="font-mono text-[13px] font-semibold text-[#6EE84E] tabular-nums">
                  {step.num}
                </span>
                <h3 className="mt-3 font-display text-[19px] font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#B9C6DC]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/15 flex flex-wrap items-center gap-4">
            <span className="text-[13px] font-medium text-[#9FB1CE]">Explore next:</span>
            {spec.relatedLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-[13px] font-medium text-white hover:bg-white/20 transition-colors"
              >
                <span>{link.label}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="Compare Plans" secondaryTo="/pricing/compare" />
    </>
  );
}
