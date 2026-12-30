import { SeoHead } from '../components/SeoHead';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <>
      <SeoHead
        title={`${title} – CoCraf`}
        description={`Read CoCraf's ${title.toLowerCase()} template outlining data stewardship, acceptable use, and service terms.`}
        path={isPrivacy ? '/privacy' : '/terms'}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[780px] px-5 sm:px-8">
          <p className="text-[13px] font-semibold text-[#247812]">Legal</p>
          <h1 className="mt-2 text-[34px] sm:text-[42px] font-bold tracking-[-0.025em] text-[#101B35]">
            {title}
          </h1>
          <p className="mt-2 text-[13px] text-[#64748B]">
            Last updated: December 2026 · Draft product policy notice
          </p>

          <div className="mt-8 space-y-6 border-t border-[#EAECEF] pt-8 text-[15.5px] leading-[1.75] text-[#64748B]">
            {isPrivacy ? (
              <>
                <p>
                  This Privacy Policy describes how CoCraf intends to handle account information,
                  authored course assets, and website inquiries once live backend services are
                  connected.
                </p>
                <div>
                  <h2 className="font-display text-[19px] font-semibold text-[#101B35]">
                    1. Frontend preview notice
                  </h2>
                  <p className="mt-2">
                    In this current website preview, authentication dialogs and the contact form run
                    purely in your browser to validate fields. No personal data is transmitted to or
                    stored on an external server.
                  </p>
                </div>
                <div>
                  <h2 className="font-display text-[19px] font-semibold text-[#101B35]">
                    2. Course content ownership
                  </h2>
                  <p className="mt-2">
                    Organizations and educators retain full ownership of the lessons, media, and
                    assessments they author inside CoCraf.
                  </p>
                </div>
                <div>
                  <h2 className="font-display text-[19px] font-semibold text-[#101B35]">
                    3. Data minimization
                  </h2>
                  <p className="mt-2">
                    When cloud accounts launch, CoCraf aims to collect only information required to
                    authenticate workspaces, maintain version history, and support customer
                    requests.
                  </p>
                </div>
              </>
            ) : (
              <>
                <p>
                  These Terms &amp; Conditions outline the general framework for using the CoCraf
                  website and course authoring platform.
                </p>
                <div>
                  <h2 className="font-display text-[19px] font-semibold text-[#101B35]">
                    1. Acceptable use
                  </h2>
                  <p className="mt-2">
                    Users agree to create and share lawful educational content, respect copyright
                    for uploaded media, and avoid attempting to disrupt service availability.
                  </p>
                </div>
                <div>
                  <h2 className="font-display text-[19px] font-semibold text-[#101B35]">
                    2. Configurable plans and pricing
                  </h2>
                  <p className="mt-2">
                    Plan features and pricing placeholders displayed on this website represent an
                    initial structure and remain subject to official commercial terms prior to
                    billing activation.
                  </p>
                </div>
                <div>
                  <h2 className="font-display text-[19px] font-semibold text-[#101B35]">
                    3. Publishing standards
                  </h2>
                  <p className="mt-2">
                    Export specifications such as HTML5, SCORM, and xAPI listed on our platform pages
                    reflect target formats and should be verified against your specific LMS version
                    when released.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
