import Link from "next/link";

import cn from "@/lib/cn";

export interface HistoryOverviewOption {
  href: string;
  title: string;
  description: string;
  cta: string;
  icon: React.ReactNode;
  /** Cor do círculo do ícone. */
  iconClassName: string;
  /** Cor do texto "Ver … →". */
  ctaClassName: string;
}

interface HistoryOverviewProps {
  heading: string;
  description: string;
  options: HistoryOverviewOption[];
}

/** Tela de entrada dos históricos: o paciente escolhe qual lista quer ver. */
export function HistoryOverview({
  heading,
  description,
  options
}: HistoryOverviewProps) {
  return (
    <section className="flex flex-col gap-6">
      <div>
        <h2 className="font-museo text-2xl font-bold text-agenda-saude-purple-200">
          {heading}
        </h2>
        <p className="mt-1 font-poppins text-sm text-slate-500">
          {description}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {options.map((option) => (
          <Link
            key={option.href}
            href={option.href}
            className="group flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <span
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full",
                option.iconClassName
              )}
              aria-hidden="true"
            >
              {option.icon}
            </span>
            <h3 className="font-poppins text-lg font-semibold text-agenda-saude-purple-200">
              {option.title}
            </h3>
            <p className="font-poppins text-sm text-slate-500">
              {option.description}
            </p>
            <span
              className={cn(
                "font-poppins text-sm font-semibold group-hover:underline",
                option.ctaClassName
              )}
            >
              {option.cta} →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
