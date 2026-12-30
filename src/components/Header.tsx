import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  FileCode2,
  GraduationCap,
  HelpCircle,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  Menu,
  MessageSquare,
  MousePointerClick,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { NAV_GROUPS } from '../data/siteData';
import { Logo } from './Logo';

interface HeaderProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

const TONE_CLASSES: Record<string, string> = {
  green: 'bg-[#ECFAE9] text-[#247812]',
  blue: 'bg-[#EDF5FF] text-[#1D4ED8]',
  violet: 'bg-[#F3F0FF] text-[#6D28D9]',
  amber: 'bg-[#FFF7E8] text-[#B45309]',
  teal: 'bg-[#EAFBF8] text-[#0F766E]',
};

function getMenuIcon(label: string) {
  const key = label.toLowerCase();
  if (key.includes('ai')) return Sparkles;
  if (key.includes('quiz') || key.includes('interactive')) return MousePointerClick;
  if (key.includes('template')) return LayoutTemplate;
  if (key.includes('publish') || key.includes('doc')) return FileCode2;
  if (key.includes('collab') || key.includes('community') || key.includes('stories')) return Users;
  if (key.includes('corporate') || key.includes('onboarding')) return Briefcase;
  if (key.includes('education')) return GraduationCap;
  if (key.includes('compliance')) return ShieldCheck;
  if (key.includes('tutorial')) return PlayCircle;
  if (key.includes('help') || key.includes('faq')) return HelpCircle;
  if (key.includes('blog')) return BookOpen;
  if (key.includes('overview') || key.includes('builder') || key.includes('authoring')) return LayoutGrid;
  if (key.includes('compare') || key.includes('pricing')) return Layers;
  return MessageSquare;
}

export function Header({ onOpenAuth }: HeaderProps) {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E3E8EF] shadow-[0_6px_24px_rgba(16,27,53,0.06)]'
          : 'bg-white/90 backdrop-blur-sm border-b border-[#E3E8EF]/80'
      }`}
    >
      <div
        ref={navRef}
        className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8"
      >
        <Link to="/" aria-label="CoCraf Home" className="shrink-0">
          <Logo />
        </Link>

        {/* Center Navigation Pill Rail */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 rounded-xl bg-[#F7F9FC] border border-[#E3E8EF] p-1"
        >
          {NAV_GROUPS.map((group) => {
            const isOpen = openDropdown === group.id;
            const isActive =
              location.pathname === group.to ||
              location.pathname.startsWith(`${group.to}/`);

            return (
              <div
                key={group.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(group.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                    isOpen
                      ? 'bg-white text-[#101B35] shadow-[0_1px_4px_rgba(16,27,53,0.08)]'
                      : isActive
                      ? 'bg-white text-[#247812] shadow-[0_1px_3px_rgba(16,27,53,0.05)]'
                      : 'text-[#55657E] hover:text-[#101B35] hover:bg-white/70'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#247812]' : 'text-[#64748B]'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[540px] max-w-[92vw] z-50"
                  >
                    <div className="overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white shadow-[0_24px_60px_rgba(16,27,53,0.14)] grid grid-cols-12">
                      {/* Main Links Column */}
                      <div className="col-span-8 p-3 space-y-0.5">
                        {group.items.map((item) => {
                          const Icon = getMenuIcon(item.label);
                          const toneClass =
                            TONE_CLASSES[item.tone ?? 'green'] ?? TONE_CLASSES.green;
                          const itemActive = location.pathname === item.to;
                          return (
                            <Link
                              key={item.label}
                              to={item.to}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 group ${
                                itemActive ? 'bg-[#F7F9FC]' : 'hover:bg-[#F7F9FC]'
                              }`}
                            >
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${toneClass}`}
                              >
                                <Icon className="h-4 w-4" strokeWidth={2} />
                              </span>
                              <div className="min-w-0">
                                <div className="text-[13.5px] font-semibold text-[#101B35] group-hover:text-[#247812]">
                                  {item.label}
                                </div>
                                <div className="mt-0.5 text-[12px] leading-snug text-[#55657E]">
                                  {item.description}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>

                      {/* Right Featured Highlight Panel */}
                      <div className="col-span-4 flex flex-col justify-between bg-[#101B35] p-5 text-white">
                        <div>
                          <div className="text-[11px] font-semibold text-[#6EE84E]">
                            {group.label}
                          </div>
                          <div className="mt-2 font-display text-[15px] font-bold leading-snug text-white">
                            {group.highlightTitle}
                          </div>
                          <p className="mt-2 text-[12px] leading-relaxed text-[#B9C6DC]">
                            {group.highlightDesc}
                          </p>
                        </div>

                        <Link
                          to={group.to}
                          onClick={() => setOpenDropdown(null)}
                          className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#6EE84E] hover:text-white transition-colors"
                        >
                          <span>View all</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="rounded-lg px-3.5 py-2 text-[14px] font-semibold text-[#101B35] hover:bg-[#F7F9FC] whitespace-nowrap shrink-0 transition-colors duration-150"
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="rounded-xl bg-[#42BC24] px-4 py-2.5 text-[14px] font-semibold text-[#101B35] hover:bg-[#52D033] shadow-[0_6px_18px_rgba(66,188,36,0.28)] whitespace-nowrap shrink-0 transition-all duration-150"
          >
            Start Creating Free
          </button>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE3EC] bg-[#F7F9FC] text-[#101B35] lg:hidden shrink-0"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E3E8EF] bg-white max-h-[calc(100vh-72px)] overflow-y-auto">
          <div className="mx-auto max-w-[1280px] px-5 py-4 space-y-1">
            {NAV_GROUPS.map((group) => {
              const expanded = mobileExpanded === group.id;
              return (
                <div key={group.id} className="border-b border-[#E3E8EF]/80 last:border-b-0">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded(expanded ? null : group.id)}
                    className="flex w-full items-center justify-between py-3.5 text-[15px] font-semibold text-[#101B35]"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#55657E] transition-transform duration-150 ${
                        expanded ? 'rotate-180 text-[#247812]' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="pb-3 space-y-1">
                      {group.items.map((item) => {
                        const Icon = getMenuIcon(item.label);
                        const toneClass =
                          TONE_CLASSES[item.tone ?? 'green'] ?? TONE_CLASSES.green;
                        return (
                          <Link
                            key={item.label}
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 rounded-xl px-2.5 py-2.5 hover:bg-[#F7F9FC]"
                          >
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${toneClass}`}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <div>
                              <div className="text-[14px] font-medium text-[#101B35]">
                                {item.label}
                              </div>
                              <div className="text-[12px] text-[#55657E]">
                                {item.description}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('login');
                }}
                className="w-full rounded-xl border border-[#DCE3EC] py-3 text-[14px] font-semibold text-[#101B35] hover:bg-[#F7F9FC]"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('signup');
                }}
                className="w-full rounded-xl bg-[#42BC24] py-3 text-[14px] font-semibold text-[#101B35] hover:bg-[#52D033]"
              >
                Start Creating Free
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
