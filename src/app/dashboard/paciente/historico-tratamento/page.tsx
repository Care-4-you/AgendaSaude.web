import { PageTitle } from "@/components/layout/page-title";

import {
  isTreatmentStatus,
  TREATMENT_HISTORY_PATH
} from "./_utils/treatment-rules";

import { TreatmentHistory } from "./_components/treatment-history";
import { TreatmentOverview } from "./_components/treatment-overview";

interface PageProps {
  searchParams: { status?: string | string[] };
}

/**
 * Histórico de tratamento do paciente.
 * Sem `status` na URL mostra a escolha entre as listas; com ele, a lista.
 */
export default function Page({ searchParams }: PageProps) {
  const status = searchParams.status;
  const hasList = isTreatmentStatus(status);

  return (
    <div className="flex w-full flex-1 flex-col gap-6 p-8">
      <PageTitle
        backHref={hasList ? TREATMENT_HISTORY_PATH : "/dashboard/paciente"}
      >
        Histórico de tratamento
      </PageTitle>

      {hasList ? (
        <TreatmentHistory key={status} status={status} />
      ) : (
        <TreatmentOverview />
      )}
    </div>
  );
}
