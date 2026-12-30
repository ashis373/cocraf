import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, HelpCircle, PlayCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BLOG_ARTICLES } from '../data/siteData';
import { CtaSection } from '../components/CtaSection';

interface ResourcesPageProps {
  onOpenAuth: (mode: 'signup') => void;
}

export function ResourcesPage({ onOpenAuth }: ResourcesPageProps) {
  return (
    <>
      <SeoHead
        title="Resources – Help Centre, Tutorials & Documentation | CoCraf"
        description="Browse CoCraf tutorials, help articles, publishing documentation, FAQs, and instructional design guides."
        path="/resources"
      />

      <section className="bg-white border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-16 lg:pt-20 lg:pb-20">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#247812]">Resources</p>
            <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101B35]">
              Guides and documentation to build with confidence
            </h1>
            <p className="mt-5 max-w-[58ch] text-[16.5px] leading-relaxed text-[#64748B]">
              Practical references for structuring courses, reviewing drafts with colleagues, and
              preparing clean web or LMS-ready packages.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20 border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div id="help-centre" className="rounded-2xl border border-[#EAECEF] bg-white p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0FBEF] text-[#247812]">
              <HelpCircle className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-[20px] font-bold text-[#101B35]">Help Centre</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#64748B]">
              Concise answers covering workspace setup, course outlines, preview modes, and
              collaboration roles.
            </p>
            <Link
              to="/faq"
              className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#247812] hover:text-[#101B35]"
            >
              <span>Browse FAQs</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div id="tutorials" className="rounded-2xl border border-[#EAECEF] bg-white p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0FBEF] text-[#247812]">
              <PlayCircle className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-[20px] font-bold text-[#101B35]">Tutorials</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#64748B]">
              Step-by-step walkthroughs showing how to turn an outline into a polished, mobile-ready
              training module.
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[#101B35] border-t border-[#EAECEF] pt-4">
              <li>01. Choosing a starter template for onboarding</li>
              <li>02. Writing concise knowledge checks with feedback</li>
              <li>03. Checking tablet and phone spacing before release</li>
            </ul>
          </div>

          <div id="documentation" className="rounded-2xl border border-[#EAECEF] bg-white p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0FBEF] text-[#247812]">
              <FileText className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-[20px] font-bold text-[#101B35]">
              Documentation
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#64748B]">
              Technical reference covering HTML5 delivery structure, SCORM 1.2 / 2004 target
              packaging specs, and version compatibility guidelines.
            </p>
            <ul className="mt-4 space-y-2 text-[14px] text-[#101B35] border-t border-[#EAECEF] pt-4">
              <li>HTML5 responsive layout specification</li>
              <li>SCORM &amp; xAPI export design notes</li>
              <li>Course versioning and archival policy</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#EAECEF] bg-white p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F0FBEF] text-[#247812]">
              <BookOpen className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-[20px] font-bold text-[#101B35]">
              Blog &amp; Guides
            </h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#64748B]">
              Read essays on modular design, employee onboarding, assessment writing, and
              maintaining compliance programmes.
            </p>
            <ul className="mt-4 space-y-2 text-[14px] border-t border-[#EAECEF] pt-4">
              {BLOG_ARTICLES.slice(0, 3).map((article) => (
                <li key={article.id}>
                  <Link
                    to="/blog"
                    className="text-[#101B35] hover:text-[#247812] transition-colors"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="Contact Support" secondaryTo="/contact" />
    </>
  );
}
