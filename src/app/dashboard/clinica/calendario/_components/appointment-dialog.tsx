"use client";

import { FormEvent, useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle
} from "@/components/ui/dialog";
import cn from "@/lib/cn";
import { IAppointment } from "@/shared/interfaces/IAppointment";
import { CalendarPlus, CalendarX2 } from "lucide-react";

export type AppointmentDialogMode = "book" | "cancel";

interface AppointmentDialogProps {
  /** undefined fecha o pop-up. */
  appointment?: IAppointment;
  mode: AppointmentDialogMode;
  onBook: (appointment: IAppointment, patientName: string) => void;
  onCancel: (appointment: IAppointment) => void;
  onClose: () => void;
}

/**
 * Marcar um paciente em um horário livre ou desmarcar uma consulta marcada.
 * Substitui o prompt e o confirm do navegador.
 */
export function AppointmentDialog({
  appointment,
  mode,
  onBook,
  onCancel,
  onClose
}: AppointmentDialogProps) {
  const [patientName, setPatientName] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Começa limpo a cada horário aberto
  useEffect(() => {
    setPatientName("");
    setError(null);
  }, [appointment?.id]);

  const isBooking = mode === "book";

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!appointment) return;

    if (!isBooking) {
      onCancel(appointment);
      return;
    }

    const name = patientName.trim();

    if (!name) {
      setError("Informe o nome do paciente.");
      return;
    }

    onBook(appointment, name);
  };

  return (
    <Dialog open={!!appointment} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md rounded-2xl p-8">
        {appointment && (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-5 text-center"
          >
            <span
              className={cn(
                "mx-auto flex h-14 w-14 items-center justify-center rounded-full",
                isBooking
                  ? "bg-agenda-saude-purple-100/10 text-agenda-saude-purple-100"
                  : "bg-orange-50 text-agenda-saude-orange"
              )}
              aria-hidden="true"
            >
              {isBooking ? (
                <CalendarPlus className="h-6 w-6" />
              ) : (
                <CalendarX2 className="h-6 w-6" />
              )}
            </span>

            <div className="flex flex-col gap-2">
              <DialogTitle className="font-museo text-2xl font-bold text-agenda-saude-purple-200">
                {isBooking ? "Marcar consulta" : "Desmarcar consulta?"}
              </DialogTitle>
              <DialogDescription className="font-poppins text-sm text-slate-500">
                {appointment.especialidade} com {appointment.medico} em{" "}
                {appointment.data}, às {appointment.hora}.
                {isBooking
                  ? " Informe quem vai ser atendido."
                  : ` Paciente: ${appointment.pacienteNome}. O horário volta a ficar livre.`}
              </DialogDescription>
            </div>

            {isBooking && (
              <div className="flex flex-col gap-1.5 text-left">
                <label
                  htmlFor="appointment-patient-name"
                  className="font-poppins text-sm font-semibold text-agenda-saude-purple-200"
                >
                  Nome do paciente
                </label>
                <input
                  id="appointment-patient-name"
                  type="text"
                  autoFocus
                  autoComplete="off"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    setError(null);
                  }}
                  aria-invalid={!!error}
                  aria-describedby={
                    error ? "appointment-patient-name-error" : undefined
                  }
                  placeholder="Ex.: Ana Souza"
                  className={cn(
                    "rounded-lg border bg-white px-4 py-2.5 font-poppins text-sm text-slate-700 outline-none",
                    error
                      ? "border-red-400 focus:border-red-500"
                      : "border-slate-300 focus:border-agenda-saude-purple-100"
                  )}
                />
                {error && (
                  <p
                    id="appointment-patient-name-error"
                    role="alert"
                    className="font-poppins text-xs text-red-600"
                  >
                    {error}
                  </p>
                )}
              </div>
            )}

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-agenda-saude-purple-200 px-6 py-2.5 font-poppins text-sm font-semibold text-agenda-saude-purple-200 transition-colors hover:bg-slate-50"
              >
                {isBooking ? "Cancelar" : "Manter consulta"}
              </button>
              <button
                type="submit"
                className={cn(
                  "rounded-lg px-6 py-2.5 font-poppins text-sm font-semibold text-white transition-colors",
                  isBooking
                    ? "bg-agenda-saude-purple-100 hover:bg-agenda-saude-purple-200"
                    : "bg-agenda-saude-orange hover:bg-agenda-saude-orange/90"
                )}
              >
                {isBooking ? "Marcar consulta" : "Sim, desmarcar"}
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
