import { useState } from 'react';
import {
  AlignLeft,
  Bold,
  Check,
  Eye,
  HelpCircle,
  Image as ImageIcon,
  Italic,
  List,
  Play,
  SlidersHorizontal,
  Video,
} from 'lucide-react';
import { ImageWithFallback } from '../ImageWithFallback';

type BlockId = 'text' | 'media' | 'video' | 'quiz';

export function HeroEditorMockup() {
  const [activeBlock, setActiveBlock] = useState<BlockId>('text');
  const [previewMode, setPreviewMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(1);
  const [lockSequence, setLockSequence] = useState(true);

  const handleSave = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div
      className="w-full overflow-hidden rounded-2xl border border-[#EAECEF] bg-white shadow-[0_18px_48px_rgba(16,27,53,0.08)]"
      aria-label="Interactive preview of the CoCraf course authoring editor"
    >
      {/* Editor Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAECEF] bg-[#F8FAFC] px-4 py-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
          </div>
          <span className="truncate font-display text-[13px] font-semibold text-[#101B35]">
            New Hire Onboarding · Module 1
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setPreviewMode(!previewMode)}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap ${
              previewMode
                ? 'bg-[#101B35] text-white'
                : 'border border-[#EAECEF] bg-white text-[#101B35] hover:bg-[#F8FAFC]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{previewMode ? 'Edit' : 'Preview'}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowSettings(!showSettings)}
            aria-label="Toggle course settings"
            className={`inline-flex items-center justify-center rounded-md p-1.5 transition-colors ${
              showSettings
                ? 'bg-[#F0FBEF] text-[#247812] border border-[#D4E6D2]'
                : 'border border-[#EAECEF] bg-white text-[#64748B] hover:text-[#101B35]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1 rounded-md border border-[#EAECEF] bg-white px-2.5 py-1.5 text-[12px] font-medium text-[#101B35] hover:bg-[#F8FAFC] whitespace-nowrap"
          >
            {savedNotice ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#42BC24]" />
                <span>Saved</span>
              </>
            ) : (
              <span>Save</span>
            )}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-md bg-[#42BC24] px-2.5 py-1.5 text-[12px] font-semibold text-[#101B35] hover:bg-[#37A61C] whitespace-nowrap"
          >
            Publish
          </button>
        </div>
      </div>

      {/* Editor Body */}
      <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[390px]">
        {/* Left Outline */}
        {!previewMode && (
          <div className="sm:col-span-4 border-b sm:border-b-0 sm:border-r border-[#EAECEF] bg-[#F8FAFC]/60 p-3.5 space-y-3">
            <div className="flex items-center gap-2.5 rounded-lg border border-[#EAECEF] bg-white p-2">
              <div className="h-10 w-12 shrink-0 overflow-hidden rounded-md bg-[#F0FBEF]">
                <ImageWithFallback
                  src="/src/assets/images/template_onboarding_1798614842972.jpg"
                  alt="Onboarding course thumbnail"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="truncate font-display text-[12px] font-semibold text-[#101B35]">
                  Welcome Guide
                </div>
                <div className="text-[11px] text-[#64748B] tabular-nums">4 blocks · 8 min</div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="px-2 text-[11px] font-medium text-[#64748B]">Lesson blocks</div>
              {(
                [
                  { id: 'text', label: 'Overview & Goals', icon: AlignLeft },
                  { id: 'media', label: 'Workspace Photo', icon: ImageIcon },
                  { id: 'video', label: 'Founder Welcome', icon: Video },
                  { id: 'quiz', label: 'Knowledge Check', icon: HelpCircle },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = activeBlock === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveBlock(item.id)}
                    className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12px] font-medium transition-colors ${
                      active
                        ? 'bg-[#F0FBEF] text-[#101B35] border border-[#D4E6D2]'
                        : 'text-[#64748B] hover:bg-white hover:text-[#101B35] border border-transparent'
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active ? 'text-[#247812]' : 'text-[#64748B]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {showSettings && (
              <div className="rounded-lg border border-[#EAECEF] bg-white p-3 space-y-2.5">
                <div className="text-[11px] font-semibold text-[#101B35]">Course Settings</div>
                <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                  <span>Accent</span>
                  <span className="font-mono text-[#247812]">#42BC24</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLockSequence(!lockSequence)}
                  className="flex w-full items-center justify-between text-[11px] text-[#101B35]"
                >
                  <span>Guided order</span>
                  <span
                    className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
                      lockSequence ? 'bg-[#42BC24] justify-end' : 'bg-[#CBD5E1] justify-start'
                    }`}
                  >
                    <span className="h-3 w-3 rounded-full bg-white" />
                  </span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Main Canvas */}
        <div
          className={`${previewMode ? 'sm:col-span-12' : 'sm:col-span-8'} bg-white p-5 flex flex-col justify-between`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
              <span>Lesson 1 · First Week Essentials</span>
              <span className="tabular-nums">{previewMode ? 'Learner Preview' : 'Draft'}</span>
            </div>

            {/* Active Editable Text Block */}
            <div
              onClick={() => !previewMode && setActiveBlock('text')}
              className={`rounded-xl p-3.5 transition-colors cursor-pointer ${
                activeBlock === 'text' && !previewMode
                  ? 'border border-[#42BC24] bg-[#F0FBEF]/25'
                  : 'border border-[#EAECEF] bg-white'
              }`}
            >
              {!previewMode && activeBlock === 'text' && (
                <div className="mb-2 flex items-center gap-2 border-b border-[#EAECEF] pb-2 text-[#64748B]">
                  <Bold className="h-3.5 w-3.5" />
                  <Italic className="h-3.5 w-3.5" />
                  <List className="h-3.5 w-3.5" />
                  <span className="ml-auto text-[11px] font-medium text-[#247812]">
                    Text block
                  </span>
                </div>
              )}
              <h4 className="font-display text-[15px] font-bold text-[#101B35]">
                Welcome to your first week
              </h4>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#64748B]">
                Start by reviewing your team workspace checklist, meeting your onboarding buddy, and
                exploring how projects move from draft to release.
              </p>
            </div>

            {/* Image & Video Split */}
            <div className="grid grid-cols-2 gap-3">
              <div
                onClick={() => !previewMode && setActiveBlock('media')}
                className={`overflow-hidden rounded-xl cursor-pointer transition-colors ${
                  activeBlock === 'media' && !previewMode
                    ? 'border border-[#42BC24]'
                    : 'border border-[#EAECEF]'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F8FAFC]">
                  <ImageWithFallback
                    src="/src/assets/images/template_onboarding_1798614842972.jpg"
                    alt="Colleagues reviewing onboarding documentation together"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="px-2.5 py-1.5 text-[11px] font-medium text-[#101B35] truncate">
                  Team collaboration guide
                </div>
              </div>

              <div
                onClick={() => !previewMode && setActiveBlock('video')}
                className={`flex flex-col justify-between overflow-hidden rounded-xl cursor-pointer transition-colors ${
                  activeBlock === 'video' && !previewMode
                    ? 'border border-[#42BC24]'
                    : 'border border-[#EAECEF]'
                }`}
              >
                <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-[#101B35]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#42BC24] text-[#101B35]">
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </div>
                  <span className="absolute bottom-1.5 right-2 font-mono text-[10px] text-white/90 tabular-nums">
                    02:15
                  </span>
                </div>
                <div className="px-2.5 py-1.5 text-[11px] font-medium text-[#101B35] truncate">
                  Welcome video clip
                </div>
              </div>
            </div>

            {/* Interactive Quiz Block */}
            <div
              onClick={() => !previewMode && setActiveBlock('quiz')}
              className={`rounded-xl p-3.5 transition-colors cursor-pointer ${
                activeBlock === 'quiz' && !previewMode
                  ? 'border border-[#42BC24] bg-[#F0FBEF]/25'
                  : 'border border-[#EAECEF] bg-[#F8FAFC]/70'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-medium text-[#247812]">
                <span>Quick Check</span>
                <span className="text-[#64748B]">Single choice</span>
              </div>
              <p className="mt-1 text-[12.5px] font-semibold text-[#101B35]">
                Who should you reach out to first for workspace setup questions?
              </p>
              <div className="mt-2.5 space-y-1.5">
                {['External IT vendor', 'Your assigned onboarding buddy'].map((option, idx) => {
                  const selected = selectedChoice === idx;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedChoice(idx);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-[12px] transition-colors ${
                        selected
                          ? idx === 1
                            ? 'border-[#42BC24] bg-[#F0FBEF] text-[#101B35] font-medium'
                            : 'border-[#101B35] bg-white text-[#101B35]'
                          : 'border-[#EAECEF] bg-white text-[#64748B] hover:text-[#101B35]'
                      }`}
                    >
                      <span>{option}</span>
                      {selected && idx === 1 && (
                        <Check className="h-3.5 w-3.5 text-[#247812] shrink-0" strokeWidth={2.5} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
