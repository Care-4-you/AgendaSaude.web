import { Activity, CheckCircle2 } from "lucide-react";

import { TREATMENT_HISTORY_PATH } from "../_utils/treatment-rules";

import {
  HistoryOverview,
  HistoryOverviewOption
} from "../../_components/history/history-overview";

const OPTIONS: HistoryOverviewOption[] = [
  {
    href: `${TREATMENT_HISTORY_PATH}?status=em-andamento`,
    title: "Em andamento",
    description:
      "Tratamentos que você está fazendo agora, conforme a prescrição do médico. Aqui você também anexa seus exames.",
    cta: "Ver em andamento",
    icon: <Activity className="h-5 w-5" />,
    iconClassName: "bg-agenda-saude-purple-100/10 text-agenda-saude-purple-100",
    ctaClassName: "text-agenda-saude-purple-100"
  },
  {
    href: `${TREATMENT_HISTORY_PATH}?status=finalizado`,
    title: "Finalizados",
    description:
      "Tratamentos já concluídos, organizados por ano, com a prescrição e os exames anexados.",
    cta: "Ver finalizados",
    icon: <CheckCircle2 className="h-5 w-5" />,
    iconClassName: "bg-emerald-50 text-emerald-600",
    ctaClassName: "text-emerald-700"
  }
];

/** Tela de entrada: o paciente escolhe qual lista quer ver. */
export function TreatmentOverview() {
  return (
    <HistoryOverview
      heading="Quais tratamentos você quer ver?"
      description="Acompanhe seus tratamentos, as orientações do profissional e os exames anexados."
      options={OPTIONS}
    />
  );
}
