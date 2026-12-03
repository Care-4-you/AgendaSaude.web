"use client";

import { useEffect, useRef, useState } from "react";

import cn from "@/lib/cn";
import { ITreatment } from "@/shared/interfaces/ITreatment";
import {
  Activity,
  CalendarCheck,
  ChevronDown,
  Loader2,
  Paperclip,
  Upload
} from "lucide-react";

import {
  ACCEPTED_FILE_INPUT,
  formatTreatmentPeriod,
  getTreatmentDay,
  getTreatmentDuration,
  validateAttachmentFile
} from "../_utils/treatment-rules";

import { useTreatmentAttachments } from "../_hook/useTreatmentAttachments";
import {
  HistoryCard,
  HistoryStatusSummary
} from "../../_components/history/history-card";
import { AttachmentDialog } from "./attachment-dialog";

interface TreatmentCardProps {
  treatment: ITreatment;
  patientName?: string;
}

function StatusSummary({ treatment }: { treatment: ITreatment }) {
  const isOngoing = treatment.status === "em-andamento";
  const { day, total } = getTreatmentDay(treatment);

  return (
    <HistoryStatusSummary
      icon={
        isOngoing ? (
          <Activity className="h-4 w-4" />
        ) : (
          <CalendarCheck className="h-4 w-4" />
        )
      }
      status={isOngoing ? "Em andamento" : "Finalizado"}
      dateLabel="Período do tratamento: "
      date={formatTreatmentPeriod(treatment)}
      badge={
        isOngoing
          ? `Dia ${day} de ${total}`
          : `${getTreatmentDuration(treatment)} dias de tratamento`
      }
    />
  );
}

/** Prescrição em duas linhas, com "Ver mais" só quando o texto não cabe. */
function Prescription({ text }: { text: string }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const element = textRef.current;

    if (!element || expanded) return;

    const measure = () =>
      setOverflows(element.scrollHeight > element.clientHeight + 1);

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);

    return () => observer.disconnect();
  }, [expanded, text]);

  return (
    <div className="rounded-xl bg-slate-50 px-4 py-3">
      <p className="mb-1 font-poppins text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        Prescrição do médico
      </p>
      <p
        ref={textRef}
        className={cn(
          "font-poppins text-sm leading-relaxed text-slate-600",
          !expanded && "line-clamp-2"
        )}
      >
        {text}
      </p>
      {(overflows || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="mt-1 inline-flex items-center gap-1 font-poppins text-xs font-semibold text-agenda-saude-purple-200 hover:underline"
        >
          {expanded ? "Ver menos" : "Ver mais"}
          <ChevronDown
            className={cn("h-3.5 w-3.5", expanded && "rotate-180")}
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}

export function TreatmentCard({ treatment, patientName }: TreatmentCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [openAttachmentId, setOpenAttachmentId] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const { add } = useTreatmentAttachments(treatment.id);

  const isOngoing = treatment.status === "em-andamento";
  // Lido da lista atualizada: reflete troca e remoção feitas no pop-up
  const openAttachment = treatment.attachments.find(
    (item) => item.id === openAttachmentId
  );

  const handleAttach = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    const validationError = validateAttachmentFile(file);
    setUploadError(validationError);

    if (validationError) return;

    add.mutate(file, { onError: (err) => setUploadError(err.message) });
  };

  return (
    <HistoryCard>
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <div className="min-w-0">
          <p className="font-poppins text-xs font-medium text-slate-400">
            Tratamento · possível diagnóstico
          </p>
          <h3 className="font-poppins text-lg font-bold text-black">
            {treatment.diseaseName}
          </h3>
          <p className="font-poppins text-sm text-slate-400">
            {treatment.specialty}
          </p>

          <dl className="mt-3 grid gap-0.5 font-poppins text-sm text-agenda-saude-purple-300">
            <div className="flex gap-1">
              <dt className="sr-only">Médico:</dt>
              <dd className="font-semibold">{treatment.doctorName}</dd>
            </div>
            <div className="flex gap-1">
              <dt>Clínica:</dt>
              <dd className="font-semibold">{treatment.clinicName}</dd>
            </div>
            {patientName && (
              <div className="flex gap-1">
                <dt>Paciente:</dt>
                <dd className="font-semibold">{patientName}</dd>
              </div>
            )}
          </dl>
        </div>

        <StatusSummary treatment={treatment} />
      </div>

      <div className="mt-4">
        <Prescription text={treatment.prescription} />
      </div>

      <div className="mt-4 flex flex-col items-end gap-2">
        <div className="flex flex-wrap justify-end gap-2">
          {treatment.attachments.map((attachment) => (
            <button
              key={attachment.id}
              type="button"
              onClick={() => setOpenAttachmentId(attachment.id)}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-agenda-saude-purple-100 px-3 py-1.5 font-poppins text-xs transition-colors hover:bg-agenda-saude-purple-100/5"
            >
              <Paperclip
                className="h-3.5 w-3.5 shrink-0 text-agenda-saude-purple-200"
                aria-hidden="true"
              />
              <span className="font-semibold text-agenda-saude-purple-200">
                Anexo do exame
              </span>
              <span className="truncate text-slate-500">
                {attachment.fileName}
              </span>
            </button>
          ))}

          {isOngoing && (
            <>
              <input
                ref={inputRef}
                type="file"
                accept={ACCEPTED_FILE_INPUT}
                className="hidden"
                onChange={handleAttach}
              />
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={add.isPending}
                className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-agenda-saude-purple-100 px-3 py-1.5 font-poppins text-xs font-semibold text-agenda-saude-purple-100 transition-colors hover:bg-agenda-saude-purple-100/5 disabled:opacity-60"
              >
                {add.isPending ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {add.isPending ? "Enviando…" : "Anexar exame"}
              </button>
            </>
          )}

          {!isOngoing && treatment.attachments.length === 0 && (
            <span className="font-poppins text-xs text-slate-400">
              Nenhum exame anexado
            </span>
          )}
        </div>

        {uploadError && (
          <p role="alert" className="font-poppins text-xs text-red-600">
            {uploadError}
          </p>
        )}
      </div>

      <AttachmentDialog
        treatmentId={treatment.id}
        status={treatment.status}
        attachment={openAttachment}
        onClose={() => setOpenAttachmentId(null)}
      />
    </HistoryCard>
  );
}
