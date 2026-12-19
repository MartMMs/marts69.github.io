export type CaseDetailBlock = {
  heading: string;
  text: string;
  aside: string;
};

export type CaseDetailMeta = {
  label: string;
  value: string;
};

export type CaseDetail = {
  summary: string;
  meta: CaseDetailMeta[];
  blocks: CaseDetailBlock[];
};

export type PortfolioCase = {
  slug: string;
  year: string;
  title: string;
  description: string;
  category: string;
  repo?: string;
  detail: CaseDetail;
};

const defaultDetail = (label: string): CaseDetail => ({
  summary: `Escreva aqui um resumo do ${label}. Explique o contexto, o desafio e o impacto final.`,
  meta: [
    { label: "Papel", value: "Seu papel no projeto" },
    { label: "Stack", value: "Ferramentas e tecnologias usadas" },
    { label: "Duração", value: "Período ou tempo de execução" },
  ],
  blocks: [
    {
      heading: "Contexto",
      text: "Descreva o cenário, o cliente e o problema que precisava ser resolvido.",
      aside: "Nota lateral sobre o contexto, restrições ou objetivo principal do case.",
    },
    {
      heading: "Processo",
      text: "Explique sua abordagem, decisões importantes e como o trabalho foi conduzido.",
      aside: "Detalhe uma decisão, método ou aprendizado relevante durante o processo.",
    },
    {
      heading: "Resultado",
      text: "Compartilhe os resultados, aprendizados e o que esse case representa no seu portfólio.",
      aside: "Métrica, feedback ou impacto final que você queira destacar.",
    },
  ],
});

const caso = (
  summary: string,
  meta: [string, string][],
  blocks: [string, string, string][],
): CaseDetail => ({
  summary,
  meta: meta.map(([label, value]) => ({ label, value })),
  blocks: blocks.map(([heading, text, aside]) => ({ heading, text, aside })),
});

export const workItems: PortfolioCase[] = [
  {
    slug: "taua-ivolux-gov",
    year: "Tauá",
    title: "Ivolux Gov — app da governança",
    description:
      "Aplicativo Android para as governantas lançarem as comandas direto do celular, integrado ao sistema Ivolux do hotel.",
    category: "App Android",
    detail: caso(
      "As governantas precisavam lançar comandas sem depender de um computador. Criei um app Android que roda nos celulares da equipe e conversa com o Ivolux.",
      [["Papel", "Desenvolvimento e implantação"], ["Stack", "Flutter · Android · APK"], ["Empresa", "Tauá"]],
      [
        ["Contexto", "O lançamento das comandas da governança dependia de outros setores e de computadores fixos.", "Uso real, todos os dias, por quem está no corredor e não na mesa."],
        ["Processo", "Desenvolvi o app, gerei o APK e instalei nos aparelhos com os meus próprios scripts de configuração.", "A instalação entrou no perfil “Governança” do kit de automação."],
        ["Resultado", "As governantas lançam as comandas na hora, pelo celular.", "Menos papel, menos retrabalho."],
      ],
    ),
  },
  {
    slug: "taua-automacao-android",
    year: "Tauá",
    title: "Celular pronto em minutos",
    description:
      "Kit de scripts .bat com ADB que configura aparelhos Android sozinho: remove apps, instala os da empresa, conecta no Wi-Fi e configura o PDV.",
    category: "Automação",
    detail: caso(
      "Configurar cada celular da empresa na mão levava muito tempo. Transformei o processo em scripts que fazem tudo pelo cabo USB.",
      [["Papel", "Criação e manutenção"], ["Stack", "Batch · ADB · Android"], ["Aparelhos", "Samsung, Motorola, tablets"]],
      [
        ["Contexto", "Cada setor precisa do celular de um jeito: launcher travado, apps certos e nada além disso.", "Perfis prontos: Governança, A&B, Cardápio e Mensageria."],
        ["Processo", "Mapeei os apps de cada modelo, automatizei remoção, instalação, teclado, Wi-Fi e configuração do PDV Ivolux.", "Sem tocar na tela: tudo via adb shell."],
        ["Resultado", "Um aparelho novo sai pronto em minutos, sempre igual.", "Padronização e muito tempo poupado da equipe de TI."],
      ],
    ),
  },
  {
    slug: "taua-infra",
    year: "Tauá",
    title: "Analista de TI / TechOps",
    description:
      "Suporte, infraestrutura, servidores Proxmox VE, redes com OpenVPN, ingresso de máquinas no Active Directory e instalação automática do Windows.",
    category: "Infraestrutura",
    detail: caso(
      "Três anos em suporte e operações técnicas, sempre buscando automatizar o que é repetitivo.",
      [["Papel", "Analista de TI / TechOps"], ["Stack", "Proxmox VE · OpenVPN · AD · Python · Batch"], ["Experiência", "3 anos"]],
      [
        ["Contexto", "Ambiente de hotelaria com muitas máquinas, celulares e setores diferentes.", "O suporte precisa ser rápido e padronizado."],
        ["Processo", "Criei script que renomeia e coloca o PC no domínio (com escolha da OU) e pendrive de instalação automática do Windows.", "Automatizar é nunca ter que fazer a mesma coisa duas vezes."],
        ["Resultado", "Máquinas padronizadas e menos tempo por chamado.", "Infra estável para a operação do hotel."],
      ],
    ),
  },
];

export const projectItems: PortfolioCase[] = [
  {
    slug: "gestao-spa",
    repo: "https://github.com/MartMMs/Gestao",
    year: "2026",
    title: "Gestão de Spa e Clínica",
    description:
      "Sistema full-stack de agendamentos, equipe, clientes e serviços, com totem de autoatendimento, painel de TV e lembretes por WhatsApp.",
    category: "Full-stack",
    detail: caso(
      "Um sistema completo para spa e clínica: agenda em tempo real, totem para o cliente se atender sozinho e painel para a TV da recepção.",
      [["Papel", "Desenvolvimento full-stack"], ["Stack", "React · TypeScript · Node.js · Socket.IO · Redis"], ["Código", "github.com/MartMMs/Gestao"]],
      [
        ["Contexto", "Recepção, equipe e clientes precisavam ver a mesma agenda, ao mesmo tempo, sem marcar duas pessoas no mesmo horário.", "Travas por profissional, sala e cliente evitam conflito."],
        ["Processo", "Agenda dia/semana/mês com arrastar e soltar, ficha de anamnese (LGPD), escala da equipe e relatórios.", "Sessão em cookie HttpOnly e trilha de auditoria."],
        ["Resultado", "Uma operação inteira em um só sistema, atualizando em tempo real.", "Versão 1.1.0-beta.1."],
      ],
    ),
  },
  {
    slug: "api-point",
    repo: "https://github.com/MartMMs/API-Point",
    year: "2026",
    title: "PointsExtras — API de ponto com FastAPI",
    description:
      "API de registro de ponto: login com JWT, cadastro de funcionários com dados criptografados, batida de ponto e relatório de horas extras.",
    category: "Back-end",
    detail: caso(
      "Microsserviço de RH em FastAPI. Testei o fluxo completo: login, cadastro da funcionária, entrada, tentativa de almoço bloqueada e saída com cálculo de horas.",
      [["Papel", "Desenvolvimento back-end"], ["Stack", "Python · FastAPI · PostgreSQL · SQLAlchemy · JWT"], ["Código", "github.com/MartMMs/API-Point"]],
      [
        ["Contexto", "Controlar entrada, almoço e saída dos funcionários e calcular horas extras e horas faltando.", "Documentação automática no Swagger (/docs)."],
        ["Processo", "Camadas separadas (controllers, services, schemas, models), CPF e endereço criptografados e validação da sequência das batidas.", "Se o almoço é automático, a API recusa bater almoço (409)."],
        ["Resultado", "Relatório por período com horas trabalhadas, esperadas, extras e negativas.", "No teste: 8h37 trabalhadas, 37 min de hora extra."],
      ],
    ),
  },
];

export function getWorkItem(slug: string) {
  return workItems.find((item) => item.slug === slug);
}

export function getProjectItem(slug: string) {
  return projectItems.find((item) => item.slug === slug);
}
