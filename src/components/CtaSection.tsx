import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CtaSectionProps {
  onOpenAuth: (mode: 'signup') => void;
  title?: string;
  description?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CtaSection({
  onOpenAuth,
  title = 'Ready to Create Your First Course?',
  description = 'Bring your learning ideas to life with simple, powerful and flexible course authoring.',
  secondaryLabel = 'Explore the Platform',
  secondaryTo = '/platform',
}: CtaSectionProps) {
  return (
    <section className="bg-white px-5 sm:px-8 py-14 lg:py-20">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-[#101B35] px-6 py-16 sm:px-12 sm:py-20 text-center">
        <div
          className="pointer-events-none absolute inset-0 bg-design-grid-dark opacity-70"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#42BC24]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-[#3B82F6]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <h2 className="mx-auto max-w-2xl text-[28px] sm:text-[40px] font-bold tracking-[-0.025em] text-white">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-[#C2CEE2]">
            {description}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#42BC24] px-6 py-3.5 text-[15px] font-semibold text-[#101B35] hover:bg-[#52D033] whitespace-nowrap transition-colors duration-150"
            >
              <span>Start Creating Free</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to={secondaryTo}
              className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-[15px] font-medium text-white hover:bg-white/15 whitespace-nowrap transition-colors duration-150"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
