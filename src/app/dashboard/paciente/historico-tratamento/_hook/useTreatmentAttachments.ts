"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  addAttachment,
  removeAttachment,
  replaceAttachment
} from "../_utils/mock-treatments";

import { TREATMENTS_QUERY_KEY } from "./useTreatments";

/**
 * Anexar, trocar e remover exames de um tratamento em andamento.
 * Cada ação recarrega a lista para refletir o anexo novo.
 */
export function useTreatmentAttachments(treatmentId: string) {
  const queryClient = useQueryClient();
  const onSuccess = () =>
    queryClient.invalidateQueries({ queryKey: [TREATMENTS_QUERY_KEY] });

  const add = useMutation({
    mutationFn: (file: File) => addAttachment(treatmentId, file),
    onSuccess
  });

  const replace = useMutation({
    mutationFn: ({
      attachmentId,
      file
    }: {
      attachmentId: string;
      file: File;
    }) => replaceAttachment(treatmentId, attachmentId, file),
    onSuccess
  });

  const remove = useMutation({
    mutationFn: (attachmentId: string) =>
      removeAttachment(treatmentId, attachmentId),
    onSuccess
  });

  return { add, replace, remove };
}
