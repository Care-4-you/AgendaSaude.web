export const CALENDAR_PATH = "/dashboard/clinica/calendario";

/** Ações da funcionalidade, guardadas na URL em `?acao=`. */
export type CalendarAction = "consultas-avulsas" | "calendario-medicos";

export const CALENDAR_ACTIONS: { value: CalendarAction; label: string }[] = [
  { value: "consultas-avulsas", label: "Consultas avulsas" },
  { value: "calendario-medicos", label: "Calendário dos médicos" }
];

export function isCalendarAction(value: unknown): value is CalendarAction {
  return CALENDAR_ACTIONS.some((action) => action.value === value);
}

/** Atendimento só de segunda a sexta. */
export function isWeekday(date: Date) {
  const day = date.getDay();

  return day >= 1 && day <= 5;
}
