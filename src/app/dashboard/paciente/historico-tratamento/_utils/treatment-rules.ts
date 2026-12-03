import { formatDateBR, fromISODate, getToday } from "@/lib/date";
import { ITreatment, TreatmentStatus } from "@/shared/interfaces/ITreatment";
import { differenceInCalendarDays, parseISO } from "date-fns";

/** Cards por página, nas duas abas. */
export const TREATMENTS_PAGE_SIZE = 3;

export const TREATMENT_HISTORY_PATH =
  "/dashboard/paciente/historico-tratamento";

export const TREATMENT_TABS: { value: TreatmentStatus; label: string }[] = [
  { value: "em-andamento", label: "Em andamento" },
  { value: "finalizado", label: "Finalizados" }
];

export function isTreatmentStatus(value: unknown): value is TreatmentStatus {
  return value === "em-andamento" || value === "finalizado";
}

/** Duração total em dias, contando o primeiro e o último dia. */
export function getTreatmentDuration({ startDate, endDate }: ITreatment) {
  return (
    differenceInCalendarDays(fromISODate(endDate), fromISODate(startDate)) + 1
  );
}

/**
 * Dia atual do tratamento ("Dia 16 de 92"). Fica dentro do intervalo mesmo
 * quando o médico ainda não encerrou um tratamento que já passou do fim.
 */
export function getTreatmentDay(treatment: ITreatment) {
  const total = getTreatmentDuration(treatment);
  const elapsed =
    differenceInCalendarDays(getToday(), fromISODate(treatment.startDate)) + 1;

  return { day: Math.min(Math.max(elapsed, 1), total), total };
}

/** "05/10/2026 – 05/01/2027" */
export function formatTreatmentPeriod({ startDate, endDate }: ITreatment) {
  return `${formatDateBR(fromISODate(startDate))} – ${formatDateBR(fromISODate(endDate))}`;
}

export function formatUploadDate(isoDateTime: string) {
  return formatDateBR(parseISO(isoDateTime));
}

/** "1 tratamento" / "2 tratamentos" */
export function pluralizeTreatments(count: number) {
  return `${count} ${count === 1 ? "tratamento" : "tratamentos"}`;
}

/* ---------- Anexos ---------- */

const ACCEPTED_TYPES: Record<string, string> = {
  "application/pdf": "PDF",
  "image/jpeg": "JPG",
  "image/png": "PNG"
};

export const ACCEPTED_FILE_INPUT = Object.keys(ACCEPTED_TYPES).join(",");
export const MAX_FILE_SIZE = 10 * 1024 * 1024;

/** Mensagem de erro ou null quando o arquivo pode ser enviado. */
export function validateAttachmentFile(file: File) {
  if (!ACCEPTED_TYPES[file.type]) {
    return "Formato não aceito. Envie um arquivo PDF, JPG ou PNG.";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "Arquivo maior que 10 MB. Escolha um arquivo menor.";
  }

  return null;
}

export function getFileTypeLabel(mimeType: string) {
  return ACCEPTED_TYPES[mimeType] ?? "Arquivo";
}

export function isImageFile(mimeType: string) {
  return mimeType.startsWith("image/");
}

/** "248 KB" / "1,2 MB" */
export function formatFileSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;

  return `${(bytes / (1024 * 1024)).toLocaleString("pt-BR", {
    maximumFractionDigits: 1
  })} MB`;
}
