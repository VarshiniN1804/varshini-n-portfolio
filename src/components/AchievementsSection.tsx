import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function AchievementsSection() {
  const { achievements } = portfolioData;

  return (
    <section
      id="achievements"
      className="bg-[#F7F9FC] border-t border-b border-slate-200/80 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="07"
          title="Achievements"
          subtitle="Academic honors, scientific conference recognitions, and professional leadership."
        />

        <div
          className={`grid grid-cols-1 gap-6 ${
            achievements.length === 2 || achievements.length === 4
              ? 'md:grid-cols-2'
              : 'md:grid-cols-3'
          }`}
        >
          {achievements.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                <span className="font-medium text-[#0F766E]">{item.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{item.date}</span>
              </div>

              <h3 className="mt-3 font-editorial text-lg font-bold leading-snug text-[#0C2340]">
                {item.title}
              </h3>

              <p className="mt-1.5 text-xs font-semibold text-slate-700">{item.issuer}</p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
