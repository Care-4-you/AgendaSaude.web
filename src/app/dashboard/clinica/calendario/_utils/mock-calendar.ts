import {
  IAppointment,
  IShiftAvailability
} from "@/shared/interfaces/IAppointment";

/**
 * Dados de exemplo até a API do calendário existir. A data de cada item é
 * trocada pela data escolhida no calendário.
 */

export const INITIAL_SPECIALTIES = [
  "Clínica Geral",
  "Cardiologia",
  "Ortopedista"
];

export const MOCK_APPOINTMENTS: IAppointment[] = [
  {
    id: "1",
    medico: "Doutor Claudio Ferraz",
    especialidade: "Cardiologia",
    data: "",
    hora: "08:30",
    isLivre: true
  },
  {
    id: "2",
    medico: "Doutora Marcia Pereira",
    especialidade: "Clínica Geral",
    data: "",
    hora: "09:00",
    pacienteNome: "João da Silva",
    isLivre: false
  },
  {
    id: "3",
    medico: "Fernanda Atriz",
    especialidade: "Ortopedista",
    data: "",
    hora: "13:00",
    isLivre: true
  },
  {
    id: "4",
    medico: "Doutor Claudio Ferraz",
    especialidade: "Cardiologia",
    data: "",
    hora: "15:00",
    pacienteNome: "Maria Oliveira",
    isLivre: false
  },
  {
    id: "5",
    medico: "Doutor Carlos Silveira",
    especialidade: "Ortopedista",
    data: "",
    hora: "10:30",
    isLivre: true
  },
  {
    id: "6",
    medico: "Doutora Ana Lucia",
    especialidade: "Clínica Geral",
    data: "",
    hora: "14:00",
    pacienteNome: "José Carlos",
    isLivre: false
  },
  {
    id: "7",
    medico: "Doutor Roberto Alves",
    especialidade: "Cardiologia",
    data: "",
    hora: "16:00",
    isLivre: true
  },
  {
    id: "8",
    medico: "Fernanda Atriz",
    especialidade: "Ortopedista",
    data: "",
    hora: "11:00",
    pacienteNome: "Camila Ribeiro",
    isLivre: false
  },
  {
    id: "9",
    medico: "Doutor Silva Santos",
    especialidade: "Clínica Geral",
    data: "",
    hora: "10:00",
    isLivre: true
  },
  {
    id: "10",
    medico: "Doutora Ana Lucia",
    especialidade: "Clínica Geral",
    data: "",
    hora: "15:30",
    isLivre: true
  }
];

export const MOCK_SHIFTS: IShiftAvailability[] = [
  {
    id: "s1",
    medico: "Doutor Claudio Ferraz",
    data: "",
    hora: "08:00",
    turno: "Manhã"
  },
  {
    id: "s2",
    medico: "Doutora Marcia Pereira",
    data: "",
    hora: "08:00",
    turno: "Manhã"
  },
  {
    id: "s3",
    medico: "Fernanda Atriz",
    data: "",
    hora: "13:00",
    turno: "Tarde"
  },
  {
    id: "s4",
    medico: "Doutor Claudio Ferraz",
    data: "",
    hora: "15:00",
    turno: "Tarde"
  }
];
