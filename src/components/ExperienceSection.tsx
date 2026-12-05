import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="bg-[#F7F9FC] border-t border-b border-slate-200/80 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="03"
          title="Experience"
          subtitle="Clinical pharmacy rotations, hospital internships, and clinical research training."
        />

        <div className="space-y-6">
          {experience.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
                {/* Metadata Column */}
                <div className="lg:col-span-4">
                  <p className="font-mono text-sm font-medium text-[#0F766E] tabular-nums">
                    {item.period}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    {item.type && (
                      <>
                        <span>{item.type}</span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span>{item.location}</span>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#0C2340]">
                    {item.organization}
                  </p>
                  {item.department && (
                    <p className="mt-0.5 text-xs text-slate-500">{item.department}</p>
                  )}
                </div>

                {/* Role & Responsibilities Column */}
                <div className="lg:col-span-8">
                  <h3 className="font-editorial text-xl font-bold text-[#0C2340]">
                    {item.role}
                  </h3>
                  {item.summary && (
                    <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                      {item.summary}
                    </p>
                  )}

                  <ul
                    className={`space-y-2.5 text-[14.5px] leading-relaxed text-slate-600 ${
                      item.summary
                        ? 'mt-4 border-t border-slate-200/80 pt-4'
                        : 'mt-4 pt-1'
                    }`}
                  >
                    {item.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0C2340]/40 shrink-0"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
