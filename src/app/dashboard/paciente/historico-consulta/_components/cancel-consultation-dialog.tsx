"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle
} from "@/components/ui/dialog";
import { IConsultation } from "@/shared/interfaces/IConsultation";
import { CalendarX2, Loader2 } from "lucide-react";

import { formatConsultationDate } from "../_utils/consultation-rules";

interface CancelConsultationDialogProps {
  /** undefined fecha o pop-up. */
  consultation?: IConsultation;
  isCancelling: boolean;
  error?: string | null;
  onConfirm: (consultation: IConsultation) => void;
  onClose: () => void;
}

/** Confirmação antes de desmarcar: a ação não pode ser desfeita. */
export function CancelConsultationDialog({
  consultation,
  isCancelling,
  error,
  onConfirm,
  onClose
}: CancelConsultationDialogProps) {
  const handleOpenChange = (open: boolean) => {
    if (!open && !isCancelling) onClose();
  };

  return (
    <Dialog open={!!consultation} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md gap-5 rounded-2xl p-8 text-center">
        {consultation && (
          <>
            <span
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-agenda-saude-orange"
              aria-hidden="true"
            >
              <CalendarX2 className="h-6 w-6" />
            </span>

            <div className="flex flex-col gap-2">
              <DialogTitle className="font-museo text-2xl font-bold text-agenda-saude-purple-200">
                Desmarcar consulta?
              </DialogTitle>
              <DialogDescription className="font-poppins text-sm text-slate-500">
                {consultation.specialty} com {consultation.doctorName} em{" "}
                {formatConsultationDate(consultation)}, às {consultation.time}.
                Essa ação não pode ser desfeita.
              </DialogDescription>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-3 py-2 font-poppins text-xs text-red-700"
              >
                {error}
              </p>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={onClose}
                disabled={isCancelling}
                className="rounded-lg border border-agenda-saude-purple-200 px-6 py-2.5 font-poppins text-sm font-semibold text-agenda-saude-purple-200 transition-colors hover:bg-slate-50 disabled:opacity-60"
              >
                Manter consulta
              </button>
              <button
                type="button"
                onClick={() => onConfirm(consultation)}
                disabled={isCancelling}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-agenda-saude-orange px-6 py-2.5 font-poppins text-sm font-semibold text-white transition-colors hover:bg-agenda-saude-orange/90 disabled:opacity-70"
              >
                {isCancelling && (
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                )}
                {isCancelling ? "Desmarcando…" : "Sim, desmarcar"}
              </button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
