"use client";

import { useRef, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle
} from "@/components/ui/dialog";
import {
  ITreatmentAttachment,
  TreatmentStatus
} from "@/shared/interfaces/ITreatment";
import { Download, Loader2, RefreshCw, Trash2 } from "lucide-react";

import {
  ACCEPTED_FILE_INPUT,
  formatFileSize,
  formatUploadDate,
  getFileTypeLabel,
  isImageFile,
  validateAttachmentFile
} from "../_utils/treatment-rules";

import { useTreatmentAttachments } from "../_hook/useTreatmentAttachments";

interface AttachmentDialogProps {
  treatmentId: string;
  status: TreatmentStatus;
  /** undefined fecha o pop-up (ex.: depois de remover o anexo). */
  attachment?: ITreatmentAttachment;
  onClose: () => void;
}

function AttachmentPreview({
  attachment
}: {
  attachment: ITreatmentAttachment;
}) {
  if (isImageFile(attachment.mimeType)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={attachment.url}
        alt={`Pré-visualização de ${attachment.fileName}`}
        className="h-full w-full object-contain"
      />
    );
  }

  return (
    <iframe
      src={attachment.url}
      title={`Pré-visualização de ${attachment.fileName}`}
      className="h-full w-full rounded-lg bg-white"
    />
  );
}

/**
 * Pop-up do anexo: visualizar e baixar sempre; trocar e remover só nos
 * tratamentos em andamento e nos arquivos que o próprio paciente enviou.
 */
export function AttachmentDialog({
  treatmentId,
  status,
  attachment,
  onClose
}: AttachmentDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmingRemoval, setConfirmingRemoval] = useState(false);
  const { replace, remove } = useTreatmentAttachments(treatmentId);

  const isBusy = replace.isPending || remove.isPending;
  const canEdit =
    status === "em-andamento" && attachment?.uploadedBy === "paciente";

  const handleOpenChange = (open: boolean) => {
    if (open || isBusy) return;

    setError(null);
    setConfirmingRemoval(false);
    onClose();
  };

  const handleReplace = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file || !attachment) return;

    const validationError = validateAttachmentFile(file);
    setError(validationError);

    if (validationError) return;

    replace.mutate(
      { attachmentId: attachment.id, file },
      { onError: (err) => setError(err.message) }
    );
  };

  const handleRemove = () => {
    if (!attachment) return;

    remove.mutate(attachment.id, {
      onSuccess: () => {
        setConfirmingRemoval(false);
        onClose();
      },
      onError: (err) => setError(err.message)
    });
  };

  return (
    <Dialog open={!!attachment} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl gap-5 rounded-2xl p-6 sm:p-8">
        {attachment && (
          <>
            <div className="pr-6">
              <DialogTitle className="font-museo text-xl font-bold text-agenda-saude-purple-200">
                Anexo do exame
              </DialogTitle>
              <DialogDescription className="mt-1 break-all font-poppins text-xs text-slate-500">
                {attachment.fileName} · {formatFileSize(attachment.size)}
              </DialogDescription>
            </div>

            <div className="relative h-72 overflow-hidden rounded-xl bg-slate-100 p-3">
              <AttachmentPreview attachment={attachment} />

              {replace.isPending && (
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-white/80 font-poppins text-sm font-semibold text-agenda-saude-purple-200">
                  <Loader2
                    className="h-5 w-5 animate-spin"
                    aria-hidden="true"
                  />
                  Enviando o novo arquivo…
                </div>
              )}
            </div>

            <p className="font-poppins text-xs text-slate-500">
              Enviado por {attachment.uploaderName} em{" "}
              {formatUploadDate(attachment.uploadedAt)} ·{" "}
              {getFileTypeLabel(attachment.mimeType)}
              {status === "em-andamento" && !canEdit && (
                <> · Arquivo do médico: só pode ser visualizado e baixado.</>
              )}
            </p>

            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 px-3 py-2 font-poppins text-xs text-red-700"
              >
                {error}
              </p>
            )}

            {confirmingRemoval ? (
              <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-poppins text-sm text-red-800">
                  Remover este anexo do tratamento?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmingRemoval(false)}
                    disabled={isBusy}
                    className="rounded-lg px-4 py-2 font-poppins text-sm font-semibold text-slate-600 hover:bg-white"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={handleRemove}
                    disabled={isBusy}
                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-poppins text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    {remove.isPending && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    Remover
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                {canEdit ? (
                  <div className="flex gap-2">
                    <input
                      ref={inputRef}
                      type="file"
                      accept={ACCEPTED_FILE_INPUT}
                      className="hidden"
                      onChange={handleReplace}
                    />
                    <button
                      type="button"
                      onClick={() => inputRef.current?.click()}
                      disabled={isBusy}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 font-poppins text-sm font-semibold text-agenda-saude-purple-100 hover:bg-slate-100 disabled:opacity-60"
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      Trocar arquivo
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingRemoval(true)}
                      disabled={isBusy}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 font-poppins text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      Remover
                    </button>
                  </div>
                ) : (
                  <span />
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleOpenChange(false)}
                    disabled={isBusy}
                    className="flex-1 rounded-lg border border-agenda-saude-purple-200 px-5 py-2.5 font-poppins text-sm font-semibold text-agenda-saude-purple-200 transition-colors hover:bg-slate-50 sm:flex-none"
                  >
                    Fechar
                  </button>
                  <a
                    href={attachment.url}
                    download={attachment.fileName}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-agenda-saude-green-100 px-5 py-2.5 font-poppins text-sm font-semibold text-white transition-colors hover:bg-agenda-saude-green-100/90 sm:flex-none"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Baixar exame
                  </a>
                </div>
              </div>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
