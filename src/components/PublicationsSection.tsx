import { useEffect, useState } from 'react';
import { BookOpen, Check, Copy, ExternalLink, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import type { PublicationItem } from '../types/portfolio';

type PublicationFilter = 'All' | PublicationItem['publicationType'];

function formatCitation(pub: PublicationItem): string {
  const parts = [
    pub.authors ? `${pub.authors}.` : null,
    `${pub.title}.`,
    `${pub.journal}.`,
    `${pub.dateLabel}.`,
    pub.doiOrReference ? `${pub.doiOrReference}.` : null,
  ].filter(Boolean);
  return parts.join(' ');
}

export function PublicationsSection() {
  const allPublications = portfolioData.publications;
  const availableTypes = Array.from(
    new Set(allPublications.map((p) => p.publicationType))
  ) as PublicationItem['publicationType'][];

  const [activeFilter, setActiveFilter] = useState<PublicationFilter>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activePublication, setActivePublication] = useState<PublicationItem | null>(null);

  const filteredPublications =
    activeFilter === 'All'
      ? allPublications
      : allPublications.filter((p) => p.publicationType === activeFilter);

  const handleCopyCitation = async (pub: PublicationItem) => {
    const citation = formatCitation(pub);
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(pub.id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === pub.id ? null : curr));
      }, 2200);
    } catch {
      setCopiedId(null);
    }
  };

  useEffect(() => {
    if (!activePublication) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePublication(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePublication]);

  return (
    <section id="publications" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10 md:mb-12 border-b border-slate-200 pb-6">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-medium tracking-wide text-[#0F766E] tabular-nums">
                06.
              </span>
              <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#0C2340] sm:text-3xl">
                Publications
              </h2>
            </div>
            <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-600">
              Comprehensive literature reviews and clinical pharmacovigilance case series (
              <span className="font-mono tabular-nums text-[#0C2340]">
                {allPublications.length}
              </span>{' '}
              articles).
            </p>
          </div>

          {availableTypes.length > 1 && (
            <div
              role="tablist"
              aria-label="Filter publications by type"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 self-start md:self-auto"
            >
              {(['All', ...availableTypes] as PublicationFilter[]).map((type) => {
                const isSelected = activeFilter === type;
                const count =
                  type === 'All'
                    ? allPublications.length
                    : allPublications.filter((p) => p.publicationType === type).length;

                return (
                  <button
                    key={type}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(type)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-white text-[#0C2340] shadow-xs'
                        : 'text-slate-600 hover:text-[#0C2340]'
                    }`}
                  >
                    {type} <span className="font-mono tabular-nums opacity-70">({count})</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Publication Cards */}
        <div className="space-y-5">
          {filteredPublications.map((pub) => {
            const isCopied = copiedId === pub.id;
            const globalIndex = allPublications.findIndex((p) => p.id === pub.id) + 1;
            const formattedIndex = String(globalIndex).padStart(2, '0');

            return (
              <article
                key={pub.id}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 transition-colors duration-150 hover:border-slate-300"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                  {/* Editorial Index */}
                  <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums sm:pt-1 shrink-0">
                    {formattedIndex}
                  </span>

                  <div className="min-w-0 flex-1">
                    {/* Quiet unboxed metadata line */}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                      <span className="font-semibold text-[#0F766E]">
                        {pub.publicationType}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-700">{pub.journal}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{pub.dateLabel}</span>
                    </div>

                    <h3 className="mt-2 font-editorial text-xl font-bold leading-snug text-[#0C2340]">
                      {pub.title}
                    </h3>

                    {pub.authors && (
                      <p className="mt-1.5 text-sm text-slate-600">{pub.authors}</p>
                    )}

                    {pub.doiOrReference && (
                      <p className="mt-1.5 font-mono text-xs text-slate-500 tabular-nums">
                        {pub.doiOrReference}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">
                      <span className="font-semibold text-[#0C2340]">
                        {pub.focusLabel ?? 'Focus'}:{' '}
                      </span>
                      {pub.abstract}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActivePublication(pub)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F7F9FC] px-3.5 py-1.5 text-xs font-semibold text-[#0C2340] whitespace-nowrap transition-colors duration-150 hover:border-[#0C2340]"
                      >
                        <BookOpen
                          className="h-3.5 w-3.5 text-[#0F766E]"
                          aria-hidden="true"
                        />
                        <span>Read Full Focus</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyCitation(pub)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap transition-colors duration-150 hover:border-slate-300 hover:text-[#0C2340]"
                      >
                        {isCopied ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-[#0F766E]"
                              aria-hidden="true"
                            />
                            <span className="text-[#0F766E]">Citation Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy
                              className="h-3.5 w-3.5 text-slate-500"
                              aria-hidden="true"
                            />
                            <span>Copy Reference</span>
                          </>
                        )}
                      </button>

                      {pub.externalUrl && (
                        <a
                          href={pub.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 px-2 py-1.5 text-xs font-semibold text-[#0F766E] whitespace-nowrap transition-colors hover:text-[#0C2340]"
                        >
                          <span>View Publication</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Publication Detail Modal */}
      {activePublication && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07172B]/55 p-4 backdrop-blur-xs"
          onClick={() => setActivePublication(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                  <span className="font-semibold text-[#0F766E]">
                    {activePublication.publicationType}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-700">
                    {activePublication.journal}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {activePublication.dateLabel}
                  </span>
                </div>
                <h3
                  id="pub-modal-title"
                  className="mt-2 font-editorial text-2xl font-bold leading-snug text-[#0C2340]"
                >
                  {activePublication.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActivePublication(null)}
                aria-label="Close publication details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0C2340]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activePublication.authors && (
              <p className="mt-3 text-sm font-medium text-slate-700">
                {activePublication.authors}
              </p>
            )}

            {activePublication.doiOrReference && (
              <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                {activePublication.doiOrReference}
              </p>
            )}

            <div className="mt-6 border-t border-slate-200 pt-5">
              <h4 className="text-xs font-semibold text-[#0C2340]">
                {activePublication.focusLabel ?? 'Summary'}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {activePublication.abstract}
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-[#F7F9FC] p-4">
              <p className="text-xs font-semibold text-[#0C2340]">Reference</p>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-600">
                {formatCitation(activePublication)}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
              {activePublication.externalUrl && (
                <a
                  href={activePublication.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F766E]/30 bg-[#F0FDFA] px-4 py-2 text-xs font-semibold text-[#0F766E] whitespace-nowrap transition-colors hover:bg-[#0F766E] hover:text-white"
                >
                  <span>View Publication</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={() => handleCopyCitation(activePublication)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-[#0C2340] whitespace-nowrap transition-colors hover:bg-slate-50"
              >
                {copiedId === activePublication.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                    <span className="text-[#0F766E]">Citation Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Reference</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setActivePublication(null)}
                className="rounded-lg bg-[#0C2340] px-5 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#16365F]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
