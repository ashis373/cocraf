import { ArrowRight, Check } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PUBLISHING_CAPABILITIES } from '../data/siteData';
import {
  AiAuthoringShowcase,
  CourseEditorShowcase,
  ResponsivePreviewShowcase,
} from '../components/mockups/ProductShowcases';
import { CollaborationMockup } from '../components/mockups/CollaborationMockup';
import { CtaSection } from '../components/CtaSection';

interface PlatformPageProps {
  onOpenAuth: (mode: 'signup') => void;
  onOpenDemo: () => void;
}

export function PlatformPage({ onOpenAuth, onOpenDemo }: PlatformPageProps) {
  return (
    <>
      <SeoHead
        title="Platform – CoCraf Web-Based Course Authoring"
        description="Explore the CoCraf platform: block-based course authoring, AI-assisted drafting, team collaboration, version history, and standards-ready publishing."
        path="/platform"
      />

      <section className="relative overflow-hidden border-b border-[#E3E8EF] bg-hero-aura">
        <div className="pointer-events-none absolute inset-0 bg-design-dots opacity-35" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-16 lg:pt-20 lg:pb-20">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#247812]">Platform Overview</p>
            <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101B35]">
              One calm workspace from first outline to published course
            </h1>
            <p className="mt-5 max-w-[58ch] text-[16.5px] leading-relaxed text-[#64748B]">
              CoCraf replaces fragmented slide decks, document reviews, and layout fixes with a
              single browser-based authoring platform built around readability and version safety.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#42BC24] px-6 py-3 text-[15px] font-semibold text-[#101B35] hover:bg-[#37A61C]"
              >
                <span>Start Creating Free</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenDemo}
                className="rounded-lg border border-[#EAECEF] bg-white px-5 py-3 text-[15px] font-medium text-[#101B35] hover:bg-[#F8FAFC]"
              >
                Watch Demo
              </button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#EAECEF] pt-10">
            {[
              { label: '01 · Authoring', value: 'Modular content blocks with instant reorder' },
              { label: '02 · AI Assistance', value: 'Outline, rewrite, and quiz drafting support' },
              { label: '03 · Collaboration', value: 'Permissions, review notes, and history' },
              { label: '04 · Publishing', value: 'Responsive HTML5 & LMS-oriented specs' },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-mono text-[12px] text-[#247812]">{item.label}</div>
                <p className="mt-1.5 text-[14.5px] font-medium text-[#101B35]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="authoring" className="bg-[#F8FAFC] py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-[28px] font-bold text-[#101B35]">Course Authoring</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
              Focus on learning clarity instead of pixel-pushing. Compose lessons from headings,
              rich prose, callouts, checklists, images, and knowledge checks inside a consistent
              editorial grid.
            </p>
            <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#101B35]">
              {[
                'Predictable reading measure across every screen size',
                'Clean block reordering without breaking styling',
                'Course cover, outline, and lesson pacing controls',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#42BC24] shrink-0 mt-1" strokeWidth={2.5} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <CourseEditorShowcase />
          </div>
        </div>
      </section>

      <section id="ai-creation" className="bg-white py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 lg:order-1 order-2">
            <AiAuthoringShowcase />
          </div>
          <div className="lg:col-span-5 lg:order-2 order-1">
            <h2 className="text-[28px] font-bold text-[#101B35]">AI-Powered Creation</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
              Speed up early drafts while keeping instructional designers firmly in control. CoCraf
              assists with lesson outlines, copy refinement, and question brainstorming so you spend
              more time validating accuracy with subject-matter experts.
            </p>
            <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#101B35]">
              {[
                'Generate structured multi-lesson outlines',
                'Tighten lengthy policy text for easier scanning',
                'Draft scenario checks and feedback explanations',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#42BC24] shrink-0 mt-1" strokeWidth={2.5} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="collaboration" className="bg-[#F8FAFC] py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="text-[28px] font-bold text-[#101B35]">
              Collaboration &amp; Version Compatibility
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
              Teams need confidence that edits remain traceable and older published versions stay
              accessible. CoCraf organizes authors, reviewers, and checkpoints inside one timeline.
            </p>
          </div>
          <CollaborationMockup />
        </div>
      </section>

      <section id="publishing" className="bg-white py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-[28px] font-bold text-[#101B35]">Publishing &amp; Delivery</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
                Preview courses across devices before exporting for web or compatible LMS
                environments.
              </p>
              <div className="mt-6 space-y-3 border-t border-[#EAECEF] pt-5">
                {PUBLISHING_CAPABILITIES.slice(0, 4).map((cap) => (
                  <div key={cap.id} className="flex items-baseline justify-between gap-4">
                    <span className="text-[14.5px] font-semibold text-[#101B35]">{cap.title}</span>
                    <span className="text-[12.5px] text-[#64748B] whitespace-nowrap">
                      {cap.availability}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7">
              <ResponsivePreviewShowcase />
            </div>
          </div>
        </div>
      </section>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="View Pricing" secondaryTo="/pricing" />
    </>
  );
}
