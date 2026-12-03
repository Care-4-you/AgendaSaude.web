/** Situação do tratamento conforme a prescrição do médico. */
export type TreatmentStatus = "em-andamento" | "finalizado";

export interface ITreatmentAttachment {
  id: string;
  fileName: string;
  /** Tamanho em bytes. */
  size: number;
  mimeType: string;
  /** Endereço para visualizar e baixar o arquivo. */
  url: string;
  /** ISO 8601 */
  uploadedAt: string;
  /** Quem enviou: só os anexos do próprio paciente podem ser trocados. */
  uploadedBy: "paciente" | "medico";
  uploaderName: string;
}

export interface ITreatment {
  id: string;
  status: TreatmentStatus;
  /** Nome da doença (possível diagnóstico). */
  diseaseName: string;
  specialty: string;
  doctorName: string;
  clinicName: string;
  /** yyyy-MM-dd */
  startDate: string;
  /** yyyy-MM-dd */
  endDate: string;
  prescription: string;
  attachments: ITreatmentAttachment[];
}

export interface ITreatmentPage {
  items: ITreatment[];
  total: number;
  page: number;
  pageSize: number;
}
