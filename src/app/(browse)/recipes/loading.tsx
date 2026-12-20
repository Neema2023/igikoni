import RecipeGridSkeleton from "@/components/RecipeGridSkeleton";

export default function Loading() {
  return (
    <div role="status" aria-label="Loading recipes">
      <div className="skeleton h-10 w-64 rounded" />
      <div className="skeleton mt-5 h-10 w-full max-w-md rounded" />
      <div className="skeleton mt-5 h-5 w-40 rounded" />
      <div className="mt-4">
        <RecipeGridSkeleton count={12} />
      </div>
    </div>
  );
}
