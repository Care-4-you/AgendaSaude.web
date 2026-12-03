import Link from "next/link";

import cn from "@/lib/cn";

export interface HistoryTabOption {
  value: string;
  label: string;
}

interface HistoryTabsProps {
  /** Rota da funcionalidade; a aba vai em ?status=. */
  basePath: string;
  options: HistoryTabOption[];
  current: string;
  "aria-label": string;
}

/**
 * Abas dos históricos do paciente. Trocam pela URL, para o voltar do
 * navegador funcionar.
 */
export function HistoryTabs({
  basePath,
  options,
  current,
  "aria-label": ariaLabel
}: HistoryTabsProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className="inline-flex w-fit rounded-full border border-slate-200 bg-white p-1 shadow-sm"
    >
      {options.map((option) => {
        const active = option.value === current;

        return (
          <Link
            key={option.value}
            href={`${basePath}?status=${option.value}`}
            replace
            aria-current={active ? "page" : undefined}
            className={cn(
              "w-36 rounded-full py-2 text-center font-poppins text-sm font-semibold transition-colors sm:w-40",
              active
                ? "bg-agenda-saude-purple-200 text-white"
                : "text-slate-600 hover:text-agenda-saude-purple-200"
            )}
          >
            {option.label}
          </Link>
        );
      })}
    </nav>
  );
}
