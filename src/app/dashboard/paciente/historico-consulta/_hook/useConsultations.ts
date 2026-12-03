"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient
} from "@tanstack/react-query";

import {
  CONSULTATIONS_PAGE_SIZE,
  ConsultationTab
} from "../_utils/consultation-rules";
import {
  cancelConsultation,
  listConsultations,
  listConsultationYears
} from "../_utils/mock-consultations";

export const CONSULTATIONS_QUERY_KEY = "patient-consultations";

interface UseConsultationsParams {
  status: ConsultationTab;
  /** Realizadas só carregam depois que o paciente escolhe o ano. */
  year: number | null;
  page: number;
}

export function useConsultations({
  status,
  year,
  page
}: UseConsultationsParams) {
  const needsYear = status === "realizada";
  const enabled = !needsYear || year !== null;

  const { data, isLoading, isFetching, isPlaceholderData, error, refetch } =
    useQuery({
      queryKey: [CONSULTATIONS_QUERY_KEY, status, year, page],
      queryFn: () =>
        listConsultations({
          status,
          year: needsYear ? year ?? undefined : undefined,
          page,
          pageSize: CONSULTATIONS_PAGE_SIZE
        }),
      enabled,
      // Mantém a página anterior na tela enquanto a próxima carrega
      placeholderData: keepPreviousData
    });

  return {
    consultations: data?.items ?? [],
    total: data?.total ?? 0,
    pageSize: CONSULTATIONS_PAGE_SIZE,
    isLoading: enabled && isLoading,
    isChangingPage: isFetching && isPlaceholderData,
    error,
    refetch
  };
}

export function useConsultationYears() {
  const { data, isLoading } = useQuery({
    queryKey: [CONSULTATIONS_QUERY_KEY, "years"],
    queryFn: listConsultationYears,
    staleTime: Infinity
  });

  return { years: data ?? [], isLoading };
}

export function useCancelConsultation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelConsultation,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [CONSULTATIONS_QUERY_KEY] })
  });
}
