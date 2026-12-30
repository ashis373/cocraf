import { FormEvent, useEffect, useState } from 'react';
import { Check, Info, Layers, MonitorSmartphone, Sparkles, X } from 'lucide-react';
import { Logo } from './Logo';

export type ModalMode = 'login' | 'signup' | 'demo' | null;

interface ActionModalProps {
  mode: ModalMode;
  onClose: () => void;
  onSwitchMode: (mode: 'login' | 'signup' | 'demo') => void;
}

const DEMO_CHAPTERS = [
  {
    id: 'build',
    title: '01. Structured Authoring',
    summary:
      'Compose lessons with clean headings, rich text, media blocks, callouts, and dividers—no HTML or slide layouts to manage.',
    icon: Layers,
    previewTitle: 'Lesson 2: Conducting Effective 1-on-1 Check-ins',
    blocks: [
      'Objective block — Define 2 takeaways before starting',
      'Image & caption — Visual conversation guide',
      'Interactive accordion — Coaching prompt examples',
    ],
  },
  {
    id: 'interact',
    title: '02. AI & Knowledge Checks',
    summary:
      'Draft lesson outlines faster and turn key policies into multiple-choice or true/false checks with constructive feedback.',
    icon: Sparkles,
    previewTitle: 'Draft Check: Listening Before Advising',
    blocks: [
      'Scenario prompt — Team member flags timeline risk',
      '3 answer choices with immediate explanation text',
      'Pass threshold adjustable in course settings',
    ],
  },
  {
    id: 'publish',
    title: '03. Preview & Export',
    summary:
      'Verify readability on desktop, tablet, and mobile screens before preparing HTML5 or LMS-compatible export packages.',
    icon: MonitorSmartphone,
    previewTitle: 'Ready for Responsive Review',
    blocks: [
      'Desktop, tablet, and phone layouts checked',
      'Version checkpoint saved before release',
      'Standards-oriented HTML5 / SCORM target spec',
    ],
  },
];

export function ActionModal({ mode, onClose, onSwitchMode }: ActionModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [validated, setValidated] = useState(false);
  const [demoChapter, setDemoChapter] = useState('build');

  useEffect(() => {
    setError('');
    setValidated(false);
  }, [mode]);

  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mode, onClose]);

  if (!mode) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setValidated(false);

    if (mode === 'signup' && name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid work or personal email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setValidated(true);
  };

  const activeChapter = DEMO_CHAPTERS.find((c) => c.id === demoChapter) ?? DEMO_CHAPTERS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B35]/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-label={
        mode === 'demo'
          ? 'Interactive CoCraf product walkthrough'
          : mode === 'login'
          ? 'Log in to CoCraf'
          : 'Create your CoCraf workspace'
      }
      onClick={onClose}
    >
      <div
        className={`relative w-full rounded-2xl border border-[#EAECEF] bg-white shadow-[0_24px_60px_rgba(16,27,53,0.16)] overflow-hidden animate-subtle-enter ${
          mode === 'demo' ? 'max-w-3xl' : 'max-w-md'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#EAECEF] px-6 py-4">
          <Logo />
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#101B35]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {mode === 'demo' ? (
          <div className="p-6 sm:p-8">
            <div className="max-w-xl">
              <p className="text-[13px] font-medium text-[#247812]">Interactive Walkthrough</p>
              <h2 className="mt-1 font-display text-[22px] font-bold text-[#101B35]">
                See how a course comes together in CoCraf
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-12">
              <div className="md:col-span-5 space-y-2">
                {DEMO_CHAPTERS.map((chapter) => {
                  const Icon = chapter.icon;
                  const active = chapter.id === demoChapter;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setDemoChapter(chapter.id)}
                      className={`w-full rounded-xl border p-3.5 text-left transition-colors duration-150 ${
                        active
                          ? 'border-[#42BC24] bg-[#F0FBEF]/70'
                          : 'border-[#EAECEF] bg-white hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[#247812]' : 'text-[#64748B]'
                          }`}
                        />
                        <span className="font-display text-[14px] font-semibold text-[#101B35]">
                          {chapter.title}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-snug text-[#64748B]">
                        {chapter.summary}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="md:col-span-7 flex flex-col justify-between rounded-xl border border-[#EAECEF] bg-[#F8FAFC] p-5">
                <div>
                  <div className="text-[12px] font-medium text-[#64748B]">
                    Workspace preview · Onboarding &amp; Coaching
                  </div>
                  <h3 className="mt-2 font-display text-[17px] font-bold text-[#101B35]">
                    {activeChapter.previewTitle}
                  </h3>
                  <div className="mt-4 space-y-2.5">
                    {activeChapter.blocks.map((block) => (
                      <div
                        key={block}
                        className="flex items-start gap-2.5 rounded-lg border border-[#EAECEF] bg-white px-3.5 py-2.5 text-[13px] text-[#101B35]"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#42BC24] mt-0.5" strokeWidth={2.5} />
                        <span>{block}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-[#EAECEF]">
                  <span className="text-[12px] text-[#64748B]">
                    Sample interactive preview
                  </span>
                  <button
                    type="button"
                    onClick={() => onSwitchMode('signup')}
                    className="rounded-lg bg-[#42BC24] px-4 py-2 text-[13px] font-semibold text-[#101B35] hover:bg-[#37A61C] whitespace-nowrap"
                  >
                    Start Creating Free
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-7">
            <h2 className="font-display text-[22px] font-bold text-[#101B35]">
              {mode === 'login' ? 'Log in to CoCraf' : 'Create your free CoCraf account'}
            </h2>
            <p className="mt-1.5 text-[14px] text-[#64748B]">
              {mode === 'login'
                ? 'Access your course projects and review workspaces.'
                : 'Start organizing lessons, templates, and interactive checks.'}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-[13px] font-medium text-[#101B35]"
                  >
                    Full name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-lg border border-[#EAECEF] bg-white px-3.5 py-2.5 text-[14px] text-[#101B35] placeholder:text-[#94A3B8] focus:border-[#42BC24] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-[13px] font-medium text-[#101B35]"
                >
                  Email address
                </label>
                <input
                  id="modal-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-lg border border-[#EAECEF] bg-white px-3.5 py-2.5 text-[14px] text-[#101B35] placeholder:text-[#94A3B8] focus:border-[#42BC24] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-password"
                  className="block text-[13px] font-medium text-[#101B35]"
                >
                  Password
                </label>
                <input
                  id="modal-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="mt-1.5 w-full rounded-lg border border-[#EAECEF] bg-white px-3.5 py-2.5 text-[14px] text-[#101B35] placeholder:text-[#94A3B8] focus:border-[#42BC24] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] font-medium text-[#B91C1C]">
                  {error}
                </p>
              )}

              {validated && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-lg border border-[#D4E6D2] bg-[#F0FBEF] p-3 text-[13px] leading-snug text-[#101B35]"
                >
                  <Info className="h-4 w-4 shrink-0 text-[#247812] mt-0.5" />
                  <span>
                    Form details validated. Authentication is currently a frontend-ready preview
                    and is not connected to a live backend service yet, so no account session was
                    created.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-[#42BC24] py-2.5 px-4 text-[14px] font-semibold text-[#101B35] hover:bg-[#37A61C] transition-colors"
              >
                {mode === 'login' ? 'Continue to Log in' : 'Continue Free Setup'}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-[#EAECEF] text-center text-[13px] text-[#64748B]">
              {mode === 'login' ? (
                <>
                  New to CoCraf?{' '}
                  <button
                    type="button"
                    onClick={() => onSwitchMode('signup')}
                    className="font-semibold text-[#247812] hover:underline"
                  >
                    Start Creating Free
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => onSwitchMode('login')}
                    className="font-semibold text-[#247812] hover:underline"
                  >
                    Log in
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
