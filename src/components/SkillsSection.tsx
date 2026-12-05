import { portfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="04"
          title="Skills"
          subtitle="Core competencies across clinical pharmacy care, clinical trial standards, and analytical systems."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6"
            >
              <h3 className="font-editorial text-lg font-bold text-[#0C2340]">
                {group.category}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                {group.description}
              </p>

              <ul className="mt-5 divide-y divide-slate-200/80 border-t border-slate-200/80">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="py-2.5 text-sm font-medium text-slate-700 last:pb-0"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
