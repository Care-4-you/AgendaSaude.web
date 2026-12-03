"use client";

import React, { useState } from "react";

import { AppointmentCard } from "@/components/calendar-feature/AppointmentCard";
import { ConsultCalendarCard } from "@/components/calendar-feature/ConsultCalendarCard";
import { FilterSpecialty } from "@/components/calendar-feature/FilterSpecialty";
import { ChoiceTabs } from "@/components/layout/choice-tabs";
import { Calendar } from "@/components/ui/calendar";
import { EmptyState } from "@/components/ui/empty-state";
import { FilterPills } from "@/components/ui/filter-pills";
import { formatDateBR, getToday } from "@/lib/date";
import { DAY_PERIODS } from "@/lib/day-periods";
import { IAppointment } from "@/shared/interfaces/IAppointment";
import { ptBR } from "date-fns/locale";
import { CheckCircle2, Plus } from "lucide-react";

import {
  CALENDAR_ACTIONS,
  CALENDAR_PATH,
  CalendarAction,
  isWeekday
} from "../_utils/calendar-actions";
import {
  INITIAL_SPECIALTIES,
  MOCK_APPOINTMENTS,
  MOCK_SHIFTS
} from "../_utils/mock-calendar";

import { AppointmentDialog, AppointmentDialogMode } from "./appointment-dialog";

/** Os turnos usam o rótulo por ser assim que `IShiftAvailability.turno` guarda. */
const SHIFT_OPTIONS = DAY_PERIODS.map((period) => ({
  value: period.label,
  label: period.label
}));

const APPOINTMENT_STATUS_OPTIONS = [
  { value: "Marcadas", label: "Marcadas" },
  { value: "Livres", label: "Livres" }
];

const toggle = (list: string[], value: string) =>
  list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];

interface CalendarWorkspaceProps {
  action: CalendarAction;
}

/**
 * Ação escolhida na primeira tela. Não é montada de novo ao trocar de aba,
 * então a especialidade, a data e as consultas continuam iguais.
 */
export function CalendarWorkspace({ action }: CalendarWorkspaceProps) {
  const [appointments, setAppointments] =
    useState<IAppointment[]>(MOCK_APPOINTMENTS);
  const [specialties, setSpecialties] = useState(INITIAL_SPECIALTIES);
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [date, setDate] = useState<Date | undefined>(getToday);
  const [selectedShifts, setSelectedShifts] = useState<string[]>(["Manhã"]);
  const [statusFilters, setStatusFilters] = useState<string[]>([
    "Marcadas",
    "Livres"
  ]);

  const handleShiftCardClick = (id: string) => {
    // Expected to open scheduling flow for this shift
    alert(`Abrindo fluxo de agendamento para o turno. Ref ID: ${id}`);
  };

  const dateString = date ? formatDateBR(date) : "";
  const isWorkingDay = !!date && isWeekday(date);

  const filteredAppointments = isWorkingDay
    ? appointments
        .filter((app) => app.especialidade === selectedSpecialty)
        .filter((app) =>
          statusFilters.includes(app.isLivre ? "Livres" : "Marcadas")
        )
        .map((app) => ({ ...app, data: dateString }))
    : [];

  const filteredShifts = isWorkingDay
    ? MOCK_SHIFTS.filter(
        (shift) =>
          selectedShifts.length === 0 || selectedShifts.includes(shift.turno)
      ).map((shift) => ({ ...shift, data: dateString }))
    : [];

  const [dialog, setDialog] = useState<{
    appointment: IAppointment;
    mode: AppointmentDialogMode;
  }>();
  const [notice, setNotice] = useState<string | null>(null);

  const openDialog = (id: string, mode: AppointmentDialogMode) => {
    const appointment = filteredAppointments.find((app) => app.id === id);

    if (appointment) {
      setNotice(null);
      setDialog({ appointment, mode });
    }
  };

  const updateAppointment = (id: string, changes: Partial<IAppointment>) =>
    setAppointments((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...changes } : app))
    );

  const handleBook = (appointment: IAppointment, patientName: string) => {
    updateAppointment(appointment.id, {
      isLivre: false,
      pacienteNome: patientName
    });
    setNotice(
      `Consulta marcada para ${patientName} com ${appointment.medico}, às ${appointment.hora}.`
    );
    setDialog(undefined);
  };

  const handleCancel = (appointment: IAppointment) => {
    updateAppointment(appointment.id, {
      isLivre: true,
      pacienteNome: undefined
    });
    setNotice(
      `Consulta de ${appointment.pacienteNome} com ${appointment.medico}, às ${appointment.hora}, desmarcada. O horário está livre.`
    );
    setDialog(undefined);
  };

  const emptyMessage = !date
    ? "Escolha um dia no calendário."
    : !isWorkingDay
      ? "Não há atendimento aos fins de semana. Escolha um dia útil."
      : action === "consultas-avulsas"
        ? "Nenhuma consulta encontrada para os filtros selecionados."
        : "Nenhum turno encontrado para os períodos selecionados.";

  return (
    <div className="flex flex-col gap-6">
      <ChoiceTabs
        basePath={CALENDAR_PATH}
        param="acao"
        options={CALENDAR_ACTIONS}
        current={action}
        aria-label="Ações do calendário"
      />

      <FilterSpecialty
        options={specialties}
        selectedOption={selectedSpecialty}
        onChange={setSelectedSpecialty}
        onAddOption={(newOption) =>
          setSpecialties((prev) =>
            prev.includes(newOption) ? prev : [...prev, newOption]
          )
        }
      />

      {!selectedSpecialty ? (
        <EmptyState
          bordered
          message={
            action === "consultas-avulsas"
              ? "Escolha uma especialidade acima para ver as consultas do dia."
              : "Escolha uma especialidade acima para ver o calendário dos médicos."
          }
        />
      ) : (
        <div className="flex flex-col items-start gap-6 lg:flex-row">
          <aside className="flex w-full flex-shrink-0 flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:w-auto">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              locale={ptBR}
              className="rounded-md"
            />
            <button
              type="button"
              onClick={() =>
                alert(
                  "Funcionalidade em Desenvolvimento: Abrir modal para alocar médico no calendário"
                )
              }
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-agenda-saude-purple-100 px-4 py-2 font-poppins text-sm font-semibold text-agenda-saude-purple-100 transition-colors hover:bg-agenda-saude-purple-100 hover:text-white"
            >
              <Plus size={16} strokeWidth={2.5} />
              Alocar médico
            </button>
          </aside>

          <section className="flex min-h-[400px] w-full flex-1 flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-poppins text-lg font-semibold text-agenda-saude-purple-200">
                {action === "consultas-avulsas"
                  ? "Consultas do dia"
                  : "Turnos do dia"}
                {dateString && (
                  <span className="ml-2 font-normal text-slate-500">
                    {dateString}
                  </span>
                )}
              </h3>

              <div className="flex items-center gap-3">
                <span className="font-poppins text-sm font-semibold text-agenda-saude-purple-200">
                  {action === "consultas-avulsas" ? "Mostrar:" : "Período:"}
                </span>
                {action === "consultas-avulsas" ? (
                  <FilterPills
                    multiple
                    aria-label="Situação das consultas"
                    options={APPOINTMENT_STATUS_OPTIONS}
                    value={statusFilters}
                    onChange={(value) =>
                      setStatusFilters((prev) => toggle(prev, value))
                    }
                  />
                ) : (
                  <FilterPills
                    multiple
                    aria-label="Período do dia"
                    options={SHIFT_OPTIONS}
                    value={selectedShifts}
                    onChange={(value) =>
                      setSelectedShifts((prev) => toggle(prev, value))
                    }
                  />
                )}
              </div>
            </div>

            {action === "consultas-avulsas" && notice && (
              <p
                role="status"
                className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 font-poppins text-xs text-emerald-800"
              >
                <CheckCircle2
                  className="mt-px h-4 w-4 flex-shrink-0"
                  aria-hidden="true"
                />
                {notice}
              </p>
            )}

            {action === "consultas-avulsas" ? (
              filteredAppointments.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
                  {filteredAppointments.map((app) => (
                    <AppointmentCard
                      key={app.id}
                      appointment={app}
                      onConfirm={(id) => openDialog(id, "book")}
                      onCancel={(id) => openDialog(id, "cancel")}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState message={emptyMessage} />
              )
            ) : filteredShifts.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredShifts.map((shift) => (
                  <ConsultCalendarCard
                    key={shift.id}
                    shift={shift}
                    onClick={handleShiftCardClick}
                  />
                ))}
              </div>
            ) : (
              <EmptyState message={emptyMessage} />
            )}
          </section>
        </div>
      )}

      <AppointmentDialog
        appointment={dialog?.appointment}
        mode={dialog?.mode ?? "book"}
        onBook={handleBook}
        onCancel={handleCancel}
        onClose={() => setDialog(undefined)}
      />
    </div>
  );
}
