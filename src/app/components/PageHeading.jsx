export default function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">{eyebrow}</p>}
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">{description}</p>}
      </div>
      {action}
    </div>
  );
}
