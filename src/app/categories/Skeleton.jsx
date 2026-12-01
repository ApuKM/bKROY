export function CategorySkeleton() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 animate-pulse">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="h-14 w-32 rounded-xl bg-zinc-800/80 border border-zinc-700/50"
        ></div>
      ))}
    </div>
  );
}

export function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-pulse mt-8">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <div
          key={i}
          className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-[#18181b] p-4"
        >
          <div className="h-48 w-full rounded-xl bg-zinc-800"></div>
          <div className="space-y-3">
            <div className="h-5 w-3/4 rounded-md bg-zinc-800"></div>
            <div className="h-4 w-1/2 rounded-md bg-zinc-800"></div>
            <div className="h-8 w-1/3 rounded-md bg-zinc-700 mt-2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
