export interface ExperienceEntry {
  company: string;
  role: string;
  rolePt: string;
  period: string;
  description: string;
  descriptionPt: string;
  current?: boolean;
}

export const experience: ExperienceEntry[] = [
  {
    company: 'McGraw Hill Educational',
    role: 'Senior Engineer',
    rolePt: 'Senior Engineer',
    period: 'Sep 2024 - Present',
    current: true,
    description:
      'Consolidated pricing rules from several internal sources into a single Go API, built with DDD and Clean Architecture, so the commercial team manages offer logic in one place. Designed serverless workflows on AWS (Lambda, Step Functions, SQS, SNS) that replaced manual financial processes. The service runs at Apdex 0.99 with an error rate under 0.5%. Also contributed to the Angular admin UI.',
    descriptionPt:
      'Consolidou regras de precificação de várias fontes internas em uma única API Go, construída com DDD e Clean Architecture, para que o time comercial gerencie a lógica de ofertas em um só lugar. Projetou fluxos serverless na AWS (Lambda, Step Functions, SQS, SNS) que substituíram processos financeiros manuais. O serviço roda com Apdex 0,99 e taxa de erro abaixo de 0,5%. Também contribuiu para a interface administrativa em Angular.',
  },
  {
    company: 'xAI',
    role: 'AI Expert Trainer',
    rolePt: 'AI Expert Trainer',
    period: 'Apr 2026 - Jun 2026 (Part-time, while at McGraw Hill)',
    description:
      'Part-time contract via micro1. Evaluated Go repositories and ranked model outputs from Grok and Claude Opus. Submitted original Go projects as evaluation benchmarks for model training data.',
    descriptionPt:
      'Contrato part-time via micro1. Avaliou repositórios Go e ranqueou respostas do Grok e do Claude Opus. Enviou projetos Go originais como benchmarks de avaliação para dados de treino.',
  },
  {
    company: 'Mercado Livre',
    role: 'Senior Engineer',
    rolePt: 'Senior Engineer',
    period: 'Jan 2022 - Sep 2024',
    description:
      'Built event-driven Go microservices for the logistics pipeline within the squad\'s p99 budget of 100-200ms. Owned the package-vs-vehicle cost calculation for the daily delivery plan, which optimizes how deliveries match carrier contracts. Wrote a TypeScript BFF that unified several backend calls into a single mobile contract. Also worked on Mercado Pago\'s Meli Dolar (MUSD) and Mercado Coin stablecoin flows.',
    descriptionPt:
      'Construiu microsserviços Go orientados a eventos para o pipeline de logística, dentro do orçamento p99 de 100-200ms do squad. Foi dono do cálculo de custo pacote-vs-veículo do plano diário de entregas, que otimiza o casamento das entregas com os contratos das transportadoras. Escreveu um BFF em TypeScript que unificou chamadas de backend em um único contrato mobile. Também atuou nos fluxos das stablecoins Meli Dólar (MUSD) e Mercado Coin no Mercado Pago.',
  },
  {
    company: 'Ambev Tech',
    role: 'Software Architect / Senior Engineer',
    rolePt: 'Software Architect / Senior Engineer',
    period: 'May 2021 - Jan 2022',
    description:
      'Operated fiscal document issuance (CT-e, MDFe) for thousands of daily transportation events across AB InBev\'s nationwide distribution. A single outage once blocked an entire distribution center, queuing trucks until throughput recovered. Led the migration from on-premises to Microsoft Azure and was on call for the issuance pipeline.',
    descriptionPt:
      'Operou a emissão de documentos fiscais (CT-e, MDFe) para milhares de eventos de transporte diários na distribuição nacional da AB InBev. Uma única interrupção chegou a bloquear um centro de distribuição inteiro, com caminhões na fila até a recuperação. Liderou a migração de on-premises para o Microsoft Azure e fez parte do on-call do pipeline de emissão.',
  },
  {
    company: 'Betha Systems',
    role: 'Software Architect / Senior Engineer',
    rolePt: 'Software Architect / Senior Engineer',
    period: 'Jan 2010 - May 2021',
    description:
      'Migrated fiscal and tax systems serving 850+ municipalities and 3,000+ public agencies from J2EE monoliths on Oracle and Sybase to Spring Boot microservices on PostgreSQL, moving millions of records to a multi-tenant cloud architecture. Used Kafka for high-volume data migration. Built AngularJS and JavaScript frontends that replaced rigid legacy interfaces for public servants. Operated Kubernetes and AWS workloads for the platform.',
    descriptionPt:
      'Migrou sistemas fiscais e tributários que atendem 850+ municípios e 3.000+ órgãos públicos, de monólitos J2EE em Oracle e Sybase para microsserviços Spring Boot em PostgreSQL, movendo milhões de registros para uma arquitetura cloud multi-tenant. Usou Kafka para a migração de dados em alto volume. Construiu frontends em AngularJS e JavaScript que substituíram interfaces legadas rígidas. Operou os workloads Kubernetes e AWS da plataforma.',
  },
];
