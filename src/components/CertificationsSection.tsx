import { ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function CertificationsSection() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="08"
          title="Certifications"
          subtitle="Training programs and certifications in clinical research, regulatory affairs, quality systems, and hospital pharmacy practice."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {certifications.map((cert, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            const hasFooter = Boolean(cert.credentialId || cert.verificationUrl);

            return (
              <article
                key={cert.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums pt-0.5 shrink-0">
                    {indexLabel}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#0F766E]">{cert.issuer}</span>
                      {cert.date && (
                        <span className="font-mono tabular-nums">{cert.date}</span>
                      )}
                    </div>

                    <h3 className="mt-2 font-editorial text-lg font-bold leading-snug text-[#0C2340]">
                      {cert.title}
                    </h3>

                    {cert.scope && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {cert.scope}
                      </p>
                    )}
                  </div>
                </div>

                {hasFooter && (
                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                    {cert.credentialId && (
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        ID: {cert.credentialId}
                      </span>
                    )}

                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C2340] hover:text-[#0F766E] transition-colors"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
