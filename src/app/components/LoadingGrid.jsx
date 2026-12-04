export default function LoadingGrid({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="skeleton h-48 w-full" />
          <div className="space-y-3 p-5">
            <div className="skeleton h-4 w-1/3" />
            <div className="skeleton h-6 w-4/5" />
            <div className="skeleton h-4 w-2/3" />
            <div className="skeleton mt-5 h-10 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
