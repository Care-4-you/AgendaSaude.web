/** Situação da consulta no histórico do paciente. */
export type ConsultationStatus = "agendada" | "realizada" | "cancelada";

export interface IConsultation {
  id: string;
  status: ConsultationStatus;
  doctorName: string;
  specialty: string;
  /** Mesmo id da clínica no mapa: usado para agendar de novo. */
  clinicId: number;
  clinicName: string;
  /** "Av. Paulista, 100" */
  clinicAddress: string;
  /** yyyy-MM-dd */
  date: string;
  /** HH:mm */
  time: string;
}

export interface IConsultationPage {
  items: IConsultation[];
  total: number;
  page: number;
  pageSize: number;
}
