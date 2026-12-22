// Páginas por nicho (/para/[slug]): uma por busca que um cliente faria ("site para dentista"). Todas oferecem o
// pacote de landing page e usam a demo da clínica como exemplo do fluxo. Só o que a demo e o pacote já mostram:
// sem cliente, número ou resultado que não exista.

export type Nicho = {
  slug: string; nome: string; seoTitulo: string; descricao: string;
  titulo: string; intro: string; problema: string[]; pagina: string[]; exemplo: string;
  // Demo própria do nicho (/demos/<demo>); sem ela, a página usa a da clínica.
  demo?: { slug: string; titulo: string };
};

export const NICHOS: Nicho[] = [
  {
    slug: "dentista",
    nome: "Dentistas",
    seoTitulo: "Site para dentista com agendamento pelo WhatsApp",
    descricao: "Site para dentista e clínica odontológica: tratamentos, preços iniciais, dúvidas e horários, com o paciente chegando ao WhatsApp com a mensagem pronta.",
    titulo: "Site para dentista: o paciente escolhe o horário e chega no WhatsApp",
    intro: "Quem procura dentista quer saber o que você faz, quanto custa para começar e quando tem horário. Uma página só responde a isso e leva o paciente ao WhatsApp com a mensagem pronta.",
    problema: [
      "O paciente pesquisa à noite ou no intervalo do trabalho e não quer ligar",
      "O link do Google leva direto ao WhatsApp, sem mostrar os tratamentos",
      "A recepção responde as mesmas perguntas de preço e horário o dia todo",
    ],
    pagina: [
      "Tratamentos com preço inicial (limpeza, clareamento, implante, aparelho, o que você atende)",
      "Dúvidas frequentes: convênio, formas de pagamento, primeira consulta",
      "Horários da semana",
      "Escolha de dia e horário com a mensagem pronta para o WhatsApp",
    ],
    exemplo: "A demonstração é exatamente para clínica odontológica: abra e teste como paciente.",
  },
  {
    slug: "psicologo",
    nome: "Psicólogos e terapeutas",
    seoTitulo: "Site para psicólogo com agendamento pelo WhatsApp",
    descricao: "Site para psicólogo e terapeuta: abordagem, modalidades (online ou presencial), valores, dúvidas e horários, com o contato chegando ao WhatsApp com a mensagem pronta.",
    titulo: "Site para psicólogo: quem procura terapia chega no WhatsApp sem precisar ligar",
    intro: "Para muita gente, o primeiro contato com um psicólogo já é difícil. Uma página clara, com abordagem, valores e horários, deixa a pessoa mandar a mensagem sem precisar explicar tudo.",
    problema: [
      "A pessoa tem receio de ligar e desiste no meio da busca",
      "As perguntas sobre valor, convênio e sessão online se repetem toda semana",
      "O perfil no Instagram não mostra os horários nem como agendar",
    ],
    pagina: [
      "Sua abordagem e para quem é o atendimento",
      "Modalidades: online, presencial ou as duas",
      "Valor da sessão, reembolso de convênio e dúvidas frequentes",
      "Escolha de dia e horário com a mensagem pronta para o WhatsApp",
    ],
    exemplo: "A demonstração é de clínica odontológica, mas o fluxo é o mesmo: no seu caso, os tratamentos viram as modalidades de atendimento.",
  },
  {
    slug: "salao-de-beleza",
    nome: "Salões e estúdios de beleza",
    seoTitulo: "Site para salão de beleza com agendamento pelo WhatsApp",
    descricao: "Site para salão de beleza, barbearia e estúdio: serviços com preço, dúvidas e horários, com o cliente chegando ao WhatsApp com o serviço e o horário escolhidos.",
    titulo: "Site para salão de beleza: o cliente escolhe o serviço e o horário antes de chamar",
    intro: "O cliente quer ver o serviço, o preço e se tem horário. Uma página com isso tudo manda para o WhatsApp uma mensagem que já diz o que ele quer e quando.",
    problema: [
      "O WhatsApp enche de \"quanto custa?\" e \"tem horário hoje?\"",
      "A tabela de preços fica perdida nos destaques do Instagram",
      "Quem chega pelo Google não encontra os serviços nem os horários",
    ],
    pagina: [
      "Serviços com preço inicial (corte, coloração, unhas, sobrancelha, o que você oferece)",
      "Dúvidas frequentes: duração, formas de pagamento, cancelamento",
      "Horários da semana",
      "Escolha de serviço, dia e horário com a mensagem pronta para o WhatsApp",
    ],
    exemplo: "Studio Lume, um salão fictício: o cliente marca os serviços, escolhe a profissional, o dia e o horário, vê o total e o tempo, e a mensagem para o WhatsApp sai pronta.",
    demo: { slug: "salao", titulo: "Studio Lume, salão de beleza" },
  },
];

export const nicho = (slug: string) => NICHOS.find((n) => n.slug === slug);
