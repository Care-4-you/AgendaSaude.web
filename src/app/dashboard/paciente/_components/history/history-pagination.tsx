"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface HistoryPaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

const arrowClassName =
  "rounded-full p-1.5 text-agenda-saude-purple-200 transition-colors hover:bg-slate-200 disabled:pointer-events-none disabled:text-slate-300";

/** "1–3 de 9" com setas de página anterior e próxima. */
export function HistoryPagination({
  page,
  pageSize,
  total,
  onPageChange,
  disabled = false
}: HistoryPaginationProps) {
  const lastPage = Math.max(1, Math.ceil(total / pageSize));
  const first = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const last = Math.min(page * pageSize, total);

  return (
    <nav
      aria-label="Paginação"
      className="flex items-center justify-end gap-2 font-poppins text-xs text-slate-500"
    >
      <span aria-live="polite">
        {first}–{last} de {total}
      </span>
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={disabled || page <= 1}
        aria-label="Página anterior"
        className={arrowClassName}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={disabled || page >= lastPage}
        aria-label="Próxima página"
        className={arrowClassName}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
