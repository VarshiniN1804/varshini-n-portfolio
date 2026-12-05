import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  const { education } = portfolioData;

  return (
    <section id="education" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="02"
          title="Education"
          subtitle="Doctor of Pharmacy (Pharm.D.) academic preparation and clinical curriculum."
        />

        <div className="divide-y divide-slate-200">
          {education.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 gap-4 py-8 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left Column: Tabular Period, Status & Location */}
              <div className="lg:col-span-4">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <p className="font-mono text-sm font-medium text-[#0F766E] tabular-nums">
                    {item.period}
                  </p>
                  {item.status && (
                    <>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span className="text-xs font-medium text-slate-600">
                        {item.status}
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-1 text-sm text-slate-500">{item.location}</p>
              </div>

              {/* Right Column: Degree Details */}
              <div className="lg:col-span-8">
                <h3 className="font-editorial text-xl font-bold text-[#0C2340]">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {item.institution}
                  {item.university && (
                    <span className="font-normal text-slate-500">
                      {' '}
                      ({item.university})
                    </span>
                  )}
                </p>
                <p className="mt-1.5 text-sm text-slate-500">
                  Focus: {item.focus}
                </p>

                <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-slate-600">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1 w-1 rounded-full bg-[#0F766E] shrink-0"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
