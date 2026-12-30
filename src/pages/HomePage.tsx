import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  Briefcase,
  Check,
  FileCode2,
  GraduationCap,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  Link2,
  MessageSquareText,
  MousePointerClick,
  PenTool,
  Play,
  Share2,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  AUDIENCE_SEGMENTS,
  COURSE_TEMPLATES,
  FAQ_ITEMS,
  PUBLISHING_CAPABILITIES,
} from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { HeroEditorMockup } from '../components/mockups/HeroEditorMockup';
import {
  AiAuthoringShowcase,
  CourseEditorShowcase,
  InteractiveQuizShowcase,
  ResponsivePreviewShowcase,
} from '../components/mockups/ProductShowcases';
import { CollaborationMockup } from '../components/mockups/CollaborationMockup';
import { PricingSection } from '../components/PricingSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaSection } from '../components/CtaSection';

interface HomePageProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onOpenDemo: () => void;
}

const AUDIENCE_STYLES = [
  { icon: Briefcase, bg: 'bg-[#ECFAE9]', ink: 'text-[#247812]' },
  { icon: GraduationCap, bg: 'bg-[#EDF5FF]', ink: 'text-[#1D4ED8]' },
  { icon: PenTool, bg: 'bg-[#F3F0FF]', ink: 'text-[#6D28D9]' },
  { icon: BookOpenCheck, bg: 'bg-[#FFF7E8]', ink: 'text-[#B45309]' },
];

const PUBLISHING_STYLES = [
  { icon: FileCode2, bg: 'bg-[#ECFAE9]', ink: 'text-[#247812]' },
  { icon: Smartphone, bg: 'bg-[#EDF5FF]', ink: 'text-[#1D4ED8]' },
  { icon: Share2, bg: 'bg-[#F3F0FF]', ink: 'text-[#6D28D9]' },
  { icon: Layers, bg: 'bg-[#FFF7E8]', ink: 'text-[#B45309]' },
  { icon: Link2, bg: 'bg-[#EAFBF8]', ink: 'text-[#0F766E]' },
  { icon: LayoutGrid, bg: 'bg-[#EDF5FF]', ink: 'text-[#1D4ED8]' },
];

export function HomePage({ onOpenAuth, onOpenDemo }: HomePageProps) {
  const [selectedExportId, setSelectedExportId] = useState(PUBLISHING_CAPABILITIES[0].id);
  const selectedExport =
    PUBLISHING_CAPABILITIES.find((item) => item.id === selectedExportId) ??
    PUBLISHING_CAPABILITIES[0];

  const featuredTemplates = COURSE_TEMPLATES.slice(0, 2);
  const secondaryTemplates = COURSE_TEMPLATES.slice(2);

  return (
    <>
      <SeoHead
        title="CoCraf – Build Online Learning Courses Without Coding"
        description="Create engaging eLearning experiences with CoCraf. Build interactive courses, quizzes, and templates, collaborate with teams, and publish responsive learning content."
        path="/"
      />

      {/* Section 1: Hero with Design-Tool Dot Canvas & Soft Color Aura */}
      <section className="relative overflow-hidden border-b border-[#E3E8EF] bg-hero-aura">
        <div
          className="pointer-events-none absolute inset-0 bg-design-dots opacity-45"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 items-center">
            <div className="lg:col-span-5 animate-subtle-enter">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#247812]">
                <span className="h-[2.5px] w-6 rounded-full bg-[#42BC24]" aria-hidden="true" />
                <span>Create. Teach. Inspire.</span>
              </div>

              <h1 className="mt-4 text-[clamp(2.25rem,3.8vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#101B35]">
                Build Amazing Online Courses Without Coding
              </h1>

              <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.65] text-[#55657E]">
                Create engaging eLearning experiences with CoCraf. Design interactive courses, add
                quizzes, collaborate with your team and publish learning content effortlessly.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#42BC24] px-6 py-3.5 text-[15px] font-semibold text-[#101B35] hover:bg-[#52D033] shadow-[0_8px_22px_rgba(66,188,36,0.28)] whitespace-nowrap transition-all duration-150"
                >
                  <span>Start Creating Free</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE3EC] bg-white px-5 py-3.5 text-[15px] font-medium text-[#101B35] hover:bg-[#F7F9FC] whitespace-nowrap transition-colors duration-150"
                >
                  <Play className="h-3.5 w-3.5 text-[#247812] fill-current" />
                  <span>Watch Demo</span>
                </button>
              </div>

              <p className="mt-6 text-[13px] font-medium text-[#55657E]">
                Simple to create. Powerful to deliver.
              </p>
            </div>

            <div className="lg:col-span-7">
              <HeroEditorMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Key Features — Asymmetric Colorful Bento Grid (no repeating identical cards) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#247812]">
              <span className="h-[2.5px] w-5 rounded-full bg-[#42BC24]" aria-hidden="true" />
              <span>Authoring Toolkit</span>
            </div>
            <h2 className="mt-2.5 text-[28px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#101B35]">
              Everything You Need to Create Better Learning
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#55657E]">
              Powerful tools that make course creation simple, collaborative and effective.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Wide Dark Navy Marquee Bento Panel */}
            <div className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-3xl bg-[#101B35] p-7 sm:p-8 text-white relative">
              <div
                className="pointer-events-none absolute inset-0 bg-design-grid-dark opacity-50"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#42BC24] text-[#101B35]">
                  <LayoutGrid className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-5 font-display text-[22px] sm:text-[25px] font-bold text-white">
                  Drag &amp; Drop Editor
                </h3>
                <p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-[#B9C6DC]">
                  Create professional courses with simple, structured content blocks that stay
                  balanced on every screen size.
                </p>
              </div>
              <div className="relative z-10 mt-7 grid grid-cols-3 gap-3">
                {[
                  { label: 'Text block', bar: 'bg-[#42BC24]' },
                  { label: 'Media frame', bar: 'bg-[#60A5FA]' },
                  { label: 'Quiz card', bar: 'bg-[#FBBF24]' },
                ].map((b) => (
                  <div
                    key={b.label}
                    className="rounded-xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-[2px]"
                  >
                    <div className={`h-1.5 w-8 rounded-full ${b.bar}`} />
                    <div className="mt-2 text-[12px] font-medium text-white/90">{b.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fresh Mint AI Bento Panel */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#ECFAE9] border border-[#CBEBC5] p-7 sm:p-8">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#247812] shadow-[0_2px_8px_rgba(16,27,53,0.06)]">
                  <Sparkles className="h-5 w-5" strokeWidth={1.9} />
                </div>
                <h3 className="mt-5 font-display text-[21px] font-bold text-[#101B35]">
                  AI-Powered Authoring
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#334A3C]">
                  Generate lesson outlines and refine course content faster with guided AI
                  assistance built beside your draft.
                </p>
              </div>
              <div className="mt-6 space-y-2 rounded-2xl bg-white/85 p-3.5 border border-[#D4EED0]">
                <div className="text-[11px] font-semibold text-[#247812]">Quick draft prompts</div>
                <div className="text-[12.5px] font-medium text-[#101B35]">
                  “Turn policy notes into 3 short lessons”
                </div>
                <div className="text-[12.5px] text-[#55657E]">
                  “Suggest 2 scenario questions with feedback”
                </div>
              </div>
            </div>

            {/* Three Distinct Tinted Compact Cards */}
            <div className="lg:col-span-4 rounded-3xl bg-[#EDF5FF] border border-[#CFE0F8] p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1D4ED8] shadow-[0_2px_8px_rgba(16,27,53,0.05)]">
                <MousePointerClick className="h-5 w-5" strokeWidth={1.9} />
              </div>
              <h3 className="mt-5 font-display text-[19px] font-bold text-[#101B35]">
                Interactive Learning
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#425573]">
                Add quizzes, assessments, and engaging knowledge checks with instant explanations.
              </p>
            </div>

            <div className="lg:col-span-4 rounded-3xl bg-[#FFF7E8] border border-[#F5E0BC] p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#B45309] shadow-[0_2px_8px_rgba(16,27,53,0.05)]">
                <LayoutTemplate className="h-5 w-5" strokeWidth={1.9} />
              </div>
              <h3 className="mt-5 font-display text-[19px] font-bold text-[#101B35]">
                Ready-Made Templates
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#6B5432]">
                Start creating faster with professionally structured templates for real training
                topics.
              </p>
            </div>

            <div className="lg:col-span-4 rounded-3xl bg-[#F3F0FF] border border-[#DDD5FE] p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#6D28D9] shadow-[0_2px_8px_rgba(16,27,53,0.05)]">
                <FileCode2 className="h-5 w-5" strokeWidth={1.9} />
              </div>
              <h3 className="mt-5 font-display text-[19px] font-bold text-[#101B35]">
                SCORM &amp; xAPI Ready
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#514273]">
                Prepare learning content around portable standards for compatible LMS platforms.
              </p>
            </div>

            {/* Full-Width Horizontal Spotlight Strip for Team Collaboration */}
            <div className="lg:col-span-12 flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-3xl bg-[#EAFBF8] border border-[#C6EDE5] p-7 sm:px-9">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white">
                  <Users className="h-5 w-5" strokeWidth={1.9} />
                </div>
                <div>
                  <h3 className="font-display text-[20px] font-bold text-[#101B35]">
                    Team Collaboration &amp; Version Safety
                  </h3>
                  <p className="mt-1 max-w-[58ch] text-[14.5px] text-[#355551]">
                    Work together with shared workspaces, editing permissions, reviewer notes, and
                    backward-compatible version history.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="flex -space-x-2" aria-hidden="true">
                  {[
                    { initials: 'ER', bg: 'bg-[#101B35] text-white' },
                    { initials: 'MT', bg: 'bg-[#42BC24] text-[#101B35]' },
                    { initials: 'PS', bg: 'bg-[#1D4ED8] text-white' },
                  ].map((m) => (
                    <span
                      key={m.initials}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#EAFBF8] text-[11px] font-bold ${m.bg}`}
                    >
                      {m.initials}
                    </span>
                  ))}
                </div>
                <Link
                  to="/platform/collaboration"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0F766E] hover:text-[#101B35] whitespace-nowrap"
                >
                  <span>Explore workflow</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: How CoCraf Works — Deep Navy Contrast Band */}
      <section className="relative overflow-hidden bg-[#101B35] py-20 lg:py-24 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-design-grid-dark opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-56 w-[600px] -translate-x-1/2 rounded-full bg-[#42BC24]/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[28px] sm:text-[38px] font-bold tracking-[-0.025em] text-white">
              Create. Preview. Publish.
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#B9C6DC]">
              Go from an idea to an impactful learning experience in just a few simple steps.
            </p>
          </div>

          <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div
              className="hidden md:block absolute left-[16%] right-[16%] top-[28px] h-px bg-gradient-to-r from-[#42BC24]/40 via-white/25 to-[#60A5FA]/40"
              aria-hidden="true"
            />
            {[
              {
                step: '01',
                title: 'Build',
                description:
                  'Choose a template and create your course using the intuitive block-based editor.',
                badge: 'bg-[#42BC24] text-[#101B35]',
              },
              {
                step: '02',
                title: 'Preview',
                description:
                  'Check how your course looks and reads across desktop, tablet, and mobile devices.',
                badge: 'bg-[#60A5FA] text-[#101B35]',
              },
              {
                step: '03',
                title: 'Publish',
                description:
                  'Export or share your finished course using supported web and LMS publishing formats.',
                badge: 'bg-[#FBBF24] text-[#101B35]',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col items-center text-center px-3"
              >
                <div
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl font-mono text-[15px] font-semibold tabular-nums shadow-[0_10px_28px_rgba(0,0,0,0.28)] ${item.badge}`}
                >
                  {item.step}
                </div>
                <h3 className="mt-5 font-display text-[21px] font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[30ch] text-[15px] leading-relaxed text-[#B9C6DC]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Product Showcase — Color-Framed Alternating Feature Stories */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E3E8EF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[28px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#101B35]">
              Powerful Tools. Simple Course Creation.
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#55657E]">
              Every stage of authoring—writing, interactivity, drafting assistance, and responsive
              testing—lives in one vibrant, focused workspace.
            </p>
          </div>

          <div className="mt-14 space-y-20 lg:space-y-24">
            {/* A. Course Editor */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-semibold text-[#247812]">01. Course Editor</p>
                <h3 className="mt-2 text-[24px] sm:text-[30px] font-bold text-[#101B35]">
                  Build structured lessons without fighting slide layouts
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#55657E]">
                  Arrange content blocks effortlessly so every module maintains clean hierarchy,
                  consistent margins, and comfortable reading rhythm.
                </p>
                <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#101B35]">
                  {[
                    'Content block editor with instant reorder controls',
                    'Rich text editing for headings, lists, and notes',
                    'Organized media slots and course structure outline',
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

            {/* B. Interactive Learning */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 lg:order-1 order-2">
                <InteractiveQuizShowcase />
              </div>
              <div className="lg:col-span-5 lg:order-2 order-1">
                <p className="text-[13px] font-semibold text-[#1D4ED8]">
                  02. Interactive Learning
                </p>
                <h3 className="mt-2 text-[24px] sm:text-[30px] font-bold text-[#101B35]">
                  Turn passive reading into active understanding
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#55657E]">
                  Check comprehension right inside each lesson using clear question formats paired
                  with timely explanations.
                </p>
                <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#101B35]">
                  {[
                    'Multiple-choice and true/false questions',
                    'Low-stakes knowledge checks between sections',
                    'Customizable assessments and learner feedback',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#1D4ED8] shrink-0 mt-1" strokeWidth={2.5} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* C. AI Course Creation */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-semibold text-[#6D28D9]">03. AI Course Creation</p>
                <h3 className="mt-2 text-[24px] sm:text-[30px] font-bold text-[#101B35]">
                  Move past the blank page with guided drafting
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#55657E]">
                  Use AI assistance as an editorial partner to shape lesson outlines, tighten dense
                  paragraphs, and brainstorm quiz prompts while keeping full author control.
                </p>
                <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#101B35]">
                  {[
                    'Generate structured lesson outlines from goals',
                    'Refine existing text for clarity and tone',
                    'Draft quiz questions tied to lesson takeaways',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#6D28D9] shrink-0 mt-1" strokeWidth={2.5} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-7">
                <AiAuthoringShowcase />
              </div>
            </div>

            {/* D. Responsive Preview */}
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 lg:order-1 order-2">
                <ResponsivePreviewShowcase />
              </div>
              <div className="lg:col-span-5 lg:order-2 order-1">
                <p className="text-[13px] font-semibold text-[#B45309]">04. Responsive Preview</p>
                <h3 className="mt-2 text-[24px] sm:text-[30px] font-bold text-[#101B35]">
                  Author once and verify across every screen size
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#55657E]">
                  Inspect how your lessons reflow on desktops, tablets, and phones before sharing
                  with learners—no separate mobile redesign needed.
                </p>
                <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#101B35]">
                  {[
                    'One-click desktop, tablet, and mobile preview',
                    'Automatic typography and media reflow',
                    'Comfortable touch targets for phone learners',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#B45309] shrink-0 mt-1" strokeWidth={2.5} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Templates — Editorial Mixed Layout (2 Wide Featured + 4 Compact Tiles) */}
      <section className="bg-[#F7F9FC] py-20 lg:py-24 border-b border-[#E3E8EF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#1D4ED8]">
                <span className="h-[2.5px] w-5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                <span>Content Library</span>
              </div>
              <h2 className="mt-2.5 text-[28px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#101B35]">
                Start Faster with Ready-Made Templates
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#55657E]">
                Explore professionally designed course templates and customise them to match your
                learning goals.
              </p>
            </div>
            <Link
              to="/products/templates"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#101B35] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#1B2B52] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Explore Templates</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 2 Featured Wide Horizontal Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {featuredTemplates.map((template, idx) => (
              <Link
                key={template.id}
                to="/products/templates"
                className={`group grid grid-cols-1 sm:grid-cols-12 overflow-hidden rounded-3xl border transition-all duration-200 hover:-translate-y-0.5 ${
                  idx === 0
                    ? 'bg-[#ECFAE9] border-[#CBEBC5]'
                    : 'bg-[#FFF7E8] border-[#F5E0BC]'
                }`}
              >
                <div className="sm:col-span-6 aspect-[4/3] sm:aspect-auto w-full overflow-hidden">
                  <ImageWithFallback
                    src={template.image}
                    alt={template.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="sm:col-span-6 flex flex-col justify-between p-6">
                  <div>
                    <div className="text-[12px] font-medium text-[#55657E] tabular-nums">
                      {template.category} · {template.lessons} lessons · {template.duration}
                    </div>
                    <h3 className="mt-2 font-display text-[20px] font-bold text-[#101B35]">
                      {template.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
                      {template.description}
                    </p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#101B35]">
                    <span>Preview template</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* 4 Compact Photo-Overlay Editorial Tiles */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {secondaryTemplates.map((template) => (
              <Link
                key={template.id}
                to="/products/templates"
                className="group relative overflow-hidden rounded-2xl aspect-[4/4.3] bg-[#101B35]"
              >
                <ImageWithFallback
                  src={template.image}
                  alt={template.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#101B35]/90 via-[#101B35]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="text-[11.5px] text-white/80 tabular-nums">
                    {template.category} · {template.duration}
                  </div>
                  <h3 className="mt-1 font-display text-[17px] font-bold text-white leading-snug">
                    {template.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Designed for Every Learning Team — Open 2x2 Editorial Split (no boxed card clones) */}
      <section className="bg-white py-20 lg:py-24 border-b border-[#E3E8EF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#6D28D9]">
                <span className="h-[2.5px] w-5 rounded-full bg-[#7C3AED]" aria-hidden="true" />
                <span>Who It’s For</span>
              </div>
              <h2 className="mt-2.5 text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#101B35]">
                One Platform. Multiple Learning Possibilities.
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#55657E]">
                Built to stay approachable for subject-matter experts while keeping structure
                flexible enough for dedicated learning teams.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {AUDIENCE_SEGMENTS.map((segment, index) => {
                const style = AUDIENCE_STYLES[index];
                const Icon = style.icon;
                return (
                  <div
                    key={segment.id}
                    className="pt-6 border-t border-[#E3E8EF] flex flex-col"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.bg} ${style.ink}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </div>
                    <h3 className="mt-4 font-display text-[19px] font-bold text-[#101B35]">
                      {segment.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#55657E]">
                      {segment.description}
                    </p>
                    <div className="mt-3 text-[12.5px] font-medium text-[#101B35]">
                      {segment.outcomes.join(' · ')}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Publishing & Integrations — Interactive Dark Export Hub + Tinted List */}
      <section className="bg-[#EDF5FF] py-20 lg:py-24 border-b border-[#CFE0F8]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-[28px] sm:text-[38px] font-bold tracking-[-0.025em] text-[#101B35]">
              Create Once. Share Your Learning Everywhere.
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#425573]">
              CoCraf is architected around portable web and eLearning standards. Select any export
              option below to inspect its current specification status.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 rounded-3xl bg-[#101B35] p-7 text-white shadow-[0_18px_42px_rgba(16,27,53,0.16)]">
              <div className="text-[12px] font-medium text-[#6EE84E]">
                {selectedExport.availability}
              </div>
              <h3 className="mt-2 font-display text-[24px] font-bold text-white">
                {selectedExport.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#C2CEE2]">
                {selectedExport.description}
              </p>

              <div className="mt-7 pt-5 border-t border-white/15 flex items-center justify-between text-[13px] text-[#9FB1CE]">
                <span>Package target</span>
                <span className="font-mono text-white">{selectedExport.id.toUpperCase()}</span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {PUBLISHING_CAPABILITIES.map((cap, index) => {
                const style = PUBLISHING_STYLES[index];
                const Icon = style.icon;
                const active = cap.id === selectedExportId;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setSelectedExportId(cap.id)}
                    className={`flex items-start gap-3.5 rounded-2xl p-4 text-left transition-all duration-150 ${
                      active
                        ? 'bg-white border-2 border-[#101B35] shadow-[0_8px_24px_rgba(16,27,53,0.08)]'
                        : 'bg-white/75 border border-[#CFE0F8] hover:bg-white'
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.bg} ${style.ink}`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={2} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-[15px] font-bold text-[#101B35]">
                        {cap.title}
                      </div>
                      <div className="mt-0.5 text-[12px] text-[#55657E]">{cap.availability}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Collaboration — Fresh Soft Mint Band */}
      <section className="bg-[#ECFAE9] py-20 lg:py-24 border-b border-[#CBEBC5]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#247812]">
                <span className="h-[2.5px] w-5 rounded-full bg-[#42BC24]" aria-hidden="true" />
                <span>Team Workflow</span>
              </div>
              <h2 className="mt-2.5 text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#101B35]">
                Better Collaboration. Better Learning.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#334A3C]">
                Keep authors, subject-matter experts, and reviewers aligned inside structured
                shared projects—while protecting older course versions and backward compatibility.
              </p>

              <ul className="mt-6 space-y-3 text-[14.5px] text-[#101B35]">
                {[
                  { label: 'Team workspaces & shared folders', icon: Users },
                  { label: 'Course editing & review permissions', icon: Check },
                  { label: 'Contextual review and feedback notes', icon: MessageSquareText },
                  { label: 'Course version history & rollback', icon: Layers },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label} className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#247812]">
                        <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </span>
                      <span>{item.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-8">
              <CollaborationMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Pricing — Soft Atmospheric Gradient Canvas */}
      <section className="bg-gradient-to-b from-[#F7F9FC] via-[#FFFFFF] to-[#F7F9FC] py-20 lg:py-24 border-b border-[#E3E8EF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <PricingSection onOpenAuth={onOpenAuth} showComparison={true} showHeading={true} />
        </div>
      </section>

      {/* Section 10: FAQ */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.025em] text-[#101B35]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-[16px] text-[#55657E]">
              Clear answers about authoring, interactivity, collaboration, and publishing.
            </p>
          </div>
          <FaqAccordion items={FAQ_ITEMS} defaultOpenId="what-is-cocraf" />
        </div>
      </section>

      {/* Section 11: Dark Navy Final CTA */}
      <CtaSection onOpenAuth={onOpenAuth} />
    </>
  );
}
