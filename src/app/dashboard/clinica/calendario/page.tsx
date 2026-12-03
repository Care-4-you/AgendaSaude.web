import { PageTitle } from "@/components/layout/page-title";

import { CALENDAR_PATH, isCalendarAction } from "./_utils/calendar-actions";

import { CalendarOverview } from "./_components/calendar-overview";
import { CalendarWorkspace } from "./_components/calendar-workspace";

interface PageProps {
  searchParams: { acao?: string | string[] };
}

/**
 * Calendário da clínica. Sem `acao` na URL mostra a escolha inicial; com ela,
 * a ação escolhida, com abas para trocar de ação.
 */
export default function CalendarioPage({ searchParams }: PageProps) {
  const action = searchParams.acao;
  const hasAction = isCalendarAction(action);

  return (
    <div className="flex w-full flex-1 flex-col gap-6 p-8">
      <PageTitle backHref={hasAction ? CALENDAR_PATH : "/dashboard/clinica"}>
        Calendário de Consulta
      </PageTitle>

      {hasAction ? <CalendarWorkspace action={action} /> : <CalendarOverview />}
    </div>
  );
}
