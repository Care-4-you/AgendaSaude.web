import Link from "next/link";

import { IConsultation } from "@/shared/interfaces/IConsultation";
import { CalendarCheck, CalendarDays } from "lucide-react";

import {
  buildRescheduleHref,
  formatConsultationDate
} from "../_utils/consultation-rules";

import {
  HistoryCard,
  HistoryStatusSummary
} from "../../_components/history/history-card";

interface ConsultationCardProps {
  consultation: IConsultation;
  patientName?: string;
  /** Só nas agendadas: abre a confirmação de desmarcar. */
  onCancel?: (consultation: IConsultation) => void;
}

export function ConsultationCard({
  consultation,
  patientName,
  onCancel
}: ConsultationCardProps) {
  const isScheduled = consultation.status === "agendada";

  return (
    <HistoryCard>
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <div className="min-w-0">
          <p className="font-poppins text-xs font-medium text-slate-400">
            Consulta
          </p>
          <h3 className="font-poppins text-lg font-bold text-black">
            {consultation.doctorName}
          </h3>
          <p className="font-poppins text-sm text-slate-400">
            {consultation.specialty}
          </p>

          <dl className="mt-3 grid gap-0.5 font-poppins text-sm text-agenda-saude-purple-300">
            <div>
              <dt className="sr-only">Local:</dt>
              <dd>
                <span className="font-semibold">{consultation.clinicName}</span>{" "}
                · {consultation.clinicAddress}
              </dd>
            </div>
            {patientName && (
              <div className="flex gap-1">
                <dt>Paciente:</dt>
                <dd className="font-semibold">{patientName}</dd>
              </div>
            )}
          </dl>
        </div>

        <HistoryStatusSummary
          icon={
            isScheduled ? (
              <CalendarDays className="h-4 w-4" />
            ) : (
              <CalendarCheck className="h-4 w-4" />
            )
          }
          status={isScheduled ? "Agendada" : "Realizada"}
          dateLabel="Data da consulta: "
          date={formatConsultationDate(consultation)}
          badge={consultation.time}
        >
          {isScheduled ? (
            <button
              type="button"
              onClick={() => onCancel?.(consultation)}
              className="mt-3 w-fit rounded-lg border border-agenda-saude-orange px-4 py-2 font-poppins text-sm font-semibold text-agenda-saude-orange transition-colors hover:bg-orange-50"
            >
              Desmarcar consulta
            </button>
          ) : (
            <Link
              href={buildRescheduleHref(consultation)}
              className="mt-3 w-fit rounded-lg bg-agenda-saude-purple-100 px-4 py-2 font-poppins text-sm font-semibold text-white transition-colors hover:bg-agenda-saude-purple-200"
            >
              Agendar novamente
            </Link>
          )}
        </HistoryStatusSummary>
      </div>
    </HistoryCard>
  );
}
