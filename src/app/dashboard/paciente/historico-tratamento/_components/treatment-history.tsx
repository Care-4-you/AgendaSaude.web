"use client";

import { useRef, useState } from "react";

import { useAuth } from "@/hooks/auth";
import { TreatmentStatus } from "@/shared/interfaces/ITreatment";
import { CalendarCheck, FileSearch, RefreshCw } from "lucide-react";

import { pluralizeTreatments } from "../_utils/treatment-rules";
import {
  TREATMENT_HISTORY_PATH,
  TREATMENT_TABS
} from "../_utils/treatment-rules";

import { useTreatments, useTreatmentYears } from "../_hook/useTreatments";
import {
  HistoryEmptyBlock,
  HistoryListLoading,
  HistoryNotice
} from "../../_components/history/history-feedback";
import { HistoryPagination } from "../../_components/history/history-pagination";
import { HistoryTabs } from "../../_components/history/history-tabs";
import { YearSelect } from "../../_components/history/year-select";
import { TreatmentCard } from "./treatment-card";

interface TreatmentHistoryProps {
  status: TreatmentStatus;
}

/**
 * Lista de uma aba. Montada de novo a cada troca de aba (key no pai), então
 * o ano começa vazio sempre que o paciente abre os finalizados.
 */
export function TreatmentHistory({ status }: TreatmentHistoryProps) {
  const { user } = useAuth();
  const listRef = useRef<HTMLDivElement>(null);
  const [year, setYear] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [yearMenuOpen, setYearMenuOpen] = useState(false);

  const isFinished = status === "finalizado";
  const { years, isLoading: isLoadingYears } = useTreatmentYears();
  const {
    treatments,
    total,
    pageSize,
    isLoading,
    isChangingPage,
    error,
    refetch
  } = useTreatments({ status, year, page });

  const handleYearChange = (nextYear: number) => {
    setYear(nextYear);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderContent = () => {
    if (isFinished && year === null) {
      return (
        <HistoryEmptyBlock
          icon={<CalendarCheck className="h-5 w-5" />}
          iconClassName="bg-emerald-50 text-emerald-600"
          title="Selecione um ano"
          description="Escolha o ano acima para ver os tratamentos finalizados."
        />
      );
    }

    if (isLoading)
      return <HistoryListLoading label="Carregando seus tratamentos…" />;

    if (error) {
      return (
        <HistoryEmptyBlock
          icon={<RefreshCw className="h-5 w-5" />}
          iconClassName="bg-red-50 text-red-600"
          title="Não foi possível carregar seus tratamentos"
          description="Verifique sua conexão e tente de novo."
          actionLabel="Tentar de novo"
          onAction={() => refetch()}
        />
      );
    }

    if (total === 0) {
      return isFinished ? (
        <HistoryEmptyBlock
          icon={<FileSearch className="h-5 w-5" />}
          title={`Nenhum tratamento em ${year}`}
          description="Não encontramos tratamentos finalizados neste ano. Escolha outro ano para continuar."
          actionLabel="Escolher outro ano"
          onAction={() => setYearMenuOpen(true)}
        />
      ) : (
        <HistoryEmptyBlock
          icon={<FileSearch className="h-5 w-5" />}
          title="Nenhum tratamento em andamento"
          description="Quando um médico prescrever um tratamento para você, ele aparece aqui."
        />
      );
    }

    return (
      <div className="flex flex-col gap-4">
        <p className="font-poppins text-sm font-semibold text-agenda-saude-purple-200">
          {isFinished
            ? `${pluralizeTreatments(total)} ${total === 1 ? "finalizado" : "finalizados"} em ${year}`
            : `${pluralizeTreatments(total)} em andamento`}
        </p>

        <div
          className={
            isChangingPage
              ? "flex flex-col gap-4 opacity-60 transition-opacity"
              : "flex flex-col gap-4 transition-opacity"
          }
          aria-busy={isChangingPage}
        >
          {treatments.map((treatment) => (
            <TreatmentCard
              key={treatment.id}
              treatment={treatment}
              patientName={user?.name}
            />
          ))}
        </div>

        <HistoryPagination
          page={page}
          pageSize={pageSize}
          total={total}
          onPageChange={handlePageChange}
          disabled={isChangingPage}
        />
      </div>
    );
  };

  return (
    <section ref={listRef} className="flex scroll-mt-24 flex-col gap-5">
      <HistoryTabs
        basePath={TREATMENT_HISTORY_PATH}
        options={TREATMENT_TABS}
        current={status}
        aria-label="Filtro de tratamentos"
      />

      {isFinished ? (
        <YearSelect
          years={years}
          value={year}
          onChange={handleYearChange}
          open={yearMenuOpen}
          onOpenChange={setYearMenuOpen}
          isLoading={isLoadingYears}
        />
      ) : (
        <HistoryNotice>
          <strong>Importante:</strong> enquanto o tratamento estiver em
          andamento, você pode anexar exames e procedimentos e trocar os
          arquivos que enviou.
        </HistoryNotice>
      )}

      {renderContent()}
    </section>
  );
}
