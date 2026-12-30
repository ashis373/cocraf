import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BLOG_ARTICLES, type BlogArticle } from '../data/siteData';
import { SeoHead } from '../components/SeoHead';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CtaSection } from '../components/CtaSection';

interface BlogPageProps {
  onOpenAuth: (mode: 'signup') => void;
}

const BLOG_CATEGORIES = ['All', 'Instructional Design', 'Corporate Training', 'Assessments', 'Operations'];

export function BlogPage({ onOpenAuth }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Blog – Instructional Design & Course Authoring | CoCraf"
        description="Read practical articles on modular course design, employee onboarding, scenario-based quizzes, and version control for compliance teams."
        path="/blog"
      />

      {activeArticle ? (
        <article className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-[780px] px-5 sm:px-8">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#64748B] hover:text-[#101B35]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to all articles</span>
            </button>

            <div className="mt-6 text-[13px] text-[#64748B]">
              {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
            </div>
            <h1 className="mt-2 text-[30px] sm:text-[40px] font-bold leading-[1.15] tracking-[-0.025em] text-[#101B35]">
              {activeArticle.title}
            </h1>

            <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#EAECEF] bg-[#F8FAFC]">
              <ImageWithFallback
                src={activeArticle.image}
                alt={activeArticle.alt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-8 space-y-5 text-[16px] leading-[1.75] text-[#101B35]">
              {activeArticle.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </article>
      ) : (
        <>
          <section className="bg-white border-b border-[#EAECEF]">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-14 lg:pt-20 lg:pb-16">
              <div className="max-w-3xl">
                <p className="text-[13px] font-semibold text-[#247812]">CoCraf Blog</p>
                <h1 className="mt-3 text-[34px] sm:text-[46px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101B35]">
                  Practical writing on modern course authoring
                </h1>
                <p className="mt-4 max-w-[56ch] text-[16.5px] leading-relaxed text-[#64748B]">
                  Notes on instructional clarity, learner engagement, and keeping team training
                  accurate over time.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {BLOG_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-lg px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                      selectedCategory === category
                        ? 'bg-[#101B35] text-white'
                        : 'border border-[#EAECEF] bg-white text-[#64748B] hover:text-[#101B35] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#F8FAFC] py-16 lg:py-20">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid grid-cols-1 gap-7 md:grid-cols-2">
              {filtered.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#EAECEF] bg-white"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F0FBEF]">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="text-[12px] text-[#64748B]">
                      {article.category} · {article.date} · {article.readTime}
                    </div>
                    <h2 className="mt-2 font-display text-[20px] font-bold text-[#101B35]">
                      {article.title}
                    </h2>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-[#64748B]">
                      {article.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveArticle(article);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#247812] hover:text-[#101B35] w-fit"
                    >
                      <span>Read article</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      <CtaSection onOpenAuth={onOpenAuth} />
    </>
  );
}
