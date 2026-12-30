import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bold,
  Check,
  Image as ImageIcon,
  Italic,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react';
import { ImageWithFallback } from '../ImageWithFallback';

/* A. Course Editor Mockup */
export function CourseEditorShowcase() {
  const [blocks, setBlocks] = useState([
    { id: 'b1', type: 'Heading & Intro', preview: 'Module 2: Workplace Security Foundations', accent: 'bg-[#42BC24]' },
    { id: 'b2', type: 'Media Block', preview: 'Annotated diagram · Clean desk standards', accent: 'bg-[#2563EB]' },
    { id: 'b3', type: 'Checklist Block', preview: '3 actions before leaving a shared workstation', accent: 'bg-[#D97706]' },
  ]);

  const moveBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= blocks.length) return;
    const next = [...blocks];
    [next[index], next[target]] = [next[target], next[index]];
    setBlocks(next);
  };

  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#ECFAE9] via-[#E2F7DD] to-[#D4F0FC] p-5 sm:p-7 border border-[#CDEBC6]">
      <div className="rounded-2xl border border-white/80 bg-white overflow-hidden shadow-[0_14px_36px_rgba(16,27,53,0.08)]">
        <div className="flex items-center justify-between border-b border-[#E3E8EF] bg-[#F7F9FC] px-4 py-2.5">
          <div className="flex items-center gap-3 text-[#55657E]">
            <Bold className="h-3.5 w-3.5" />
            <Italic className="h-3.5 w-3.5" />
            <ImageIcon className="h-3.5 w-3.5" />
            <span className="h-3.5 w-px bg-[#DCE3EC]" aria-hidden="true" />
            <span className="text-[12px] font-semibold text-[#101B35]">Rich text &amp; blocks</span>
          </div>
          <span className="text-[11px] text-[#247812] font-semibold">Use arrows to reorder</span>
        </div>

        <div className="p-4 space-y-2.5">
          {blocks.map((block, index) => (
            <div
              key={block.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E3E8EF] bg-white px-3.5 py-3 transition-colors hover:border-[#42BC24]/60"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={`h-8 w-1.5 rounded-full shrink-0 ${block.accent}`} aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-[#55657E]">
                    0{index + 1} · {block.type}
                  </div>
                  <div className="mt-0.5 truncate text-[13.5px] font-semibold text-[#101B35]">
                    {block.preview}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  aria-label={`Move ${block.type} up`}
                  disabled={index === 0}
                  onClick={() => moveBlock(index, -1)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E3E8EF] text-[#101B35] disabled:opacity-35 hover:bg-[#ECFAE9]"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={`Move ${block.type} down`}
                  disabled={index === blocks.length - 1}
                  onClick={() => moveBlock(index, 1)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#E3E8EF] text-[#101B35] disabled:opacity-35 hover:bg-[#ECFAE9]"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* B. Interactive Learning Quiz Mockup */
export function InteractiveQuizShowcase() {
  const [questionType, setQuestionType] = useState<'mcq' | 'tf'>('mcq');
  const [mcqChoice, setMcqChoice] = useState<number | null>(1);
  const [tfChoice, setTfChoice] = useState<boolean | null>(true);

  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#EDF5FF] via-[#E4EFFE] to-[#EDE9FE] p-5 sm:p-7 border border-[#CFE0F8]">
      <div className="rounded-2xl border border-white/80 bg-white p-5 shadow-[0_14px_36px_rgba(16,27,53,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E3E8EF]">
          <span className="font-display text-[13px] font-semibold text-[#101B35]">
            Knowledge Check Preview
          </span>
          <div className="inline-flex rounded-lg border border-[#DCE3EC] bg-[#F7F9FC] p-0.5">
            <button
              type="button"
              onClick={() => setQuestionType('mcq')}
              className={`rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors ${
                questionType === 'mcq'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[#55657E] hover:text-[#101B35]'
              }`}
            >
              Multiple choice
            </button>
            <button
              type="button"
              onClick={() => setQuestionType('tf')}
              className={`rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors ${
                questionType === 'tf'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[#55657E] hover:text-[#101B35]'
              }`}
            >
              True / False
            </button>
          </div>
        </div>

        {questionType === 'mcq' ? (
          <div className="mt-4">
            <p className="text-[14px] font-semibold text-[#101B35]">
              When preparing a compliance update for a global team, what improves completion most?
            </p>
            <div className="mt-3 space-y-2">
              {[
                'Sending one 60-page PDF attachment',
                'Splitting guidance into concise lessons with checks',
                'Removing examples so every page is shorter',
              ].map((option, idx) => {
                const selected = mcqChoice === idx;
                const isCorrect = idx === 1;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setMcqChoice(idx)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-[13px] transition-colors ${
                      selected
                        ? isCorrect
                          ? 'border-[#42BC24] bg-[#ECFAE9] text-[#101B35] font-medium'
                          : 'border-[#101B35] bg-[#F7F9FC] text-[#101B35]'
                        : 'border-[#E3E8EF] bg-white text-[#55657E] hover:text-[#101B35]'
                    }`}
                  >
                    <span>{option}</span>
                    {selected && isCorrect && (
                      <Check className="h-4 w-4 text-[#247812] shrink-0" strokeWidth={2.5} />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 rounded-lg bg-[#EDF5FF] px-3.5 py-2.5 text-[12.5px] text-[#101B35]">
              {mcqChoice === 1
                ? 'Feedback: Correct. Modular lessons and brief knowledge checks help learners apply policy rules right away.'
                : 'Feedback: Try again. Short lessons with active checks consistently outperform long static attachments.'}
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-[14px] font-semibold text-[#101B35]">
              Learners benefit from immediate feedback explanations right after submitting an answer.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {[true, false].map((val) => {
                const selected = tfChoice === val;
                return (
                  <button
                    key={String(val)}
                    type="button"
                    onClick={() => setTfChoice(val)}
                    className={`rounded-lg border py-3 text-[13.5px] font-semibold transition-colors ${
                      selected && val === true
                        ? 'border-[#42BC24] bg-[#ECFAE9] text-[#101B35]'
                        : selected
                        ? 'border-[#101B35] bg-[#F7F9FC] text-[#101B35]'
                        : 'border-[#E3E8EF] bg-white text-[#55657E]'
                    }`}
                  >
                    {val ? 'True' : 'False'}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 rounded-lg bg-[#EDF5FF] px-3.5 py-2.5 text-[12.5px] text-[#101B35]">
              {tfChoice === true
                ? 'Feedback: Correct. Timely explanations clarify misconceptions while the scenario is fresh.'
                : 'Feedback: Try again. Delayed or missing feedback makes it harder for learners to adjust.'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* C. AI Course Creation Mockup */
export function AiAuthoringShowcase() {
  const [tab, setTab] = useState<'outline' | 'improve' | 'quiz'>('outline');

  const content = {
    outline: {
      prompt: 'Outline a 3-lesson course on constructive manager feedback.',
      items: [
        'Lesson 1 · Setting clear expectations before projects begin',
        'Lesson 2 · Structuring balanced 1-on-1 feedback conversations',
        'Lesson 3 · Following up on agreed coaching milestones',
      ],
    },
    improve: {
      prompt: 'Clarify this policy paragraph for new hires joining remotely.',
      items: [
        'Tightened passive sentences into plain, actionable instructions',
        'Added a brief summary line at the top for mobile scanning',
        'Flagged one undefined acronym for quick glossary review',
      ],
    },
    quiz: {
      prompt: 'Draft 3 knowledge check ideas from Lesson 2 notes.',
      items: [
        'Scenario · Addressing missed deadlines without blame',
        'Multiple choice · Timing private vs. team-wide recognition',
        'True / False · Documenting clear next steps after check-ins',
      ],
    },
  };

  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#F3F0FF] via-[#EAE5FF] to-[#FFF2E2] p-5 sm:p-7 border border-[#DDD5FE]">
      <div className="rounded-2xl border border-white/80 bg-white p-5 shadow-[0_14px_36px_rgba(16,27,53,0.08)]">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E3E8EF]">
          <div className="flex items-center gap-2 font-display text-[13px] font-semibold text-[#101B35]">
            <Sparkles className="h-4 w-4 text-[#6D28D9]" />
            <span>CoCraf AI Assistant Preview</span>
          </div>
          <div className="inline-flex rounded-lg border border-[#DCE3EC] bg-[#F7F9FC] p-0.5">
            {(
              [
                { id: 'outline', label: 'Outline' },
                { id: 'improve', label: 'Improve' },
                { id: 'quiz', label: 'Quiz drafts' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors ${
                  tab === t.id
                    ? 'bg-[#6D28D9] text-white'
                    : 'text-[#55657E] hover:text-[#101B35]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-[#E5DEFF] bg-[#F6F3FF] px-3.5 py-2.5 text-[12.5px] text-[#55657E]">
          Prompt: <span className="text-[#101B35] font-medium">{content[tab].prompt}</span>
        </div>

        <div className="mt-3.5 space-y-2">
          {content[tab].items.map((item) => (
            <div
              key={item}
              className="flex items-start gap-2.5 rounded-lg border border-[#E3E8EF] bg-white px-3.5 py-2.5 text-[13px] text-[#101B35]"
            >
              <Check className="h-4 w-4 shrink-0 text-[#42BC24] mt-0.5" strokeWidth={2.5} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* D. Responsive Preview Mockup */
export function ResponsivePreviewShowcase() {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const frameWidth =
    device === 'desktop' ? 'w-full' : device === 'tablet' ? 'w-[78%]' : 'w-[52%] min-w-[230px]';

  return (
    <div className="rounded-3xl bg-gradient-to-br from-[#FFF7E8] via-[#FFEFD5] to-[#EAFBF8] p-5 sm:p-7 border border-[#F5E0BC]">
      <div className="mb-4 flex items-center justify-center gap-1 rounded-xl border border-white/80 bg-white p-1 w-fit mx-auto shadow-[0_4px_14px_rgba(16,27,53,0.06)]">
        {(
          [
            { id: 'desktop', label: 'Desktop', icon: Monitor },
            { id: 'tablet', label: 'Tablet', icon: Tablet },
            { id: 'mobile', label: 'Mobile', icon: Smartphone },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = device === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setDevice(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-medium transition-colors ${
                active ? 'bg-[#101B35] text-white' : 'text-[#55657E] hover:text-[#101B35]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-center">
        <div
          className={`${frameWidth} overflow-hidden rounded-2xl border border-white/90 bg-white shadow-[0_14px_34px_rgba(16,27,53,0.1)] transition-all duration-200`}
        >
          <div className="aspect-[16/8] w-full overflow-hidden bg-[#ECFAE9]">
            <ImageWithFallback
              src="/src/assets/images/template_leadership_1798614844728.jpg"
              alt="Responsive preview of a leadership training lesson"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-4">
            <div className="h-1.5 w-full rounded-full bg-[#E3E8EF] overflow-hidden mb-3">
              <div className="h-full w-2/3 rounded-full bg-[#42BC24]" />
            </div>
            <div className="text-[11px] font-semibold text-[#B45309]">
              Leadership Training · {device.charAt(0).toUpperCase() + device.slice(1)} view
            </div>
            <h4 className="mt-1 font-display text-[15px] font-bold text-[#101B35]">
              Running Focused Team Retrospectives
            </h4>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[#55657E]">
              Typography, images, and lesson navigation automatically reflow to match the screen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
