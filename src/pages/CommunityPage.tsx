import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, MessageSquare, Users } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CtaSection } from '../components/CtaSection';

interface CommunityPageProps {
  onOpenAuth: (mode: 'signup') => void;
}

const WORKFLOW_STORIES = [
  {
    id: 'people-ops',
    team: 'People Operations',
    title: 'Moving onboarding guides out of scattered slide decks',
    summary:
      'Example workflow: replacing a 60-slide onboarding presentation with 5 modular lessons so policy edits update cleanly in one place.',
    image: '/src/assets/images/template_onboarding_1798614842972.jpg',
    alt: 'Colleagues discussing onboarding workflow improvements',
  },
  {
    id: 'safety-lead',
    team: 'Operations & Safety',
    title: 'Standardizing field safety briefings across mobile devices',
    summary:
      'Example workflow: pairing equipment checklists with visual guides that technicians can scan comfortably on tablets and phones.',
    image: '/src/assets/images/template_safety_1798614844679.jpg',
    alt: 'Organized modern workplace safety station',
  },
  {
    id: 'enablement',
    team: 'Product Enablement',
    title: 'Shortening release training with reusable block templates',
    summary:
      'Example workflow: keeping a consistent lesson template for every quarterly launch so sales and support teams learn faster.',
    image: '/src/assets/images/template_product_1798614844571.jpg',
    alt: 'Product enablement planning desk with tablet and notebook',
  },
];

export function CommunityPage({ onOpenAuth }: CommunityPageProps) {
  return (
    <>
      <SeoHead
        title="Community – CoCraf Learning & Creator Network"
        description="Connect with educators, trainers, and instructional designers sharing course structures, feedback workflows, and practical eLearning practices."
        path="/community"
      />

      <section className="bg-white border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-16 lg:pt-20 lg:pb-20">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#247812]">CoCraf Community</p>
            <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101B35]">
              A space for thoughtful instructional designers and educators
            </h1>
            <p className="mt-5 max-w-[58ch] text-[16.5px] leading-relaxed text-[#64748B]">
              Share lesson patterns, review course pacing, and explore practical ways teams keep
              online training clear and respectful of learners’ time.
            </p>
          </div>
        </div>
      </section>

      <section id="stories" className="bg-[#F8FAFC] py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[28px] sm:text-[34px] font-bold text-[#101B35]">
              Practical Workflow Stories
            </h2>
            <p className="mt-2.5 text-[15px] text-[#64748B]">
              Illustrative patterns showing how different learning teams organize their courses in
              CoCraf.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORKFLOW_STORIES.map((story) => (
              <div
                key={story.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#EAECEF] bg-white"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F0FBEF]">
                  <ImageWithFallback
                    src={story.image}
                    alt={story.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="text-[12px] font-medium text-[#247812]">{story.team}</div>
                  <h3 className="mt-1.5 font-display text-[17px] font-semibold text-[#101B35]">
                    {story.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#64748B]">
                    {story.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="discussions" className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[28px] sm:text-[34px] font-bold text-[#101B35]">
              Learning Community Pillars
            </h2>
            <p className="mt-2.5 text-[15px] text-[#64748B]">
              Resources and peer conversations built around real authoring craft.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: 'Template Critiques',
                description:
                  'Compare lesson layouts and discover cleaner ways to present complex policies without overwhelming text.',
                actionLabel: 'Explore Templates',
                to: '/products#templates',
              },
              {
                icon: MessageSquare,
                title: 'Design Notes & Blog',
                description:
                  'Read practical guides on modular course structure, assessment design, and version maintenance.',
                actionLabel: 'Read the Blog',
                to: '/blog',
              },
              {
                icon: Users,
                title: 'Share Your Use Case',
                description:
                  'Tell our team how your organization builds training so we can prioritize helpful authoring improvements.',
                actionLabel: 'Contact Us',
                to: '/contact',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col rounded-2xl border border-[#EAECEF] bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0FBEF] text-[#247812]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-[18px] font-semibold text-[#101B35]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-[#64748B]">
                    {pillar.description}
                  </p>
                  <Link
                    to={pillar.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#247812] hover:text-[#101B35]"
                  >
                    <span>{pillar.actionLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="Read Resources" secondaryTo="/resources" />
    </>
  );
}
