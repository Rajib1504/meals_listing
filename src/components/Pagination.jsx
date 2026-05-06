/** Compact pagination with ellipsis */
function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const buildRange = () => {
    const delta = 2, range = [];
    for (let i = Math.max(2, page - delta); i <= Math.min(totalPages - 1, page + delta); i++) range.push(i);
    if (page - delta > 2) range.unshift("...");
    if (page + delta < totalPages - 1) range.push("...");
    range.unshift(1);
    if (totalPages > 1) range.push(totalPages);
    return range;
  };

  const base   = "inline-flex items-center justify-center h-9 min-w-9 px-3 rounded-xl text-sm font-medium border transition-colors duration-150 disabled:opacity-30 disabled:cursor-not-allowed";
  const idle   = "bg-white border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50";
  const active = "bg-orange-500 border-orange-500 text-white";

  return (
    <nav className="flex items-center justify-center gap-1.5 flex-wrap" aria-label="Pagination">
      <button id="pg-prev" className={`${base} ${idle}`} onClick={() => onPageChange(page - 1)} disabled={page === 1} aria-label="Previous">
        ← Prev
      </button>

      {buildRange().map((p, i) =>
        p === "..." ? (
          <span key={`e${i}`} className="px-1 text-sm text-gray-400">…</span>
        ) : (
          <button key={p} id={`pg-${p}`} className={`${base} ${p === page ? active : idle}`} onClick={() => onPageChange(p)} aria-current={p === page ? "page" : undefined}>
            {p}
          </button>
        )
      )}

      <button id="pg-next" className={`${base} ${idle}`} onClick={() => onPageChange(page + 1)} disabled={page === totalPages} aria-label="Next">
        Next →
      </button>
    </nav>
  );
}

export default Pagination;
