import { PageTitle } from "@/components/layout/page-title";

import {
  CONSULTATION_HISTORY_PATH,
  isConsultationTab
} from "./_utils/consultation-rules";

import { ConsultationHistory } from "./_components/consultation-history";
import { ConsultationOverview } from "./_components/consultation-overview";

interface PageProps {
  searchParams: { status?: string | string[] };
}

/**
 * Histórico de consultas do paciente.
 * Sem `status` na URL mostra a escolha entre as listas; com ele, a lista.
 */
export default function Page({ searchParams }: PageProps) {
  const status = searchParams.status;
  const hasList = isConsultationTab(status);

  return (
    <div className="flex w-full flex-1 flex-col gap-6 p-8">
      <PageTitle
        backHref={hasList ? CONSULTATION_HISTORY_PATH : "/dashboard/paciente"}
      >
        Histórico de consulta
      </PageTitle>

      {hasList ? (
        <ConsultationHistory key={status} status={status} />
      ) : (
        <ConsultationOverview />
      )}
    </div>
  );
}
