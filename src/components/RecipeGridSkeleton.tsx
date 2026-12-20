export default function RecipeGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10">
          <div className="skeleton aspect-[4/3] w-full" />
          <div className="space-y-3 p-4">
            <div className="skeleton h-5 w-3/4 rounded" />
            <div className="skeleton h-6 w-1/2 rounded-full" />
            <div className="skeleton h-4 w-full rounded" />
          </div>
        </li>
      ))}
    </ul>
  );
}
