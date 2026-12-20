export default function StarRating({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-bold" aria-label={`Rated ${rating} out of 5`}>
      <svg viewBox="0 0 20 20" className="h-4 w-4 fill-sun stroke-ink/30" strokeWidth="0.8" aria-hidden="true">
        <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5z" />
      </svg>
      {rating.toFixed(1)}
    </span>
  );
}
