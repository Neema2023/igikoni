import Link from "next/link";

type Props = { page: number; totalPages: number; q?: string };

function href(page: number, q?: string) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/recipes?${qs}` : "/recipes";
}

const base = "min-w-10 rounded-full px-3 py-2 text-center text-sm font-semibold ring-1 ring-ink/15";

/** Plain <Link>s, so pagination works without JavaScript. */
export default function Pagination({ page, totalPages, q }: Props) {
  if (totalPages <= 1) return null;

  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  const numbers = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      {page > 1 ? (
        <Link href={href(page - 1, q)} rel="prev" className={`${base} bg-white hover:bg-mint`}>
          Previous
        </Link>
      ) : (
        <span className={`${base} bg-transparent text-muted`} aria-disabled="true">
          Previous
        </span>
      )}
      {numbers.map((n) => (
        <Link
          key={n}
          href={href(n, q)}
          aria-current={n === page ? "page" : undefined}
          className={`${base} ${n === page ? "bg-leaf text-white" : "bg-white hover:bg-mint"}`}
        >
          {n}
        </Link>
      ))}
      {page < totalPages ? (
        <Link href={href(page + 1, q)} rel="next" className={`${base} bg-white hover:bg-mint`}>
          Next
        </Link>
      ) : (
        <span className={`${base} bg-transparent text-muted`} aria-disabled="true">
          Next
        </span>
      )}
    </nav>
  );
}
