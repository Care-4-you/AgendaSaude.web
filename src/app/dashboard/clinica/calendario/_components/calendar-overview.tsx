import {
  ChoiceOverview,
  ChoiceOverviewOption
} from "@/components/layout/choice-overview";
import { CalendarDays, CalendarPlus } from "lucide-react";

import { CALENDAR_PATH } from "../_utils/calendar-actions";

const OPTIONS: ChoiceOverviewOption[] = [
  {
    href: `${CALENDAR_PATH}?acao=consultas-avulsas`,
    title: "Consultas avulsas",
    description:
      "Cadastre um paciente em um horário livre ou desmarque uma consulta já marcada.",
    cta: "Gerenciar consultas",
    icon: <CalendarPlus className="h-5 w-5" />,
    iconClassName: "bg-agenda-saude-purple-100/10 text-agenda-saude-purple-100",
    ctaClassName: "text-agenda-saude-purple-100"
  },
  {
    href: `${CALENDAR_PATH}?acao=calendario-medicos`,
    title: "Calendário dos médicos",
    description:
      "Veja os turnos de cada médico por dia e período e abra o agendamento a partir deles.",
    cta: "Ver calendários",
    icon: <CalendarDays className="h-5 w-5" />,
    iconClassName: "bg-emerald-50 text-emerald-600",
    ctaClassName: "text-emerald-700"
  }
];

/** Tela de entrada: a clínica escolhe o que quer fazer no calendário. */
export function CalendarOverview() {
  return (
    <ChoiceOverview
      heading="O que você deseja fazer?"
      description="Escolha uma opção para gerenciar a agenda da clínica."
      options={OPTIONS}
    />
  );
}
