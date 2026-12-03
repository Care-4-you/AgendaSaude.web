import { Clock } from "lucide-react";

/** Cartão base dos históricos, com as duas barrinhas de destaque no topo. */
export function HistoryCard({ children }: { children: React.ReactNode }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-3 flex gap-2" aria-hidden="true">
        <span className="h-1 w-5 rounded-full bg-agenda-saude-purple-200" />
        <span className="h-1 w-44 rounded-full bg-agenda-saude-purple-100" />
      </div>
      {children}
    </article>
  );
}

interface HistoryStatusSummaryProps {
  icon: React.ReactNode;
  status: string;
  /** Leitura para leitor de tela antes da data, ex.: "Data da consulta: ". */
  dateLabel: string;
  date: string;
  /** Texto do selo roxo com relógio: horário, "Dia 16 de 92"… */
  badge: string;
  children?: React.ReactNode;
}

/** Coluna da direita: situação, data e selo com relógio. */
export function HistoryStatusSummary({
  icon,
  status,
  dateLabel,
  date,
  badge,
  children
}: HistoryStatusSummaryProps) {
  return (
    <div className="flex flex-col gap-1 sm:items-end">
      <p className="flex items-center gap-1.5 font-poppins text-base font-bold text-black">
        <span aria-hidden="true">{icon}</span>
        {status}
      </p>
      <p className="font-poppins text-xs text-slate-400">
        <span className="sr-only">{dateLabel}</span>
        {date}
      </p>
      <span className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-agenda-saude-purple-100 px-3 py-1 font-poppins text-xs font-semibold text-white">
        {badge}
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      {children}
    </div>
  );
}
