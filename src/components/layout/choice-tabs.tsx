import Link from "next/link";

import cn from "@/lib/cn";

export interface ChoiceTabOption {
  value: string;
  label: string;
}

interface ChoiceTabsProps {
  /** Rota da funcionalidade; a aba vai na query `param`. */
  basePath: string;
  /** Nome do parâmetro da URL que guarda a aba. */
  param?: string;
  options: ChoiceTabOption[];
  current: string;
  "aria-label": string;
}

/**
 * Abas para trocar de ação depois da escolha inicial. Trocam pela URL, para
 * o voltar do navegador funcionar.
 */
export function ChoiceTabs({
  basePath,
  param = "status",
  options,
  current,
  "aria-label": ariaLabel
}: ChoiceTabsProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className="inline-flex w-fit max-w-full flex-wrap rounded-full border border-slate-200 bg-white p-1 shadow-sm"
    >
      {options.map((option) => {
        const active = option.value === current;

        return (
          <Link
            key={option.value}
            href={`${basePath}?${param}=${option.value}`}
            replace
            aria-current={active ? "page" : undefined}
            className={cn(
              "min-w-36 rounded-full px-5 py-2 text-center font-poppins text-sm font-semibold transition-colors sm:min-w-40",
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
