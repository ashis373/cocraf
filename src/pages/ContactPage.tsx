import { FormEvent, useState } from 'react';
import { Info, Mail, MapPin, MessageSquare } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState('General inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [validated, setValidated] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setValidated(false);

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 15) {
      setError('Please share a brief message (at least 15 characters).');
      return;
    }

    setValidated(true);
  };

  return (
    <>
      <SeoHead
        title="Contact – CoCraf"
        description="Reach the CoCraf team with questions about course authoring, team plans, templates, or publishing workflows."
        path="/contact"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#247812]">Contact CoCraf</p>
              <h1 className="mt-3 text-[34px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-[#101B35]">
                Start a conversation about your learning goals
              </h1>
              <p className="mt-4 text-[16px] leading-relaxed text-[#64748B]">
                Ask about team workspaces, configurable pricing, template customization, or
                LMS publishing specifications.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#EAECEF] pt-8">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0FBEF] text-[#247812]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#101B35]">Product Inquiries</div>
                    <div className="text-[14px] text-[#64748B]">hello@cocraf.example</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0FBEF] text-[#247812]">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#101B35]">Team &amp; Sales</div>
                    <div className="text-[14px] text-[#64748B]">
                      Tailored quotes for multi-author workspaces
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0FBEF] text-[#247812]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-[#101B35]">Global Availability</div>
                    <div className="text-[14px] text-[#64748B]">
                      Web-based platform for international teams
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#EAECEF] bg-[#F8FAFC] p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-medium text-[#101B35]"
                    >
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="mt-1.5 w-full rounded-lg border border-[#EAECEF] bg-white px-3.5 py-2.5 text-[14px] text-[#101B35] placeholder:text-[#94A3B8] focus:border-[#42BC24] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-medium text-[#101B35]"
                    >
                      Work email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@organization.com"
                      className="mt-1.5 w-full rounded-lg border border-[#EAECEF] bg-white px-3.5 py-2.5 text-[14px] text-[#101B35] placeholder:text-[#94A3B8] focus:border-[#42BC24] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-[13px] font-medium text-[#101B35]"
                    >
                      Organization (optional)
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Company or institution"
                      className="mt-1.5 w-full rounded-lg border border-[#EAECEF] bg-white px-3.5 py-2.5 text-[14px] text-[#101B35] placeholder:text-[#94A3B8] focus:border-[#42BC24] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-[13px] font-medium text-[#101B35]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#EAECEF] bg-white px-3.5 py-2.5 text-[14px] text-[#101B35] focus:border-[#42BC24] focus:outline-none"
                    >
                      <option>General inquiry</option>
                      <option>Team / Business pricing</option>
                      <option>Course templates</option>
                      <option>SCORM / xAPI publishing</option>
                      <option>Partnership or education</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-medium text-[#101B35]"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick overview of the courses you are planning and team size."
                    className="mt-1.5 w-full rounded-lg border border-[#EAECEF] bg-white px-3.5 py-2.5 text-[14px] text-[#101B35] placeholder:text-[#94A3B8] focus:border-[#42BC24] focus:outline-none resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-[13.5px] font-medium text-[#B91C1C]">
                    {error}
                  </p>
                )}

                {validated && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-lg border border-[#D4E6D2] bg-[#F0FBEF] p-3.5 text-[13.5px] leading-relaxed text-[#101B35]"
                  >
                    <Info className="h-4 w-4 shrink-0 text-[#247812] mt-0.5" />
                    <span>
                      Your inquiry details passed client-side validation. Because no backend mail
                      endpoint is connected yet, this message has <strong>not</strong> been sent
                      externally.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="rounded-lg bg-[#42BC24] px-6 py-3 text-[14.5px] font-semibold text-[#101B35] hover:bg-[#37A61C] transition-colors"
                >
                  Validate Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
