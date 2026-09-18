export const UFs = [
  { value: "AC", label: "AC" },
  { value: "AL", label: "AL" },
  { value: "AP", label: "AP" },
  { value: "AM", label: "AM" },
  { value: "BA", label: "BA" },
  { value: "CE", label: "CE" },
  { value: "DF", label: "DF" },
  { value: "ES", label: "ES" },
  { value: "GO", label: "GO" },
  { value: "MA", label: "MA" },
  { value: "MT", label: "MT" },
  { value: "MS", label: "MS" },
  { value: "MG", label: "MG" },
  { value: "PA", label: "PA" },
  { value: "PB", label: "PB" },
  { value: "PR", label: "PR" },
  { value: "PE", label: "PE" },
  { value: "PI", label: "PI" },
  { value: "RJ", label: "RJ" },
  { value: "RN", label: "RN" },
  { value: "RS", label: "RS" },
  { value: "RO", label: "RO" },
  { value: "RR", label: "RR" },
  { value: "SC", label: "SC" },
  { value: "SP", label: "SP" },
  { value: "SE", label: "SE" },
  { value: "TO", label: "TO" }
];

export const councilsTypes = [
  { value: "CRM", label: "CRM" },
  { value: "CRO", label: "CRO" },
  { value: "CRN", label: "CRN" },
  { value: "CREFITO", label: "CREFITO" }
];

export const notification = {
  USER: [
    {
      id: 1,
      title: "Solicitação de vínculo",
      mensagem:
        "A clínica Vitalize pediu que você se adicionasse ao seu quadro de pacientes. Você aprova?",
      confimation: false,
    },
    {
      id: 2,
      title: "Tratamento cadastrado",
      mensagem:
        "O médico Luiz Carlos cadastrou um novo tratamento para você. Favor verificar sua lista de tratamentos.",
      confimation: false,
    },
    {
      id: 3,
      title: "Consulta agendada",
      mensagem:
        "Sua consulta com o médico Luiz Carlos foi agendada para o dia 24/03/2026 às 13:00.",
      confimation: false,
    },
    {
      id: 4,
      title: "Consulta cancelada",
      mensagem:
        "Sua consulta com o médico Ricardo Alves, marcada para o dia 25/03/2026 às 09:30, foi cancelada.",
      confimation: false,
    },
    {
      id: 5,
      title: "Solicitação de desvínculo",
      mensagem:
        "A médica Paula Farias deseja deixar de fazer parte do seu quadro de médicos. Você aceita?",
      confimation: false,
    },
    {
      id: 6,
      title: "Consulta de reavaliação",
      mensagem:
        "O médico Luiz Carlos deseja realizar uma consulta de reavaliação no dia 28/03/2026 às 15:00. Você confirma?",
      confimation: false,
    },
    {
      id: 7,
      title: "Alteração na agenda",
      mensagem:
        "O médico Ricardo alterou seus horários de atendimento. Verifique os novos horários disponíveis.",
      confimation: false,
    },
    {
      id: 8,
      title: "Lembrete de consulta",
      mensagem:
        "Você possui uma consulta amanhã às 10:00 com a médica Paula Farias.",
      confimation: false,
    },
    {
      id: 9,
      title: "Novo relatório disponível",
      mensagem:
        "O relatório da sua última consulta já está disponível para visualização.",
      confimation: false,
    },
    {
      id: 10,
      title: "Exame solicitado",
      mensagem:
        "O médico Luiz Carlos solicitou novos exames. Consulte os detalhes na área de exames.",
      confimation: false,
    },
    {
      id: 11,
      title: "Resultado de exame",
      mensagem:
        "O resultado do exame realizado no laboratório está disponível para consulta.",
      confimation: false,
    },
    {
      id: 12,
      title: "Agenda cheia no período",
      mensagem:
        "A agenda do Dr. Paulo está lotada hoje à tarde. Um novo horário ficou disponível.",
      confimation: false,
    },
    {
      id: 13,
      title: "Novo tratamento",
      mensagem:
        "Foi registrado um novo tratamento relacionado à sua consulta mais recente.",
      confimation: false,
    },
    {
      id: 14,
      title: "Pagamento registrado",
      mensagem:
        "O pagamento referente à sua última consulta foi registrado com sucesso.",
      confimation: false,
    },
    {
      id: 15,
      title: "Atualização cadastral",
      mensagem:
        "Seus dados cadastrais foram atualizados. Caso não reconheça essa alteração, verifique sua conta.",
      confimation: false,
    },
  ],

  paciente: [
    {
      id: 16,
      title: "Solicitação de desvínculo",
      mensagem:
        "A médica Paula Farias deseja deixar de fazer parte do seu quadro de médicos. Você aceita?",
      confimation: false,
    },
    {
      id: 17,
      title: "Novo médico",
      mensagem:
        "O médico Carlos Eduardo solicitou vínculo com a clínica. Deseja aprovar a solicitação?",
      confimation: false,
    },
    {
      id: 18,
      title: "Novo paciente",
      mensagem:
        "A paciente Mônica Mauro França solicitou vínculo com a clínica. Você deseja aprovar?",
      confimation: false,
    },
    {
      id: 19,
      title: "Consulta cancelada",
      mensagem:
        "A paciente Ana Carolina cancelou a consulta marcada para o dia 21/03/2026 às 09:30.",
      confimation: false,
    },
    {
      id: 20,
      title: "Alteração na agenda",
      mensagem:
        "O médico Luiz Carlos alterou seus horários de atendimento para esta semana.",
      confimation: false,
    },
    {
      id: 21,
      title: "Novo agendamento",
      mensagem:
        "Uma nova consulta foi agendada com o médico Ricardo Alves para o dia 26/03/2026 às 14:00.",
      confimation: false,
    },
    {
      id: 22,
      title: "Solicitação de vínculo",
      mensagem:
        "A médica Fernanda Souza deseja fazer parte do quadro de profissionais da clínica.",
      confimation: false,
    },
    {
      id: 23,
      title: "Desvínculo realizado",
      mensagem:
        "O médico Marcelo Santos foi desvinculado do quadro de profissionais da clínica.",
      confimation: false,
    },
    {
      id: 24,
      title: "Agenda cheia no período",
      mensagem:
        "A agenda do Dr. Paulo está lotada hoje à tarde. Um horário foi liberado.",
      confimation: false,
    },
    {
      id: 25,
      title: "Novo tratamento",
      mensagem:
        "O médico Luiz Carlos cadastrou um novo tratamento para um dos pacientes da clínica.",
      confimation: false,
    },
    {
      id: 26,
      title: "Paciente aguardando aprovação",
      mensagem:
        "Existe uma nova solicitação de paciente aguardando aprovação no quadro da clínica.",
      confimation: false,
    },
    {
      id: 27,
      title: "Consulta concluída",
      mensagem:
        "A consulta da paciente Juliana Martins com o Dr. Ricardo foi registrada como concluída.",
      confimation: false,
    },

  ],

  medico: [
    {
      id: 31,
      title: "Solicitação de vínculo",
      mensagem:
        "A clínica Vitalize solicitou que você faça parte do quadro de médicos. Você aprova?",
      confimation: true,
    },
    {
      id: 32,
      title: "Solicitação de desvínculo",
      mensagem:
        "A clínica Romero solicitou seu desvínculo do quadro de médicos. Você aceita?",
      confimation: true,
    },
    {
      id: 33,
      title: "Nova consulta",
      mensagem:
        "Uma nova consulta foi agendada com a paciente Mônica Mauro França para o dia 24/03/2026 às 09:30.",
      confimation: true,
    },
    {
      id: 34,
      title: "Consulta cancelada",
      mensagem:
        "A paciente Ana Carolina cancelou a consulta marcada para o dia 25/03/2026 às 10:00.",
      confimation: true,
    },
    {
      id: 35,
      title: "Reavaliação solicitada",
      mensagem:
        "A paciente Juliana Martins possui uma consulta de reavaliação pendente de confirmação.",
      confimation: true,
    },
    {
      id: 36,
      title: "Alteração na agenda",
      mensagem:
        "Seus horários de atendimento foram alterados. Confira sua agenda para visualizar as mudanças.",
      confimation: true,
    },
    {
      id: 37,
      title: "Novo paciente",
      mensagem:
        "O paciente Carlos Eduardo solicitou vínculo ao seu quadro de pacientes.",
      confimation: true,
    },
    {
      id: 38,
      title: "Solicitação de vínculo",
      mensagem:
        "A paciente Fernanda Souza deseja fazer parte do seu quadro de pacientes.",
      confimation: true,
    },
    {
      id: 39,
      title: "Tratamento cadastrado",
      mensagem:
        "O tratamento indicado durante a consulta da paciente Mônica foi cadastrado com sucesso.",
      confimation:  false,
    },
    {
      id: 40,
      title: "Exame disponível",
      mensagem:
        "O resultado do exame da paciente Ana Carolina está disponível para consulta.",
      confimation: true,
    },
    {
      id: 41,
      title: "Agenda cheia no período",
      mensagem:
        "Sua agenda está lotada durante o período da tarde. Um novo horário foi disponibilizado.",
      confimation: false,
    },

  ],
};

export const convenios = [
  { value: "semConvenios", label: "Sem convênios" },
  { value: "bradesco", label: "Bradesco" },
  { value: "unimed", label: "Unimed" },
  { value: "amil", label: "Amil" },
  { value: "assim", label: "Assim" },
  { value: "notreDame", label: "NotreDame" },
  { value: "sulAmerica", label: "SulAmérica" },
  { value: "portoSeguro", label: "Porto Seguro" }
];

export const doctors = [
  {
    id: 1,
    name: "Adriana Souza",
    phone: "(11) 3456-7890",
    mobile: "(11) 99876-5432",
    crm: "CRM-SP 123456",
    email: "adriana.souza@email.com",
    cpf: "123.456.789-01",
    photo: "https://randomuser.me/api/portraits/women/1.jpg",
    createdAt: "2024-01-10"
  },
  {
    id: 2,
    name: "Alexandre Martins",
    phone: "(21) 3344-5566",
    mobile: "(21) 99765-4321",
    crm: "CRM-RJ 234567",
    email: "alexandre.martins@email.com",
    cpf: "234.567.890-12",
    photo: "https://randomuser.me/api/portraits/men/2.jpg",
    createdAt: "2024-01-15"
  },
  {
    id: 3,
    name: "Aline Ribeiro",
    phone: "(31) 3222-4455",
    mobile: "(31) 99654-3210",
    crm: "CRM-MG 345678",
    email: "aline.ribeiro@email.com",
    cpf: "345.678.901-23",
    photo: "https://randomuser.me/api/portraits/women/3.jpg",
    createdAt: "2024-01-20"
  },
  {
    id: 4,
    name: "Anderson Gomes",
    phone: "(41) 3111-2233",
    mobile: "(41) 99543-2109",
    crm: "CRM-PR 456789",
    email: "anderson.gomes@email.com",
    cpf: "456.789.012-34",
    photo: "https://randomuser.me/api/portraits/men/4.jpg",
    createdAt: "2024-01-25"
  },
  {
    id: 5,
    name: "Ana Paula Rocha",
    phone: "(51) 3000-1122",
    mobile: "(51) 99432-1098",
    crm: "CRM-RS 567890",
    email: "ana.rocha@email.com",
    cpf: "567.890.123-45",
    photo: "https://randomuser.me/api/portraits/women/5.jpg",
    createdAt: "2024-02-01"
  },
  {
    id: 6,
    name: "Beatriz Carvalho",
    phone: "(61) 3555-6677",
    mobile: "(61) 99321-0987",
    crm: "CRM-DF 678901",
    email: "beatriz.carvalho@email.com",
    cpf: "678.901.234-56",
    photo: "https://randomuser.me/api/portraits/women/6.jpg",
    createdAt: "2024-02-05"
  },
  {
    id: 7,
    name: "Bruno Henrique Alves",
    phone: "(71) 3666-7788",
    mobile: "(71) 99210-9876",
    crm: "CRM-BA 789012",
    email: "bruno.alves@email.com",
    cpf: "789.012.345-67",
    photo: "https://randomuser.me/api/portraits/men/7.jpg",
    createdAt: "2024-02-10"
  },
  {
    id: 8,
    name: "Caio Mendes",
    phone: "(81) 3777-8899",
    mobile: "(81) 99109-8765",
    crm: "CRM-PE 890123",
    email: "caio.mendes@email.com",
    cpf: "890.123.456-78",
    photo: "https://randomuser.me/api/portraits/men/8.jpg",
    createdAt: "2024-02-15"
  },
  {
    id: 9,
    name: "Carla Fernanda Dias",
    phone: "(85) 3888-9900",
    mobile: "(85) 99098-7654",
    crm: "CRM-CE 901234",
    email: "carla.dias@email.com",
    cpf: "901.234.567-89",
    photo: "https://randomuser.me/api/portraits/women/9.jpg",
    createdAt: "2024-02-20"
  }
];

export const patients = [
  {
    id: 10,
    name: "César Augusto Lima",
    phone: "(91) 3999-0011",
    mobile: "(91) 98987-6543",
    email: "cesar.lima@email.com",
    cpf: "112.233.445-90",
    photo: "https://randomuser.me/api/portraits/men/10.jpg",
    createdAt: "2024-03-01"
  },
  {
    id: 11,
    name: "Cláudia Regina Pinto",
    phone: "(11) 4000-2233",
    mobile: "(11) 98876-5431",
    email: "claudia.pinto@email.com",
    cpf: "223.344.556-01",
    photo: "https://randomuser.me/api/portraits/women/11.jpg",
    createdAt: "2024-03-05"
  },
  {
    id: 12,
    name: "Daniel Oliveira",
    phone: "(21) 4111-3344",
    mobile: "(21) 98765-4320",
    email: "daniel.oliveira@email.com",
    cpf: "334.455.667-12",
    photo: "https://randomuser.me/api/portraits/men/12.jpg",
    createdAt: "2024-03-10"
  },
  {
    id: 13,
    name: "Daniele Castro",
    phone: "(31) 4222-4455",
    mobile: "(31) 98654-3219",
    email: "daniele.castro@email.com",
    cpf: "445.566.778-23",
    photo: "https://randomuser.me/api/portraits/women/13.jpg",
    createdAt: "2024-03-15"
  },
  {
    id: 14,
    name: "Diego Fernandes",
    phone: "(41) 4333-5566",
    mobile: "(41) 98543-2108",
    email: "diego.fernandes@email.com",
    cpf: "556.677.889-34",
    photo: "https://randomuser.me/api/portraits/men/14.jpg",
    createdAt: "2024-03-20"
  },
  {
    id: 15,
    name: "Eduardo Nunes",
    phone: "(51) 4444-6677",
    mobile: "(51) 98432-1097",
    email: "eduardo.nunes@email.com",
    cpf: "667.788.990-45",
    photo: "https://randomuser.me/api/portraits/men/15.jpg",
    createdAt: "2024-03-25"
  },
  {
    id: 16,
    name: "Elaine Cristina Moraes",
    phone: "(61) 4555-7788",
    mobile: "(61) 98321-0986",
    email: "elaine.moraes@email.com",
    cpf: "778.899.001-56",
    photo: "https://randomuser.me/api/portraits/women/16.jpg",
    createdAt: "2024-04-01"
  },
  {
    id: 17,
    name: "Felipe Rocha",
    phone: "(71) 4666-8899",
    mobile: "(71) 98210-9875",
    email: "felipe.rocha@email.com",
    cpf: "889.900.112-67",
    photo: "https://randomuser.me/api/portraits/men/17.jpg",
    createdAt: "2024-04-05"
  },
  {
    id: 18,
    name: "Fernanda Alves",
    phone: "(81) 4777-9900",
    mobile: "(81) 98109-8764",
    email: "fernanda.alves@email.com",
    cpf: "990.011.223-78",
    photo: "https://randomuser.me/api/portraits/women/18.jpg",
    createdAt: "2024-04-10"
  }
];

export const clinics = [
  {
    id: 1,
    name: "Clínica Vida Plena",
    phone: "(11) 3456-7890",
    cellphone: "(11) 98765-4321",
    email: "contato@vidaplena.com.br",
    photo: "https://picsum.photos/400/300?random=1"
  },
  {
    id: 2,
    name: "Clínica Saúde Integral",
    phone: "(21) 3344-5566",
    mobile: "(21) 99876-5432",
    email: "atendimento@saudeintegral.com.br",
    photo: "https://picsum.photos/400/300?random=2"
  },
  {
    id: 3,
    name: "Centro Médico Bem Viver",
    phone: "(31) 3232-4545",
    mobile: "(31) 99754-3210",
    email: "contato@bemviver.com.br",
    photo: "https://picsum.photos/400/300?random=3"
  },
  {
    id: 4,
    name: "Clínica Nova Esperança",
    phone: "(41) 3366-7788",
    mobile: "(41) 99632-1458",
    email: "recepcao@novaesperanca.com.br",
    photo: "https://picsum.photos/400/300?random=4"
  },
  {
    id: 5,
    name: "Instituto Saúde Prime",
    phone: "(51) 3321-9876",
    mobile: "(51) 99541-7896",
    email: "contato@saudeprime.com.br",
    photo: "https://picsum.photos/400/300?random=5"
  },
  {
    id: 6,
    name: "Clínica Horizonte Médico",
    phone: "(61) 3345-1234",
    mobile: "(61) 99421-3658",
    email: "atendimento@horizontemedico.com.br",
    photo: "https://picsum.photos/400/300?random=6"
  }
];
