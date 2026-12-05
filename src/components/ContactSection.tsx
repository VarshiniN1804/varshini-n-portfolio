import { type FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function ContactSection() {
  const { profile, socialLinks } = portfolioData;

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleComposeMailto = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim()}`;
    const bodyLines = [
      `Hello ${profile.fullName},`,
      '',
      message.trim(),
      '',
      '---',
      `From: ${senderName.trim()}`,
      `Reply Email: ${senderEmail.trim()}`,
    ];

    const mailtoHref = `mailto:${encodeURIComponent(profile.email)}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailtoHref;
    setStatusMessage(
      'Your default email client has been opened with your pre-filled inquiry. You can also copy the email address on the left.'
    );
  };

  return (
    <section
      id="contact"
      className="bg-[#F7F9FC] border-t border-slate-200/80 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="09"
          title="Contact"
          subtitle="Available for clinical pharmacy positions, clinical research collaborations, and academic inquiries."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Details, Social Profiles & CV Download */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-editorial text-lg font-bold text-[#0C2340]">
                Direct Contact
              </h3>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 text-[#0F766E] shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${profile.email}`}
                          className="font-medium text-[#0C2340] hover:text-[#0F766E] transition-colors break-all"
                        >
                          {profile.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 px-2.5 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0 transition-colors hover:border-slate-300 hover:text-[#0C2340]"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                        <span className="text-[#0F766E]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {profile.phone && (
                  <div className="flex items-start gap-3 border-t border-slate-200/80 pt-4">
                    <Phone
                      className="mt-0.5 h-4 w-4 text-[#0F766E] shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">Phone</dt>
                      <dd className="mt-0.5 font-mono text-sm text-[#0C2340] tabular-nums">
                        {profile.phone}
                      </dd>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 border-t border-slate-200/80 pt-4">
                  <MapPin
                    className="mt-0.5 h-4 w-4 text-[#0F766E] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">Location</dt>
                    <dd className="mt-0.5 font-medium text-[#0C2340]">
                      {profile.location}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Academic & Social Links */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-editorial text-lg font-bold text-[#0C2340]">
                Academic &amp; Professional Profiles
              </h3>

              <ul className="mt-4 divide-y divide-slate-200/80">
                {socialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target={link.id === 'email' ? undefined : '_blank'}
                      rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                      className="flex min-h-[44px] items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-[#0F766E]"
                    >
                      <span className="font-semibold text-[#0C2340]">{link.label}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 truncate">
                        <span className="truncate">{link.handle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dedicated CV Download Block */}
            <div className="rounded-xl border border-[#0C2340] bg-[#0C2340] p-6 text-white">
              <p className="text-xs font-medium text-teal-200">Curriculum Vitae</p>
              <h3 className="mt-1.5 font-editorial text-xl font-bold">
                Download Full Academic &amp; Clinical CV
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-200">
                Download my Curriculum Vitae covering education, clinical pharmacy
                internship experience, research project, publications, achievements,
                skills, and certifications in PDF format.
              </p>
              <a
                href={profile.cvPath}
                download={profile.cvFileName}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-[#0C2340] whitespace-nowrap transition-colors duration-150 hover:bg-teal-50"
              >
                <Download className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Column: Static Client-Side Inquiry Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeMailto}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <h3 className="font-editorial text-xl font-bold text-[#0C2340]">
                Send an Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Complete the fields below to prepare a direct email message—no third-party
                servers or data tracking required.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#0C2340]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Dr. Jane Smith"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#0C2340]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@institution.org"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#0C2340]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Clinical Research Opportunity / Academic Collaboration"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#0C2340]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details regarding your clinical team, research study, or inquiry..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0C2340] placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none"
                />
              </div>

              {statusMessage && (
                <p
                  role="status"
                  className="mt-4 rounded-lg border border-[#0F766E]/25 bg-[#F0FDFA] px-4 py-3 text-xs leading-relaxed text-[#0F766E]"
                >
                  {statusMessage}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Opens your local email app addressed to{' '}
                  <span className="font-medium text-slate-700">{profile.email}</span>
                </p>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0C2340] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#16365F]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
