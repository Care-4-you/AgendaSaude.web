"use client";

import { TreatmentStatus } from "@/shared/interfaces/ITreatment";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { listTreatments, listTreatmentYears } from "../_utils/mock-treatments";
import { TREATMENTS_PAGE_SIZE } from "../_utils/treatment-rules";

export const TREATMENTS_QUERY_KEY = "patient-treatments";

interface UseTreatmentsParams {
  status: TreatmentStatus;
  /** Finalizados só carregam depois que o paciente escolhe o ano. */
  year: number | null;
  page: number;
}

export function useTreatments({ status, year, page }: UseTreatmentsParams) {
  const needsYear = status === "finalizado";
  const enabled = !needsYear || year !== null;

  const { data, isLoading, isFetching, isPlaceholderData, error, refetch } =
    useQuery({
      queryKey: [TREATMENTS_QUERY_KEY, status, year, page],
      queryFn: () =>
        listTreatments({
          status,
          year: needsYear ? year ?? undefined : undefined,
          page,
          pageSize: TREATMENTS_PAGE_SIZE
        }),
      enabled,
      // Mantém a página anterior na tela enquanto a próxima carrega
      placeholderData: keepPreviousData
    });

  return {
    treatments: data?.items ?? [],
    total: data?.total ?? 0,
    pageSize: TREATMENTS_PAGE_SIZE,
    isLoading: enabled && isLoading,
    isChangingPage: isFetching && isPlaceholderData,
    error,
    refetch
  };
}

export function useTreatmentYears() {
  const { data, isLoading } = useQuery({
    queryKey: [TREATMENTS_QUERY_KEY, "years"],
    queryFn: listTreatmentYears,
    staleTime: Infinity
  });

  return { years: data ?? [], isLoading };
}
