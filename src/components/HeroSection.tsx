import { motion } from 'motion/react';
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

const DIRECTORY_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#research', label: 'Research Projects' },
  { href: '#publications', label: 'Publications' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];

export function HeroSection() {
  const { profile, highlights, socialLinks } = portfolioData;

  return (
    <section id="top" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-12 md:pt-16 md:pb-16">
        {/* Two-column editorial split with matching heights */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Typographic Hierarchy & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-[#0F766E]">
              {profile.designation}
            </p>

            <h1 className="mt-4 font-editorial text-4xl font-bold tracking-tight text-[#0C2340] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {profile.fullName}
              <span className="ml-2.5 text-2xl font-semibold text-[#0F766E] sm:text-3xl">
                {profile.credentials}
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              {profile.introduction}
            </p>

            {/* Unboxed Location & Status Metadata */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                <MapPin className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                {profile.location}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>{profile.availabilityNote}</span>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={profile.cvPath}
                download={profile.cvFileName}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0C2340] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#16365F]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0C2340] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0C2340] hover:bg-[#F7F9FC]"
              >
                <Mail className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                <span>Get in Touch</span>
              </a>

              <a
                href="#research"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2 text-sm font-medium text-[#0F766E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0C2340]"
              >
                <span>Explore Research</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Clean Text Academic & Social Links */}
            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
              {socialLinks.map((link, idx) => (
                <span key={link.id} className="inline-flex items-center gap-5">
                  <a
                    href={link.href}
                    target={link.id === 'email' ? undefined : '_blank'}
                    rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                    className="text-slate-600 transition-colors duration-150 hover:text-[#0F766E] underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </a>
                  {idx < socialLinks.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <figure className="relative h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] overflow-hidden rounded-2xl border border-slate-200 bg-[#F7F9FC]">
              <EditorialImage
                src={profile.portraitUrl}
                alt={profile.portraitAlt}
                fallbackTitle="Profile Photograph Placeholder — Replace with Your Portrait"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-top"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07172B]/85 via-[#07172B]/45 to-transparent px-5 pt-12 pb-4 text-white">
                <p className="text-sm font-semibold tracking-tight">
                  {profile.fullName}, {profile.credentials}
                </p>
                <p className="mt-0.5 text-xs text-slate-200">
                  Pharm.D Graduate · {profile.location}
                </p>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Full-Width Key Credentials Strip Below the Hero Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 border-t border-b border-slate-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {highlights.map((item) => (
            <div key={item.label} className="py-5 sm:px-5 first:sm:pl-0 last:lg:pr-0">
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="mt-1.5 font-editorial text-lg font-semibold text-[#0C2340]">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Quiet Quick-Jump Section Index (Desktop & Tablet) */}
        <nav
          aria-label="Portfolio sections"
          className="mt-5 hidden sm:flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500"
        >
          <span className="font-medium text-[#0C2340]">Sections:</span>
          {DIRECTORY_LINKS.map((item, idx) => (
            <span key={item.href} className="inline-flex items-center gap-4">
              <a
                href={item.href}
                className="hover:text-[#0F766E] transition-colors duration-150 whitespace-nowrap"
              >
                {item.label}
              </a>
              {idx < DIRECTORY_LINKS.length - 1 && (
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}
