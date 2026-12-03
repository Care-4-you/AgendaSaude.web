"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from "@/components/ui/popover";
import cn from "@/lib/cn";
import { ChevronDown } from "lucide-react";

interface YearSelectProps {
  years: number[];
  value: number | null;
  onChange: (year: number) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isLoading?: boolean;
}

const LABEL_ID = "treatment-year-label";

/** Seletor de ano dos tratamentos finalizados. Aberto também pelo estado vazio. */
export function YearSelect({
  years,
  value,
  onChange,
  open,
  onOpenChange,
  isLoading = false
}: YearSelectProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span
        id={LABEL_ID}
        className="font-poppins text-sm font-medium text-agenda-saude-purple-200"
      >
        Escolha o ano:
      </span>

      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger
          aria-labelledby={LABEL_ID}
          disabled={isLoading}
          className={cn(
            "flex h-11 w-52 items-center justify-between rounded-lg border bg-white px-4 font-poppins text-sm transition-colors disabled:opacity-60",
            open
              ? "border-agenda-saude-purple-200"
              : "border-slate-200 hover:border-slate-300"
          )}
        >
          <span
            className={cn(
              value
                ? "font-semibold text-agenda-saude-purple-200"
                : "text-slate-400"
            )}
          >
            {isLoading ? "Carregando anos…" : value ?? "Selecione o ano"}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-agenda-saude-purple-200 transition-transform",
              open && "rotate-180"
            )}
            aria-hidden="true"
          />
        </PopoverTrigger>

        <PopoverContent
          align="start"
          className="w-[--radix-popover-trigger-width] p-1"
        >
          <ul aria-labelledby={LABEL_ID}>
            {years.map((year) => {
              const selected = year === value;

              return (
                <li key={year}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      onChange(year);
                      onOpenChange(false);
                    }}
                    className={cn(
                      "w-full rounded-md px-3 py-2 text-left font-poppins text-sm text-slate-600 transition-colors hover:bg-slate-100",
                      selected &&
                        "bg-slate-100 font-semibold text-agenda-saude-purple-200"
                    )}
                  >
                    {year}
                  </button>
                </li>
              );
            })}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );
}
