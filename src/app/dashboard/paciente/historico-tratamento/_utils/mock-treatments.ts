import { getToday, toISODate } from "@/lib/date";
import {
  ITreatment,
  ITreatmentAttachment,
  ITreatmentPage,
  TreatmentStatus
} from "@/shared/interfaces/ITreatment";
import { addDays, subDays } from "date-fns";

/**
 * Banco em memória que simula a API de tratamentos do paciente.
 * Trocar só o corpo das funções exportadas quando os endpoints existirem:
 * as telas e os hooks não dependem deste arquivo diretamente.
 */

const SAMPLE_EXAM_URL = "/static/exames/exame-exemplo.pdf";
const SAMPLE_EXAM_SIZE = 248 * 1024;
/** Primeiro ano com dados do paciente: limita a lista de anos do filtro. */
const FIRST_YEAR = 2023;
const LATENCY_MS = 700;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let sequence = 0;
const nextId = (prefix: string) => `${prefix}-${Date.now()}-${++sequence}`;

function doctorExam(
  fileName: string,
  doctorName: string,
  uploadedAt: string
): ITreatmentAttachment {
  return {
    id: nextId("anexo"),
    fileName,
    size: SAMPLE_EXAM_SIZE,
    mimeType: "application/pdf",
    url: SAMPLE_EXAM_URL,
    uploadedAt: `${uploadedAt}T10:00:00.000Z`,
    uploadedBy: "medico",
    uploaderName: doctorName
  };
}

function patientExam(
  fileName: string,
  uploadedAt: string
): ITreatmentAttachment {
  return {
    ...doctorExam(fileName, "você", uploadedAt),
    uploadedBy: "paciente"
  };
}

function finished(
  data: Omit<ITreatment, "id" | "status" | "attachments">,
  examFile?: string
): ITreatment {
  return {
    ...data,
    id: nextId("tratamento"),
    status: "finalizado",
    attachments: examFile
      ? [doctorExam(examFile, data.doctorName, data.startDate)]
      : []
  };
}

/** Datas dos tratamentos em andamento acompanham o dia de hoje. */
function ongoingDates(daysAgo: number, daysAhead: number) {
  const today = getToday();

  return {
    startDate: toISODate(subDays(today, daysAgo)),
    endDate: toISODate(addDays(today, daysAhead))
  };
}

function buildOngoing(): ITreatment[] {
  const hypertension = ongoingDates(15, 76);
  const tendinitis = ongoingDates(13, 35);
  const rhinitis = ongoingDates(40, 50);
  const diabetes = ongoingDates(120, 245);

  return [
    {
      id: nextId("tratamento"),
      status: "em-andamento",
      diseaseName: "Hipertensão arterial",
      specialty: "Cardiologia",
      doctorName: "Dr. Rafael Souza",
      clinicName: "Clínica Coração Saudável",
      ...hypertension,
      prescription:
        "Uso diário de Losartana 50 mg pela manhã, redução do consumo de sal e caminhadas de 30 minutos, 5 vezes por semana. Medir a pressão arterial 2 vezes ao dia e anotar os valores para o retorno. Reavaliar a dose no retorno, após 30 dias de uso contínuo.",
      attachments: [
        doctorExam(
          "mapa-pressao-arterial.pdf",
          "Dr. Rafael Souza",
          hypertension.startDate
        )
      ]
    },
    {
      id: nextId("tratamento"),
      status: "em-andamento",
      diseaseName: "Tendinite no ombro direito",
      specialty: "Ortopedia",
      doctorName: "Dra. Ana Lúcia Martins",
      clinicName: "Clínica Movimento",
      ...tendinitis,
      prescription:
        "Fisioterapia 2 vezes por semana (10 sessões), compressa de gelo por 15 minutos após esforço e anti-inflamatório por 7 dias. Evitar levantar peso acima da cabeça durante o tratamento e retornar se a dor aumentar.",
      attachments: [
        doctorExam(
          "ultrassom-ombro.pdf",
          "Dra. Ana Lúcia Martins",
          tendinitis.startDate
        )
      ]
    },
    {
      id: nextId("tratamento"),
      status: "em-andamento",
      diseaseName: "Rinite alérgica",
      specialty: "Otorrinolaringologia",
      doctorName: "Dr. Marcos Lima",
      clinicName: "Centro Médico Bem Viver",
      ...rhinitis,
      prescription:
        "Spray nasal de corticoide 1 vez ao dia e lavagem nasal com soro fisiológico pela manhã e à noite. Manter o quarto arejado e evitar contato com poeira e mofo.",
      attachments: []
    },
    {
      id: nextId("tratamento"),
      status: "em-andamento",
      diseaseName: "Diabetes tipo 2",
      specialty: "Endocrinologia",
      doctorName: "Dra. Juliana Rocha",
      clinicName: "Instituto Saúde Prime",
      ...diabetes,
      prescription:
        "Metformina 850 mg após o almoço e o jantar, dieta com baixo índice glicêmico e atividade física 3 vezes por semana. Medir a glicemia em jejum 3 vezes por semana e repetir a hemoglobina glicada a cada 3 meses.",
      attachments: [
        patientExam(
          "hemoglobina-glicada.pdf",
          toISODate(subDays(getToday(), 20))
        )
      ]
    }
  ];
}

function buildFinished(): ITreatment[] {
  return [
    finished(
      {
        diseaseName: "Dermatite de contato",
        specialty: "Dermatologia",
        doctorName: "Dr. Paulo Mendes",
        clinicName: "Clínica Pele & Cia",
        startDate: "2026-07-02",
        endDate: "2026-07-30",
        prescription:
          "Pomada de corticoide 2 vezes ao dia por 14 dias e hidratante sem perfume após o banho. Evitar contato com produtos de limpeza sem luvas e observar se surgem novas manchas."
      },
      "teste-de-contato.pdf"
    ),
    finished(
      {
        diseaseName: "Conjuntivite alérgica",
        specialty: "Oftalmologia",
        doctorName: "Dra. Carla Nunes",
        clinicName: "Clínica Visão Clara",
        startDate: "2026-03-19",
        endDate: "2026-04-02",
        prescription:
          "Colírio antialérgico 2 vezes ao dia por 14 dias e compressas frias quando houver coceira. Evitar coçar os olhos e não usar lentes de contato durante o tratamento."
      },
      "exame-oftalmologico.pdf"
    ),
    finished(
      {
        diseaseName: "Deficiência de vitamina D",
        specialty: "Clínica Geral",
        doctorName: "Dra. Márcia Pereira",
        clinicName: "Centro Médico Bem Viver",
        startDate: "2026-01-12",
        endDate: "2026-04-06",
        prescription:
          "Suplementação de vitamina D uma vez por semana durante 12 semanas e exposição ao sol por 15 minutos ao dia. Repetir o exame de sangue ao final do tratamento para conferir os níveis."
      },
      "exame-de-sangue.pdf"
    ),
    finished({
      diseaseName: "Sinusite aguda",
      specialty: "Otorrinolaringologia",
      doctorName: "Dr. Marcos Lima",
      clinicName: "Centro Médico Bem Viver",
      startDate: "2026-09-08",
      endDate: "2026-09-22",
      prescription:
        "Antibiótico por 10 dias, lavagem nasal com soro 3 vezes ao dia e bastante líquido. Retornar se a febre persistir após 3 dias."
    }),
    finished(
      {
        diseaseName: "Gastrite",
        specialty: "Gastroenterologia",
        doctorName: "Dr. Henrique Alves",
        clinicName: "Instituto Saúde Prime",
        startDate: "2026-05-04",
        endDate: "2026-06-29",
        prescription:
          "Omeprazol 20 mg em jejum por 8 semanas, refeições menores a cada 3 horas e evitar café, álcool e frituras durante o tratamento."
      },
      "endoscopia.pdf"
    ),
    finished({
      diseaseName: "Lombalgia",
      specialty: "Ortopedia",
      doctorName: "Dra. Ana Lúcia Martins",
      clinicName: "Clínica Movimento",
      startDate: "2026-08-03",
      endDate: "2026-09-14",
      prescription:
        "Fisioterapia 3 vezes por semana, alongamentos diários e analgésico apenas em caso de dor. Ajustar a altura da cadeira e do monitor no trabalho."
    }),
    finished(
      {
        diseaseName: "Infecção urinária",
        specialty: "Clínica Geral",
        doctorName: "Dra. Márcia Pereira",
        clinicName: "Centro Médico Bem Viver",
        startDate: "2026-10-05",
        endDate: "2026-10-12",
        prescription:
          "Antibiótico por 7 dias e ingestão de pelo menos 2 litros de água por dia. Repetir o exame de urina 10 dias após o fim do tratamento."
      },
      "exame-de-urina.pdf"
    ),
    finished({
      diseaseName: "Faringite",
      specialty: "Clínica Geral",
      doctorName: "Dr. Paulo Mendes",
      clinicName: "Clínica Pele & Cia",
      startDate: "2026-06-10",
      endDate: "2026-06-17",
      prescription:
        "Anti-inflamatório por 5 dias, gargarejo com água morna e sal 3 vezes ao dia e repouso da voz."
    }),
    finished(
      {
        diseaseName: "Entorse de tornozelo",
        specialty: "Ortopedia",
        doctorName: "Dr. Felipe Torres",
        clinicName: "Clínica Movimento",
        startDate: "2026-02-02",
        endDate: "2026-03-02",
        prescription:
          "Repouso com o pé elevado nos primeiros 3 dias, gelo 4 vezes ao dia e tornozeleira por 4 semanas. Fisioterapia para fortalecimento após a retirada da tornozeleira."
      },
      "raio-x-tornozelo.pdf"
    ),
    finished(
      {
        diseaseName: "Anemia ferropriva",
        specialty: "Hematologia",
        doctorName: "Dra. Beatriz Campos",
        clinicName: "Instituto Saúde Prime",
        startDate: "2025-08-04",
        endDate: "2025-11-03",
        prescription:
          "Sulfato ferroso 1 vez ao dia longe das refeições por 3 meses e dieta rica em ferro. Repetir o hemograma ao final do tratamento."
      },
      "hemograma.pdf"
    ),
    finished({
      diseaseName: "Bronquite",
      specialty: "Pneumologia",
      doctorName: "Dr. Ricardo Gomes",
      clinicName: "Clínica Respirar",
      startDate: "2025-06-09",
      endDate: "2025-06-30",
      prescription:
        "Broncodilatador inalatório 2 vezes ao dia por 3 semanas e nebulização com soro à noite. Evitar ambientes com fumaça."
    }),
    finished(
      {
        diseaseName: "Otite média",
        specialty: "Otorrinolaringologia",
        doctorName: "Dr. Marcos Lima",
        clinicName: "Centro Médico Bem Viver",
        startDate: "2025-03-17",
        endDate: "2025-03-27",
        prescription:
          "Antibiótico por 10 dias e analgésico em caso de dor. Não molhar o ouvido durante o tratamento."
      },
      "audiometria.pdf"
    ),
    finished({
      diseaseName: "Enxaqueca",
      specialty: "Neurologia",
      doctorName: "Dra. Patrícia Lopes",
      clinicName: "Clínica NeuroVida",
      startDate: "2025-01-13",
      endDate: "2025-04-14",
      prescription:
        "Medicação preventiva diária por 3 meses, diário das crises e sono regular. Reduzir o consumo de cafeína."
    }),
    finished(
      {
        diseaseName: "Fascite plantar",
        specialty: "Ortopedia",
        doctorName: "Dr. Felipe Torres",
        clinicName: "Clínica Movimento",
        startDate: "2024-09-02",
        endDate: "2024-11-25",
        prescription:
          "Alongamento da sola do pé 3 vezes ao dia, palmilha de silicone e gelo após caminhadas. Evitar andar descalço."
      },
      "ultrassom-pe.pdf"
    ),
    finished({
      diseaseName: "Herpes labial",
      specialty: "Dermatologia",
      doctorName: "Dr. Paulo Mendes",
      clinicName: "Clínica Pele & Cia",
      startDate: "2024-04-08",
      endDate: "2024-04-15",
      prescription:
        "Pomada antiviral 5 vezes ao dia por 7 dias e protetor labial com filtro solar."
    })
  ];
}

let treatments: ITreatment[] | null = null;

function getDatabase() {
  treatments ??= [...buildOngoing(), ...buildFinished()];

  return treatments;
}

function findOngoingTreatment(treatmentId: string) {
  const treatment = getDatabase().find((item) => item.id === treatmentId);

  if (!treatment) throw new Error("Tratamento não encontrado.");

  if (treatment.status !== "em-andamento") {
    throw new Error(
      "Tratamentos finalizados não aceitam novos anexos nem alterações."
    );
  }

  return treatment;
}

function findOwnAttachment(treatment: ITreatment, attachmentId: string) {
  const attachment = treatment.attachments.find(
    (item) => item.id === attachmentId
  );

  if (!attachment) throw new Error("Anexo não encontrado.");

  if (attachment.uploadedBy !== "paciente") {
    throw new Error("Só é possível alterar os arquivos que você enviou.");
  }

  return attachment;
}

function attachmentFromFile(file: File): ITreatmentAttachment {
  return {
    id: nextId("anexo"),
    fileName: file.name,
    size: file.size,
    mimeType: file.type,
    url: URL.createObjectURL(file),
    uploadedAt: new Date().toISOString(),
    uploadedBy: "paciente",
    uploaderName: "você"
  };
}

function revokeIfLocal(url: string) {
  if (url.startsWith("blob:")) URL.revokeObjectURL(url);
}

export interface ListTreatmentsParams {
  status: TreatmentStatus;
  /** Obrigatório para finalizados. */
  year?: number;
  page: number;
  pageSize: number;
}

export async function listTreatments({
  status,
  year,
  page,
  pageSize
}: ListTreatmentsParams): Promise<ITreatmentPage> {
  await wait(LATENCY_MS);

  const matches = getDatabase()
    .filter((item) => item.status === status)
    .filter(
      (item) => year === undefined || Number(item.endDate.slice(0, 4)) === year
    )
    .sort((a, b) =>
      status === "em-andamento"
        ? b.startDate.localeCompare(a.startDate)
        : b.endDate.localeCompare(a.endDate)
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
export async function listTreatmentYears(): Promise<number[]> {
  await wait(LATENCY_MS / 2);

  const currentYear = getToday().getFullYear();

  return Array.from(
    { length: currentYear - FIRST_YEAR + 1 },
    (_, index) => currentYear - index
  );
}

export async function addAttachment(treatmentId: string, file: File) {
  await wait(LATENCY_MS);

  const attachment = attachmentFromFile(file);
  findOngoingTreatment(treatmentId).attachments.push(attachment);

  return attachment;
}

export async function replaceAttachment(
  treatmentId: string,
  attachmentId: string,
  file: File
) {
  await wait(LATENCY_MS);

  const treatment = findOngoingTreatment(treatmentId);
  const current = findOwnAttachment(treatment, attachmentId);
  const replacement = { ...attachmentFromFile(file), id: current.id };

  revokeIfLocal(current.url);
  treatment.attachments = treatment.attachments.map((item) =>
    item.id === attachmentId ? replacement : item
  );

  return replacement;
}

export async function removeAttachment(
  treatmentId: string,
  attachmentId: string
) {
  await wait(LATENCY_MS);

  const treatment = findOngoingTreatment(treatmentId);
  const current = findOwnAttachment(treatment, attachmentId);

  revokeIfLocal(current.url);
  treatment.attachments = treatment.attachments.filter(
    (item) => item.id !== attachmentId
  );
}
