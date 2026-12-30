import { useState } from 'react';
import { Search } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { FaqAccordion } from '../components/FaqAccordion';
import { CtaSection } from '../components/CtaSection';

interface FaqPageProps {
  onOpenAuth: (mode: 'signup') => void;
}

const FAQ_CATEGORIES = ['All', 'General', 'Authoring', 'Solutions', 'Publishing', 'Teams', 'Pricing'];

export function FaqPage({ onOpenAuth }: FaqPageProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = FAQ_ITEMS.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions – CoCraf"
        description="Find answers to common questions about creating courses, interactivity, mobile previews, team collaboration, SCORM export, and CoCraf plans."
        path="/faq"
      />

      <section className="bg-white border-b border-[#EAECEF]">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8 pt-16 pb-12 lg:pt-20 lg:pb-14 text-center">
          <p className="text-[13px] font-semibold text-[#247812]">FAQs</p>
          <h1 className="mt-3 text-[34px] sm:text-[44px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101B35]">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[16px] text-[#64748B]">
            Search topics below or filter by category to learn how CoCraf fits your workflow.
          </p>

          <div className="relative mx-auto mt-8 max-w-lg">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g., SCORM, mobile, collaboration)..."
              className="w-full rounded-lg border border-[#EAECEF] bg-[#F8FAFC] py-3 pl-10 pr-4 text-[14.5px] text-[#101B35] placeholder:text-[#94A3B8] focus:border-[#42BC24] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  category === cat
                    ? 'bg-[#101B35] text-white'
                    : 'border border-[#EAECEF] bg-white text-[#64748B] hover:text-[#101B35]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          {filtered.length > 0 ? (
            <FaqAccordion items={filtered} defaultOpenId={filtered[0]?.id} />
          ) : (
            <div className="rounded-2xl border border-[#EAECEF] bg-[#F8FAFC] p-10 text-center">
              <p className="text-[15px] font-medium text-[#101B35]">
                No questions matched “{query}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="mt-4 rounded-lg border border-[#EAECEF] bg-white px-4 py-2 text-[13.5px] font-medium text-[#101B35] hover:bg-[#F8FAFC]"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaSection onOpenAuth={onOpenAuth} secondaryLabel="Contact Us" secondaryTo="/contact" />
    </>
  );
}
