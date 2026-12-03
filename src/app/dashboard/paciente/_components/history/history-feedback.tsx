"use client";

import { Skeleton } from "@/components/ui/skeleton";
import cn from "@/lib/cn";
import { CheckCircle2, Info, Loader2 } from "lucide-react";

interface HistoryEmptyBlockProps {
  icon: React.ReactNode;
  /** Classes do círculo atrás do ícone (cor de fundo e do ícone). */
  iconClassName?: string;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Bloco tracejado para "selecione um ano", lista vazia e erro. */
export function HistoryEmptyBlock({
  icon,
  iconClassName = "bg-slate-100 text-slate-500",
  title,
  description,
  actionLabel,
  onAction
}: HistoryEmptyBlockProps) {
  return (
    <div className="flex min-h-[200px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
      <span
        className={cn(
          "mb-2 flex h-12 w-12 items-center justify-center rounded-full",
          iconClassName
        )}
        aria-hidden="true"
      >
        {icon}
      </span>
      <p className="font-poppins text-base font-semibold text-agenda-saude-purple-200">
        {title}
      </p>
      <p className="max-w-md font-poppins text-sm text-slate-500">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-2 rounded-lg border border-agenda-saude-purple-200 px-5 py-2 font-poppins text-sm font-semibold text-agenda-saude-purple-200 transition-colors hover:bg-agenda-saude-purple-200 hover:text-white"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

function HistoryCardSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-full bg-slate-200" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-36 bg-slate-200" />
          <Skeleton className="h-3 w-20 bg-slate-200" />
        </div>
      </div>
      <div className="mt-6 flex gap-6">
        <div className="flex flex-1 flex-col gap-3">
          <Skeleton className="h-3 w-44 bg-slate-200" />
          <Skeleton className="h-16 w-full bg-slate-200" />
          <Skeleton className="mt-4 h-3 w-28 bg-slate-200" />
        </div>
        <div className="hidden w-36 flex-col gap-3 sm:flex">
          <Skeleton className="h-20 w-full bg-slate-200" />
          <Skeleton className="h-6 w-full rounded-full bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

/** Carregando: "Carregando suas consultas…" + dois cards de esqueleto. */
export function HistoryListLoading({ label }: { label: string }) {
  return (
    <div className="flex flex-col gap-4">
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-1 py-4 text-center"
      >
        <Loader2
          className="mb-2 h-8 w-8 animate-spin text-agenda-saude-purple-100"
          aria-hidden="true"
        />
        <p className="font-poppins text-sm font-semibold text-agenda-saude-purple-200">
          {label}
        </p>
        <p className="font-poppins text-xs text-slate-500">
          Isso leva só alguns segundos.
        </p>
      </div>

      <HistoryCardSkeleton />
      <HistoryCardSkeleton />
    </div>
  );
}

const noticeStyles = {
  info: {
    box: "border-orange-200 bg-orange-50 text-orange-800",
    icon: Info
  },
  success: {
    box: "border-emerald-200 bg-emerald-50 text-emerald-800",
    icon: CheckCircle2
  }
};

/** Faixa de aviso ("Importante: …") ou de sucesso acima da lista. */
export function HistoryNotice({
  variant = "info",
  children
}: {
  variant?: keyof typeof noticeStyles;
  children: React.ReactNode;
}) {
  const { box, icon: Icon } = noticeStyles[variant];

  return (
    <p
      role={variant === "success" ? "status" : undefined}
      className={cn(
        "flex items-start gap-2 rounded-lg border px-4 py-2.5 font-poppins text-xs",
        box
      )}
    >
      <Icon className="mt-px h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
