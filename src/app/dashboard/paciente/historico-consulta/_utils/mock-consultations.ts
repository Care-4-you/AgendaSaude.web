import { getToday, toISODate } from "@/lib/date";
import {
  ConsultationStatus,
  IConsultation,
  IConsultationPage
} from "@/shared/interfaces/IConsultation";
import { addDays } from "date-fns";

/**
 * Banco em memória que simula a API de consultas do paciente.
 * Trocar só o corpo das funções exportadas quando os endpoints existirem.
 * As clínicas usam os mesmos ids de src/Api/db.json, para o "Agendar
 * novamente" abrir o agendamento com a clínica certa.
 */

/** Primeiro ano com dados do paciente: limita a lista de anos do filtro. */
const FIRST_YEAR = 2023;
const LATENCY_MS = 700;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const CLINICS = {
  bemViver: {
    clinicId: 10,
    clinicName: "Clínica de Saúde Bem Viver",
    clinicAddress: "Av. Paulista, 100"
  },
  saoLucas: {
    clinicId: 7,
    clinicName: "Hospital São Lucas",
    clinicAddress: "R. da Saúde, 1500"
  },
  santaMaria: {
    clinicId: 3,
    clinicName: "Hospital Santa Maria",
    clinicAddress: "R. Santa Clara, 789"
  },
  bemCarioca: {
    clinicId: 29,
    clinicName: "Clínica de Saúde Bem Carioca",
    clinicAddress: "Av. Copacabana, 500"
  },
  saoFrancisco: {
    clinicId: 18,
    clinicName: "Hospital São Francisco",
    clinicAddress: "Av. Sumaré, 1600"
  },
  saoPaulo: {
    clinicId: 2,
    clinicName: "Clínica Médica São Paulo",
    clinicAddress: "Av. Paulista, 123"
  },
  vidaSaudavel: {
    clinicId: 8,
    clinicName: "Clínica de Bem-Estar Vida Saudável",
    clinicAddress: "Av. Copacabana, 300"
  }
};

type ClinicKey = keyof typeof CLINICS;

let sequence = 0;

function consultation(
  status: ConsultationStatus,
  clinic: ClinicKey,
  doctorName: string,
  specialty: string,
  date: string,
  time: string
): IConsultation {
  return {
    id: `consulta-${++sequence}`,
    status,
    doctorName,
    specialty,
    ...CLINICS[clinic],
    date,
    time
  };
}

/** Agendadas acompanham o dia de hoje para sempre estarem no futuro. */
function inDays(days: number) {
  return toISODate(addDays(getToday(), days));
}

function buildScheduled(): IConsultation[] {
  return [
    consultation(
      "agendada",
      "bemViver",
      "Dra. Márcia Pereira",
      "Clínica Geral",
      inDays(5),
      "09:00"
    ),
    consultation(
      "agendada",
      "saoLucas",
      "Dr. Rafael Souza",
      "Cardiologia",
      inDays(12),
      "14:00"
    ),
    consultation(
      "agendada",
      "santaMaria",
      "Dra. Ana Lúcia Martins",
      "Ortopedia",
      inDays(25),
      "10:30"
    ),
    consultation(
      "agendada",
      "bemCarioca",
      "Dr. Paulo Mendes",
      "Dermatologia",
      inDays(48),
      "16:00"
    ),
    consultation(
      "agendada",
      "saoFrancisco",
      "Dra. Carla Nunes",
      "Oftalmologia",
      inDays(70),
      "11:15"
    )
  ];
}

function buildDone(): IConsultation[] {
  const done = (
    clinic: ClinicKey,
    doctorName: string,
    specialty: string,
    date: string,
    time: string
  ) => consultation("realizada", clinic, doctorName, specialty, date, time);

  return [
    done(
      "bemViver",
      "Dra. Márcia Pereira",
      "Clínica Geral",
      "2026-11-09",
      "09:00"
    ),
    done("saoLucas", "Dr. Rafael Souza", "Cardiologia", "2026-10-21", "14:30"),
    done(
      "bemCarioca",
      "Dr. Paulo Mendes",
      "Dermatologia",
      "2026-09-14",
      "09:00"
    ),
    done(
      "santaMaria",
      "Dra. Ana Lúcia Martins",
      "Ortopedia",
      "2026-08-03",
      "10:00"
    ),
    done(
      "bemCarioca",
      "Dr. Paulo Mendes",
      "Dermatologia",
      "2026-07-02",
      "15:30"
    ),
    done(
      "vidaSaudavel",
      "Dra. Juliana Rocha",
      "Nutrição",
      "2026-06-10",
      "08:00"
    ),
    done(
      "bemViver",
      "Dra. Márcia Pereira",
      "Clínica Geral",
      "2026-05-04",
      "11:00"
    ),
    done(
      "saoFrancisco",
      "Dra. Carla Nunes",
      "Oftalmologia",
      "2026-03-19",
      "11:00"
    ),
    done("santaMaria", "Dr. Felipe Torres", "Ortopedia", "2026-02-02", "13:45"),
    done("saoLucas", "Dr. Rafael Souza", "Cardiologia", "2026-01-12", "08:30"),
    done(
      "bemViver",
      "Dra. Márcia Pereira",
      "Clínica Geral",
      "2026-01-12",
      "10:00"
    ),
    done(
      "vidaSaudavel",
      "Dr. Ricardo Gomes",
      "Fisioterapia",
      "2026-01-05",
      "17:00"
    ),
    done(
      "saoPaulo",
      "Dra. Beatriz Campos",
      "Clínica Geral",
      "2025-11-03",
      "09:30"
    ),
    done(
      "saoPaulo",
      "Dra. Beatriz Campos",
      "Clínica Geral",
      "2025-08-04",
      "09:30"
    ),
    done("saoLucas", "Dr. Rafael Souza", "Cardiologia", "2025-06-09", "14:00"),
    done(
      "santaMaria",
      "Dra. Patrícia Lopes",
      "Neurologia",
      "2025-03-17",
      "10:15"
    ),
    done(
      "bemCarioca",
      "Dr. Paulo Mendes",
      "Dermatologia",
      "2025-01-13",
      "16:00"
    ),
    done("santaMaria", "Dr. Felipe Torres", "Ortopedia", "2024-09-02", "11:30"),
    done(
      "bemCarioca",
      "Dr. Paulo Mendes",
      "Dermatologia",
      "2024-04-08",
      "15:00"
    ),
    done(
      "bemViver",
      "Dra. Márcia Pereira",
      "Clínica Geral",
      "2024-02-19",
      "09:00"
    )
  ];
}

let consultations: IConsultation[] | null = null;

function getDatabase() {
  consultations ??= [...buildScheduled(), ...buildDone()];

  return consultations;
}

const byDateTime = (a: IConsultation, b: IConsultation) =>
  `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`);

export interface ListConsultationsParams {
  status: Exclude<ConsultationStatus, "cancelada">;
  /** Obrigatório para realizadas. */
  year?: number;
  page: number;
  pageSize: number;
}

export async function listConsultations({
  status,
  year,
  page,
  pageSize
}: ListConsultationsParams): Promise<IConsultationPage> {
  await wait(LATENCY_MS);

  const matches = getDatabase()
    .filter((item) => item.status === status)
    .filter(
      (item) => year === undefined || Number(item.date.slice(0, 4)) === year
    )
    // Agendadas: a mais próxima primeiro. Realizadas: a mais recente primeiro.
    .sort((a, b) =>
      status === "agendada" ? byDateTime(a, b) : byDateTime(b, a)
    );

  const start = (page - 1) * pageSize;

  return {
    items: structuredClone(matches.slice(start, start + pageSize)),
    total: matches.length,
    page,
    pageSize
  };
}

/** Anos que o paciente pode consultar, do mais recente ao mais antigo. */
export async function listConsultationYears(): Promise<number[]> {
  await wait(LATENCY_MS / 2);

  const currentYear = getToday().getFullYear();

  return Array.from(
    { length: currentYear - FIRST_YEAR + 1 },
    (_, index) => currentYear - index
  );
}

export async function cancelConsultation(consultationId: string) {
  await wait(LATENCY_MS);

  const target = getDatabase().find((item) => item.id === consultationId);

  if (!target) throw new Error("Consulta não encontrada.");

  if (target.status !== "agendada") {
    throw new Error("Só é possível desmarcar consultas agendadas.");
  }

  target.status = "cancelada";

  return structuredClone(target);
}
