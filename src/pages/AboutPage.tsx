import { SeoHead } from '../components/SeoHead';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CtaSection } from '../components/CtaSection';

interface AboutPageProps {
  onOpenAuth: (mode: 'signup') => void;
}

const PRINCIPLES = [
  {
    number: '01',
    title: 'Clarity before complexity',
    description:
      'Authors should spend their energy shaping explanations and scenarios—not wrestling with nested layout tools or fragile slide templates.',
  },
  {
    number: '02',
    title: 'Respect for the learner’s time',
    description:
      'Every course created with CoCraf defaults to comfortable line lengths, calm contrast, and responsive spacing on phones, tablets, and desktops.',
  },
  {
    number: '03',
    title: 'Backward compatibility matters',
    description:
      'Training programmes live for years. We prioritize version history and predictable structures so revising a lesson never breaks earlier releases.',
  },
  {
    number: '04',
    title: 'Honest, portable publishing',
    description:
      'Learning teams deserve clarity about supported formats and standards-based exports rather than vague promises or vendor lock-in.',
  },
];

export function AboutPage({ onOpenAuth }: AboutPageProps) {
  return (
    <>
      <SeoHead
        title="About Us – CoCraf"
        description="Learn why we built CoCraf: making professional, responsive online course authoring simple enough for subject-matter experts and structured enough for teams."
        path="/about"
      />

      <section className="bg-white border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-[13px] font-semibold text-[#247812]">About CoCraf</p>
              <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101B35]">
                Making online course creation straightforward for every team
              </h1>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#64748B]">
                CoCraf was created around a simple observation: most workplace and educational
                knowledge gets trapped inside static slide decks and long documents because
                traditional authoring software feels too heavy to adopt.
              </p>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#64748B]">
                Our mission is to provide a clean, web-based authoring environment that helps
                beginners build confident lessons quickly while giving L&amp;D teams the structure,
                review workflow, and version discipline they depend on.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EAECEF] bg-[#F8FAFC]">
                <ImageWithFallback
                  src="/src/assets/images/template_compliance_1798614844646.jpg"
                  alt="Calm modern architectural atrium with glass windows and indoor greenery"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[28px] sm:text-[34px] font-bold text-[#101B35]">
              Our Design Principles
            </h2>
            <p className="mt-2.5 text-[15.5px] text-[#64748B]">
              The ideas guiding every editor screen, template, and workflow we build.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="rounded-2xl border border-[#EAECEF] bg-white p-7"
              >
                <div className="font-mono text-[13px] font-medium text-[#247812] tabular-nums">
                  {principle.number}
                </div>
                <h3 className="mt-3 font-display text-[19px] font-bold text-[#101B35]">
                  {principle.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#64748B]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="Contact Our Team" secondaryTo="/contact" />
    </>
  );
}
