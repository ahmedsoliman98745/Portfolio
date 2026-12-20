// Shared heading used by every section so spacing and typography stay consistent.
export default function SectionHeading({ id, eyebrow, title, subtitle }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
