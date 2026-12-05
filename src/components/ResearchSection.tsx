import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import type { ResearchProject } from '../types/portfolio';
import { EditorialImage } from './EditorialImage';

type ProjectFilter = 'All' | ResearchProject['category'];

export function ResearchSection() {
  const projects = portfolioData.researchProjects;
  const availableCategories = Array.from(
    new Set(projects.map((p) => p.category))
  ) as ResearchProject['category'][];
  const showFilters = availableCategories.length > 1;

  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [selectedProject, setSelectedProject] = useState<ResearchProject | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const isSingleFeatured = filteredProjects.length === 1;

  return (
    <section
      id="research"
      className="bg-[#F7F9FC] border-t border-b border-slate-200/80 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10 md:mb-12 border-b border-slate-200 pb-6">
          <div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-medium tracking-wide text-[#0F766E] tabular-nums">
                05.
              </span>
              <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#0C2340] sm:text-3xl">
                Research Projects
              </h2>
            </div>
            <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-600">
              Clinical research work, clinical data extraction, and statistical outcomes analysis.
            </p>
          </div>

          {showFilters && (
            <div
              role="tablist"
              aria-label="Filter research projects by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start md:self-auto"
            >
              {(['All', ...availableCategories] as ProjectFilter[]).map((category) => {
                const isSelected = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(category)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      isSelected
                        ? 'bg-white text-[#0C2340] shadow-xs'
                        : 'text-slate-600 hover:text-[#0C2340]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Featured Single-Project Horizontal Editorial Layout OR Multi-Card Grid */}
        {isSingleFeatured ? (
          filteredProjects.map((project) => (
            <article
              key={project.id}
              className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-12 lg:items-stretch"
            >
              <div className="aspect-[4/3] lg:aspect-auto lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-200">
                <EditorialImage
                  src={project.imageUrl}
                  alt={project.imageAlt ?? project.title}
                  fallbackTitle={project.category}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                    <span className="font-semibold text-[#0F766E]">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.period}</span>
                    {project.studyDesign && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{project.studyDesign}</span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-3 font-editorial text-2xl font-bold leading-snug text-[#0C2340]">
                    “{project.title}”
                  </h3>

                  {project.summary && (
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  )}

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-5 text-[15px] leading-relaxed text-slate-600">
                      {project.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#0F766E] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    Duration: {project.period}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C2340] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0F766E]"
                  >
                    <span>View Study Overview</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full border-b border-slate-200">
                  <EditorialImage
                    src={project.imageUrl}
                    alt={project.imageAlt ?? project.title}
                    fallbackTitle={project.category}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span className="font-medium text-[#0F766E]">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.period}</span>
                  </div>

                  <h3 className="mt-2.5 font-editorial text-lg font-bold leading-snug text-[#0C2340]">
                    {project.title}
                  </h3>

                  {project.studyDesign && (
                    <p className="mt-1.5 text-xs font-medium text-slate-500">
                      {project.studyDesign}
                    </p>
                  )}

                  {project.summary && (
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {project.summary}
                    </p>
                  )}

                  {!project.summary && project.highlights && (
                    <ul className="mt-3 flex-1 space-y-2 text-sm leading-relaxed text-slate-600">
                      {project.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 rounded-full bg-[#0F766E] shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4">
                    <span className="truncate text-xs text-slate-500">
                      {project.role ?? project.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0C2340] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0F766E]"
                    >
                      <span>Study Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Research Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="research-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07172B]/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                  <span className="font-semibold text-[#0F766E]">
                    {selectedProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedProject.period}</span>
                  {selectedProject.studyDesign && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{selectedProject.studyDesign}</span>
                    </>
                  )}
                </div>
                <h3
                  id="research-modal-title"
                  className="mt-2 font-editorial text-2xl font-bold leading-snug text-[#0C2340]"
                >
                  “{selectedProject.title}”
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#0C2340]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {(selectedProject.role || selectedProject.setting) && (
              <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-[#F7F9FC] p-4 sm:grid-cols-2">
                {selectedProject.role && (
                  <div>
                    <p className="text-xs font-medium text-slate-500">Role</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0C2340]">
                      {selectedProject.role}
                    </p>
                  </div>
                )}
                {selectedProject.setting && (
                  <div>
                    <p className="text-xs font-medium text-slate-500">Clinical Site / Setting</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0C2340]">
                      {selectedProject.setting}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600">
              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-[#0C2340]">
                    Key Research Activities
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {selectedProject.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0F766E] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.objectives && (
                <div className="border-t border-slate-200 pt-4">
                  <h4 className="text-xs font-semibold text-[#0C2340]">Objectives</h4>
                  <p className="mt-1.5">{selectedProject.objectives}</p>
                </div>
              )}

              {selectedProject.methodology && (
                <div className="border-t border-slate-200 pt-4">
                  <h4 className="text-xs font-semibold text-[#0C2340]">Methodology</h4>
                  <p className="mt-1.5">{selectedProject.methodology}</p>
                </div>
              )}

              {selectedProject.outcomes && (
                <div className="border-t border-slate-200 pt-4">
                  <h4 className="text-xs font-semibold text-[#0C2340]">
                    Key Outcomes &amp; Status
                  </h4>
                  <p className="mt-1.5">{selectedProject.outcomes}</p>
                </div>
              )}
            </div>

            <div className="mt-7 flex justify-end border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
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
