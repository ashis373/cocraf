import { Link } from 'react-router-dom';
import { Logo } from './Logo';

const FOOTER_COLUMNS = [
  {
    heading: 'Platform',
    links: [
      { label: 'Overview', to: '/platform' },
      { label: 'Course Authoring', to: '/platform/authoring' },
      { label: 'AI Authoring', to: '/platform/ai-creation' },
      { label: 'Collaboration', to: '/platform/collaboration' },
      { label: 'Publishing', to: '/platform/publishing' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Corporate Training', to: '/solutions/corporate-training' },
      { label: 'Education', to: '/solutions/education' },
      { label: 'Employee Onboarding', to: '/solutions/employee-onboarding' },
      { label: 'Compliance Training', to: '/solutions/compliance-training' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Blog', to: '/blog' },
      { label: 'Help Centre', to: '/resources/help-centre' },
      { label: 'Tutorials', to: '/resources/tutorials' },
      { label: 'Documentation', to: '/resources/documentation' },
      { label: 'FAQs', to: '/faq' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[#E3E8EF] bg-[#F7F9FC]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="sm:col-span-2 lg:col-span-2 pr-4">
            <Link to="/" aria-label="CoCraf Home" className="inline-block">
              <Logo />
            </Link>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[#55657E]">
              A web-based eLearning course authoring platform designed for teams, educators, and
              instructional designers to build responsive online learning without coding.
            </p>
            <div className="mt-5 flex items-center gap-4 text-[13px] font-medium text-[#55657E]">
              <Link to="/community" className="hover:text-[#101B35] transition-colors">
                Community
              </Link>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                ·
              </span>
              <Link to="/blog" className="hover:text-[#101B35] transition-colors">
                Journal
              </Link>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                ·
              </span>
              <Link to="/contact" className="hover:text-[#101B35] transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3 className="font-display text-[13px] font-semibold text-[#101B35]">
                {column.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[14px] text-[#55657E] hover:text-[#101B35] transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-[#E3E8EF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#55657E]">
          <p>Copyright © 2026 CoCraf. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-[#101B35] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#101B35] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
