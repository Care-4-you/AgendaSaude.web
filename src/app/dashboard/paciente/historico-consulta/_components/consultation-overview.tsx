import { CalendarClock, CheckCircle2 } from "lucide-react";

import { CONSULTATION_HISTORY_PATH } from "../_utils/consultation-rules";

import {
  HistoryOverview,
  HistoryOverviewOption
} from "../../_components/history/history-overview";

const OPTIONS: HistoryOverviewOption[] = [
  {
    href: `${CONSULTATION_HISTORY_PATH}?status=agendada`,
    title: "Agendadas",
    description:
      "Suas próximas consultas, com data, horário, médico e local. Se precisar, você pode desmarcar por aqui.",
    cta: "Ver agendadas",
    icon: <CalendarClock className="h-5 w-5" />,
    iconClassName: "bg-agenda-saude-purple-100/10 text-agenda-saude-purple-100",
    ctaClassName: "text-agenda-saude-purple-100"
  },
  {
    href: `${CONSULTATION_HISTORY_PATH}?status=realizada`,
    title: "Realizadas",
    description:
      "Consultas que você já fez, organizadas por ano. Dá para agendar de novo na mesma clínica.",
    cta: "Ver realizadas",
    icon: <CheckCircle2 className="h-5 w-5" />,
    iconClassName: "bg-emerald-50 text-emerald-600",
    ctaClassName: "text-emerald-700"
  }
];

/** Tela de entrada: o paciente escolhe qual lista quer ver. */
export function ConsultationOverview() {
  return (
    <HistoryOverview
      heading="Quais consultas você quer ver?"
      description="Escolha uma opção para acompanhar suas consultas."
      options={OPTIONS}
    />
  );
}
