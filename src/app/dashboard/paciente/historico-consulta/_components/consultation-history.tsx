"use client";

import { useEffect, useRef, useState } from "react";

import { useAuth } from "@/hooks/auth";
import { IConsultation } from "@/shared/interfaces/IConsultation";
import { CalendarCheck, FileSearch, RefreshCw } from "lucide-react";

import {
  CONSULTATION_HISTORY_PATH,
  CONSULTATION_TABS,
  ConsultationTab,
  describeConsultationCount,
  formatConsultationDate
} from "../_utils/consultation-rules";

import {
  useCancelConsultation,
  useConsultations,
  useConsultationYears
} from "../_hook/useConsultations";
import {
  HistoryEmptyBlock,
  HistoryListLoading,
  HistoryNotice
} from "../../_components/history/history-feedback";
import { HistoryPagination } from "../../_components/history/history-pagination";
import { HistoryTabs } from "../../_components/history/history-tabs";
import { YearSelect } from "../../_components/history/year-select";
import { CancelConsultationDialog } from "./cancel-consultation-dialog";
import { ConsultationCard } from "./consultation-card";

interface ConsultationHistoryProps {
  status: ConsultationTab;
}

/**
 * Lista de uma aba. Montada de novo a cada troca de aba (key no pai), então
 * o ano começa vazio sempre que o paciente abre as realizadas.
 */
export function ConsultationHistory({ status }: ConsultationHistoryProps) {
  const { user } = useAuth();
  const listRef = useRef<HTMLElement>(null);
  const [year, setYear] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [yearMenuOpen, setYearMenuOpen] = useState(false);
  const [toCancel, setToCancel] = useState<IConsultation>();
  const [cancelledMessage, setCancelledMessage] = useState<string | null>(null);

  const isDone = status === "realizada";
  const { years, isLoading: isLoadingYears } = useConsultationYears();
  const cancel = useCancelConsultation();
  const {
    consultations,
    total,
    pageSize,
    isLoading,
    isChangingPage,
    error,
    refetch
  } = useConsultations({ status, year, page });

  // Desmarcou a única consulta da última página: volta uma página
  useEffect(() => {
    if (!isLoading && page > 1 && total > 0 && consultations.length === 0) {
      setPage((current) => current - 1);
    }
  }, [consultations.length, isLoading, page, total]);

  const handleYearChange = (nextYear: number) => {
    setYear(nextYear);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCloseCancel = () => {
    cancel.reset();
    setToCancel(undefined);
  };

  const handleConfirmCancel = (consultation: IConsultation) => {
    cancel.mutate(consultation.id, {
      onSuccess: () => {
        setCancelledMessage(
          `A consulta de ${consultation.specialty} do dia ${formatConsultationDate(consultation)} foi cancelada.`
        );
        handleCloseCancel();
      }
    });
  };

  const renderContent = () => {
    if (isDone && year === null) {
      return (
        <HistoryEmptyBlock
          icon={<CalendarCheck className="h-5 w-5" />}
          iconClassName="bg-emerald-50 text-emerald-600"
          title="Selecione um ano"
          description="Escolha o ano acima para ver as consultas que você já realizou."
        />
      );
    }

    if (isLoading) {
      return <HistoryListLoading label="Carregando suas consultas…" />;
    }

    if (error) {
      return (
        <HistoryEmptyBlock
          icon={<RefreshCw className="h-5 w-5" />}
          iconClassName="bg-red-50 text-red-600"
          title="Não foi possível carregar suas consultas"
          description="Verifique sua conexão e tente de novo."
          actionLabel="Tentar de novo"
          onAction={() => refetch()}
        />
      );
    }

    if (total === 0) {
      return isDone ? (
        <HistoryEmptyBlock
          icon={<FileSearch className="h-5 w-5" />}
          title={`Nenhuma consulta em ${year}`}
          description="Não encontramos consultas realizadas neste ano. Escolha outro ano para continuar."
          actionLabel="Escolher outro ano"
          onAction={() => setYearMenuOpen(true)}
        />
      ) : (
        <HistoryEmptyBlock
          icon={<FileSearch className="h-5 w-5" />}
          title="Nenhuma consulta agendada"
          description="Quando você marcar uma consulta, ela aparece aqui."
        />
      );
    }

    return (
      <div className="flex flex-col gap-4">
        <p className="font-poppins text-sm font-semibold text-agenda-saude-purple-200">
          {describeConsultationCount(total, status, year)}
        </p>

        <div
          className={
            isChangingPage
              ? "flex flex-col gap-4 opacity-60 transition-opacity"
              : "flex flex-col gap-4 transition-opacity"
          }
          aria-busy={isChangingPage}
        >
          {consultations.map((consultation) => (
            <ConsultationCard
              key={consultation.id}
              consultation={consultation}
              patientName={user?.name}
              onCancel={setToCancel}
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
        basePath={CONSULTATION_HISTORY_PATH}
        options={CONSULTATION_TABS}
        current={status}
        aria-label="Filtro de consultas"
      />

      {isDone ? (
        <YearSelect
          years={years}
          value={year}
          onChange={handleYearChange}
          open={yearMenuOpen}
          onOpenChange={setYearMenuOpen}
          isLoading={isLoadingYears}
        />
      ) : (
        <>
          {cancelledMessage && (
            <HistoryNotice variant="success">
              <strong>Consulta desmarcada com sucesso.</strong>{" "}
              {cancelledMessage}
            </HistoryNotice>
          )}
          <HistoryNotice>
            <strong>Importante:</strong> ao desmarcar, o horário volta a ficar
            livre para outros pacientes. Essa ação não pode ser desfeita.
          </HistoryNotice>
        </>
      )}

      {renderContent()}

      <CancelConsultationDialog
        consultation={toCancel}
        isCancelling={cancel.isPending}
        error={cancel.error?.message}
        onConfirm={handleConfirmCancel}
        onClose={handleCloseCancel}
      />
    </section>
  );
}
