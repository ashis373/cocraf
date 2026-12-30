import { useState } from 'react';
import { Check } from 'lucide-react';
import { COURSE_TEMPLATES } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  AiAuthoringShowcase,
  CourseEditorShowcase,
  InteractiveQuizShowcase,
} from '../components/mockups/ProductShowcases';
import { CtaSection } from '../components/CtaSection';

interface ProductsPageProps {
  onOpenAuth: (mode: 'signup') => void;
}

const TEMPLATE_CATEGORIES = ['All', 'HR & People', 'Operations', 'Management', 'Enablement', 'Governance', 'Skills'];

export function ProductsPage({ onOpenAuth }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTemplates =
    selectedCategory === 'All'
      ? COURSE_TEMPLATES
      : COURSE_TEMPLATES.filter((t) => t.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Products & Templates – CoCraf Authoring Suite"
        description="Explore CoCraf's Course Builder, Quiz Builder, Interactive Content blocks, AI Assistant, and ready-made eLearning course templates."
        path="/products"
      />

      <section className="relative overflow-hidden border-b border-[#E3E8EF] bg-hero-aura">
        <div className="pointer-events-none absolute inset-0 bg-design-dots opacity-35" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-16 lg:pt-20 lg:pb-20">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#247812]">CoCraf Products</p>
            <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101B35]">
              Purpose-built tools for every part of course design
            </h1>
            <p className="mt-5 max-w-[58ch] text-[16.5px] leading-relaxed text-[#64748B]">
              Use the modular builder, interactive assessment studio, template library, and AI
              writing companion together—all inside one consistent browser interface.
            </p>
          </div>
        </div>
      </section>

      <section id="course-builder" className="bg-[#F8FAFC] py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#247812]">Course Builder</p>
            <h2 className="mt-2 text-[28px] font-bold text-[#101B35]">
              Structured lessons built block by block
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
              Combine prose, image galleries, video placeholders, callout notes, and checklists in
              minutes without manually adjusting margins or mobile breakpoints.
            </p>
          </div>
          <div className="lg:col-span-7">
            <CourseEditorShowcase />
          </div>
        </div>
      </section>

      <section id="quiz-builder" className="bg-white py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 lg:order-1 order-2">
            <InteractiveQuizShowcase />
          </div>
          <div className="lg:col-span-5 lg:order-2 order-1">
            <p className="text-[13px] font-semibold text-[#247812]">Quiz Builder</p>
            <h2 className="mt-2 text-[28px] font-bold text-[#101B35]">
              Reinforce comprehension with timely feedback
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
              Create multiple-choice questions, true/false checks, and scenario prompts that explain
              the reasoning right beneath each learner response.
            </p>
          </div>
        </div>
      </section>

      <section id="interactive-content" className="bg-[#F8FAFC] py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#247812]">Interactive Content</p>
            <h2 className="mt-2 text-[28px] font-bold text-[#101B35]">
              Keep learners engaged without clutter
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Expandable Accordions',
                description: 'Layer optional policy details or FAQs cleanly so lessons stay concise.',
              },
              {
                title: 'Tabbed Comparisons',
                description: 'Let learners compare workflows, tools, or role expectations side by side.',
              },
              {
                title: 'Action Checklists',
                description: 'Turn onboarding milestones and safety steps into interactive items.',
              },
              {
                title: 'Key Takeaway Callouts',
                description: 'Highlight critical rules or reminders with calm typographic emphasis.',
              },
              {
                title: 'Media Captions',
                description: 'Pair diagrams and photography with clear accessibility descriptions.',
              },
              {
                title: 'Knowledge Checks',
                description: 'Drop brief ungraded prompts between sections to confirm understanding.',
              },
            ].map((block) => (
              <div key={block.title} className="rounded-xl border border-[#EAECEF] bg-white p-5">
                <div className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#42BC24] shrink-0 mt-1" strokeWidth={2.5} />
                  <div>
                    <h3 className="font-display text-[16px] font-semibold text-[#101B35]">
                      {block.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-[#64748B]">
                      {block.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="templates" className="bg-white py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold text-[#247812]">Template Library</p>
              <h2 className="mt-2 text-[28px] sm:text-[34px] font-bold text-[#101B35]">
                Ready-Made Templates for Workplace Learning
              </h2>
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter templates by category"
            className="mt-7 flex flex-wrap gap-2"
          >
            {TEMPLATE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#101B35] text-white'
                      : 'border border-[#EAECEF] bg-white text-[#64748B] hover:text-[#101B35] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#EAECEF] bg-white"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F0FBEF]">
                  <ImageWithFallback
                    src={template.image}
                    alt={template.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="text-[12px] text-[#64748B] tabular-nums">
                    {template.category} · {template.lessons} lessons · {template.duration}
                  </div>
                  <h3 className="mt-1.5 font-display text-[17px] font-semibold text-[#101B35]">
                    {template.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[14px] leading-relaxed text-[#64748B]">
                    {template.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenAuth('signup')}
                    className="mt-5 w-full rounded-lg border border-[#EAECEF] bg-white py-2.5 text-[13.5px] font-semibold text-[#101B35] hover:border-[#42BC24] hover:bg-[#F0FBEF]/60 transition-colors"
                  >
                    Use Template Structure
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ai-assistant" className="bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#247812]">AI Assistant</p>
            <h2 className="mt-2 text-[28px] font-bold text-[#101B35]">
              Editorial support built right beside your lesson
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">
              Draft lesson outlines, clarify dense phrasing, and generate knowledge check prompts
              without losing your team’s voice or subject-matter accuracy.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AiAuthoringShowcase />
          </div>
        </div>
      </section>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="Explore Platform" secondaryTo="/platform" />
    </>
  );
}
