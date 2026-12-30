import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COURSE_TEMPLATES } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CtaSection } from '../components/CtaSection';

interface TemplatesPageProps {
  onOpenAuth: (mode: 'signup') => void;
}

const TEMPLATE_CATEGORIES = [
  'All',
  'HR & People',
  'Operations',
  'Management',
  'Enablement',
  'Governance',
  'Skills',
];

export function TemplatesPage({ onOpenAuth }: TemplatesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? COURSE_TEMPLATES
      : COURSE_TEMPLATES.filter((t) => t.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Course Templates Library – CoCraf"
        description="Browse professionally designed eLearning course templates for employee onboarding, workplace safety, leadership, compliance, and product training."
        path="/products/templates"
      />

      <section className="relative overflow-hidden border-b border-[#E3E8EF] bg-hero-aura">
        <div
          className="pointer-events-none absolute inset-0 bg-design-dots opacity-35"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 pt-12 pb-14 lg:pt-16 lg:pb-16">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#55657E] hover:text-[#101B35]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Products</span>
          </Link>

          <div className="mt-5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#B45309]">
              <span className="h-[2.5px] w-5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
              <span>Template Library</span>
            </div>
            <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold leading-[1.08] tracking-[-0.03em] text-[#101B35]">
              Start every course from a polished blueprint
            </h1>
            <p className="mt-4 max-w-[58ch] text-[16.5px] leading-relaxed text-[#55657E]">
              Pick a ready-made structure tailored for real workplace training goals, then swap in
              your own text, media, and quizzes in minutes.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter templates by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {TEMPLATE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-4 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-[#101B35] text-white'
                    : 'border border-[#DCE3EC] bg-white text-[#55657E] hover:text-[#101B35]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((template) => (
            <div
              key={template.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E3E8EF] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(16,27,53,0.08)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECFAE9]">
                <ImageWithFallback
                  src={template.image}
                  alt={template.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="text-[12px] font-medium text-[#55657E] tabular-nums">
                  {template.category} · {template.lessons} lessons · {template.duration}
                </div>
                <h2 className="mt-1.5 font-display text-[19px] font-bold text-[#101B35]">
                  {template.title}
                </h2>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#55657E]">
                  {template.description}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#ECFAE9] py-2.5 px-4 text-[13.5px] font-semibold text-[#101B35] hover:bg-[#42BC24] transition-colors"
                >
                  <span>Use This Template</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="Course Builder" secondaryTo="/products/course-builder" />
    </>
  );
}
