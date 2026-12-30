import { Check } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CtaSection } from '../components/CtaSection';

interface SolutionsPageProps {
  onOpenAuth: (mode: 'signup') => void;
}

const SOLUTIONS = [
  {
    id: 'corporate-training',
    kicker: 'Corporate Training',
    title: 'Consistent training across distributed teams',
    description:
      'Replace outdated slide decks stored in separate drives with structured, browser-readable learning programmes that every department can keep up to date.',
    points: [
      'Standardized typography and lesson pacing across courses',
      'Shared team workspaces for HR, ops, and L&D',
      'Version history so quarterly policy updates remain clear',
    ],
    image: '/src/assets/images/template_leadership_1798614844728.jpg',
    alt: 'Corporate team running a strategy and training workshop',
  },
  {
    id: 'education',
    kicker: 'Education',
    title: 'Accessible digital lessons for modern learners',
    description:
      'Educators and curriculum designers can organize readings, embedded visuals, and quick comprehension checks that work cleanly on laptops, tablets, and phones.',
    points: [
      'Calm, distraction-free reading layout',
      'Multiple-choice and true/false checks with explanations',
      'Zero coding or web hosting knowledge required to author',
    ],
    image: '/src/assets/images/template_development_1798614844910.jpg',
    alt: 'Educator crafting digital lessons at a sunlit desk',
  },
  {
    id: 'employee-onboarding',
    kicker: 'Employee Onboarding',
    title: 'Structured first-30-day welcome programmes',
    description:
      'Give new hires a clear, self-paced path through company values, tools, and role checklists so managers can spend live time on coaching and collaboration.',
    points: [
      'Split day-one basics from role-specific workflows',
      'Keep checklists and tool links fresh as systems evolve',
      'Preview easily for remote hires on any device',
    ],
    image: '/src/assets/images/template_onboarding_1798614842972.jpg',
    alt: 'Colleagues walking through an employee onboarding handbook',
  },
  {
    id: 'compliance-training',
    kicker: 'Compliance Training',
    title: 'Clear policies with disciplined version control',
    description:
      'Present workplace safety, security hygiene, and governance expectations clearly, while preserving historical versions for internal review clarity.',
    points: [
      'Concise lessons paired with scenario-based checks',
      'Structured reviewer comments before publication',
      'Archived releases maintained for backward compatibility',
    ],
    image: '/src/assets/images/template_compliance_1798614844646.jpg',
    alt: 'Modern corporate library atrium symbolizing compliance governance',
  },
  {
    id: 'customer-education',
    kicker: 'Customer Education',
    title: 'Self-paced product guides that lower support friction',
    description:
      'Help customers adopt new workflows faster with concise product walkthrough modules, visual callouts, and interactive practice checks.',
    points: [
      'Quickly update screenshots when product UI changes',
      'Responsive lessons embedded into customer portals',
      'Template-driven structure for repeatable feature guides',
    ],
    image: '/src/assets/images/template_product_1798614844571.jpg',
    alt: 'Clean desk showing product wireframes and tablet guide',
  },
];

export function SolutionsPage({ onOpenAuth }: SolutionsPageProps) {
  return (
    <>
      <SeoHead
        title="Solutions – CoCraf for Teams, Education & Training"
        description="See how CoCraf supports corporate training, higher education, employee onboarding, compliance programmes, and customer education."
        path="/solutions"
      />

      <section className="bg-white border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-16 lg:pt-20 lg:pb-20">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#247812]">Solutions</p>
            <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101B35]">
              Flexible course authoring for every learning goal
            </h1>
            <p className="mt-5 max-w-[58ch] text-[16.5px] leading-relaxed text-[#64748B]">
              Whether you are onboarding new employees, publishing university modules, or refreshing
              annual compliance training, CoCraf adapts to your team’s workflow.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-[13.5px] font-medium">
            {SOLUTIONS.map((sol) => (
              <a
                key={sol.id}
                href={`#${sol.id}`}
                className="rounded-lg border border-[#EAECEF] bg-[#F8FAFC] px-3.5 py-2 text-[#101B35] hover:border-[#42BC24] hover:bg-[#F0FBEF] transition-colors"
              >
                {sol.kicker}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="divide-y divide-[#EAECEF]">
        {SOLUTIONS.map((sol, idx) => (
          <section
            key={sol.id}
            id={sol.id}
            className={idx % 2 === 0 ? 'bg-[#F8FAFC] py-20' : 'bg-white py-20'}
          >
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div
                className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <p className="text-[13px] font-semibold text-[#247812]">{sol.kicker}</p>
                <h2 className="mt-2 text-[28px] sm:text-[32px] font-bold text-[#101B35]">
                  {sol.title}
                </h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#64748B]">
                  {sol.description}
                </p>
                <ul className="mt-6 space-y-2.5 text-[14.5px] text-[#101B35]">
                  {sol.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#42BC24] shrink-0 mt-1" strokeWidth={2.5} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EAECEF] bg-white">
                  <ImageWithFallback
                    src={sol.image}
                    alt={sol.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="Talk to Our Team" secondaryTo="/contact" />
    </>
  );
}
