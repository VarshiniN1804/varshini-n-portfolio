interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-xs font-medium tracking-wide text-[#0F766E] tabular-nums">
          {index}.
        </span>
        <h2 className="font-editorial text-2xl font-bold tracking-tight text-[#0C2340] sm:text-3xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-2.5 max-w-2xl text-[15px] leading-relaxed text-slate-600">
          {subtitle}
        </p>
      )}
      <div className="mt-5 h-px w-full bg-slate-200" aria-hidden="true" />
    </div>
  );
}
