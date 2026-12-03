import { formatDateBR, fromISODate } from "@/lib/date";
import {
  ConsultationStatus,
  IConsultation
} from "@/shared/interfaces/IConsultation";

export const CONSULTATION_HISTORY_PATH =
  "/dashboard/paciente/historico-consulta";

/** Cards por página, nas duas abas. */
export const CONSULTATIONS_PAGE_SIZE = 4;

/** Abas da lista: canceladas não aparecem no histórico. */
export type ConsultationTab = Exclude<ConsultationStatus, "cancelada">;

export const CONSULTATION_TABS: { value: ConsultationTab; label: string }[] = [
  { value: "agendada", label: "Agendadas" },
  { value: "realizada", label: "Realizadas" }
];

export function isConsultationTab(value: unknown): value is ConsultationTab {
  return value === "agendada" || value === "realizada";
}

/** "28/10/2026" */
export function formatConsultationDate({ date }: IConsultation) {
  return formatDateBR(fromISODate(date));
}

/** "1 consulta agendada" / "3 consultas realizadas em 2026" */
export function describeConsultationCount(
  count: number,
  tab: ConsultationTab,
  year: number | null
) {
  const noun = count === 1 ? "consulta" : "consultas";
  const status =
    tab === "agendada"
      ? count === 1
        ? "agendada"
        : "agendadas"
      : count === 1
        ? "realizada"
        : "realizadas";

  return tab === "realizada" && year
    ? `${count} ${noun} ${status} em ${year}`
    : `${count} ${noun} ${status}`;
}

/** Abre o fluxo de agendamento já com a clínica e a especialidade da consulta. */
export function buildRescheduleHref({ clinicId, specialty }: IConsultation) {
  const params = new URLSearchParams({
    clinicId: String(clinicId),
    especialidade: specialty
  });

  return `/agendamento?${params.toString()}`;
}
