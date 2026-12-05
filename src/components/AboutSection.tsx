import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="bg-[#F7F9FC] border-t border-b border-slate-200/80 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="01"
          title="About"
          subtitle="Clinical pharmacy perspective, academic foundation, and research focus."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Biography Prose */}
          <div className="lg:col-span-7">
            <h3 className="font-editorial text-xl font-semibold leading-snug text-[#0C2340] sm:text-2xl">
              {about.heading}
            </h3>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-slate-600 max-w-[68ch]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 rounded-xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-semibold text-[#0F766E]">
                Practice &amp; Research Philosophy
              </p>
              <p className="mt-2 font-editorial text-base italic leading-relaxed text-[#0C2340]">
                “{about.practicePhilosophy}”
              </p>
            </div>
          </div>

          {/* Core Clinical & Research Focus List */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="text-sm font-semibold text-[#0C2340]">
                Core Clinical &amp; Research Interests
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Primary therapeutic and methodological focus areas across patient care and clinical studies.
              </p>

              <ol className="mt-5 divide-y divide-slate-200/90">
                {about.clinicalInterests.map((interest, idx) => (
                  <li key={interest} className="flex items-baseline gap-3.5 py-3.5 first:pt-2 last:pb-0">
                    <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-700 leading-snug">
                      {interest}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
