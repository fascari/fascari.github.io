export type Lang = 'en' | 'pt';

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    stack: string;
    work: string;
    projects: string;
    skills: string;
    articles: string;
    carousels: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    bio: string;
  };
  about: {
    label: string;
    title: string;
    bio: string;
  };
  agentSkills: {
    label: string;
    title: string;
    lead: string;
    body: string;
    points: { title: string; text: string }[];
    browse: string;
    source: string;
  };
  goGates: {
    label: string;
    title: string;
    lead: string;
    body: string;
    points: { title: string; text: string }[];
    install: string;
    source: string;
  };
  techStack: {
    label: string;
    title: string;
  };
  experience: {
    label: string;
    title: string;
    current: string;
  };
  projects: {
    label: string;
    title: string;
    featured: string;
  };
  articles: {
    label: string;
    title: string;
    minRead: string;
    error: string;
    locale: string;
  };
  carousels: {
    label: string;
    title: string;
    carousel: string;
    locale: string;
  };
  contact: {
    label: string;
    title: string;
    subtitle: string;
  };
  footer: {
    builtWith: string;
  };
}

export const translations: Record<Lang, Translations> = {
  en: {
    meta: {
      title: 'Felipe Ascari | Senior Engineer',
      description: 'Senior Engineer specializing in distributed systems and financial infrastructure.',
    },
    nav: {
      about: 'About',
      stack: 'Stack',
      work: 'Work',
      projects: 'Projects',
      skills: 'Skills',
      articles: 'Articles',
      carousels: 'Posts',
      contact: 'Contact',
    },
    hero: {
      eyebrow: 'Senior Software Engineer',
      bio: "I've built software for more than 15 years, in Go since 2022, on high-volume distributed systems where a wrong number costs real money.",
    },
    about: {
      label: 'Background',
      title: 'About me',
      bio: "My career started with Dataflex, building ERP and logistics software for freight companies. A decade in Java followed, mostly in public accounting, on municipal tax systems and fiscal documents, the kind of software that has to be right. After that came logistics at Ambev and high-volume shipment systems at Mercado Livre, where I built Go microservices for the delivery pipeline under tight latency budgets. Today, at McGraw Hill, I build an offer pricing orchestrator that ties together the full pricing chain for products and services on one of the largest edtech e-commerce platforms in the US.",
    },
    agentSkills: {
      label: 'AI',
      title: 'Agent skills',
      lead: "Good practices in code, architecture and process have guided my whole career, and working with AI agents hasn't changed that.",
      body: 'These open agent skills collect what I\'ve learned about patterns, mental models and Go. They build on the leading authors on each topic and on the development flow Matt Pocock teaches, and they keep evolving with use and feedback.',
      points: [
        { title: 'Task flow', text: 'From an unclear ticket to a reviewed commit: clarify, plan, implement test-first, verify and review.' },
        { title: 'Go rules', text: 'Style, errors, testing, concurrency and package design, drawn from the Google and Uber guides and Effective Go.' },
        { title: 'Any agent', text: 'One installer for Claude Code, Codex, Copilot and OpenCode, and the flow works in any language.' },
      ],
      browse: 'Browse the skills',
      source: 'View on GitHub',
    },
    goGates: {
      label: 'Tooling',
      title: 'go-gates',
      lead: 'A command line tool that checks a Go change in one command, with a clear PASS or FAIL for each check.',
      body: 'It runs gofmt, go vet, golangci-lint, style rules, the commands your CI runs and the tests. A skipped check is never counted as a pass. It was built for the Go skills above and works the same by hand or in CI.',
      points: [
        { title: 'One command', text: 'Format, vet, lint, style rules, your CI commands and tests, only on the files you changed.' },
        { title: 'No AI involved', text: 'Commands decide pass or fail, so a script, a CI job or an agent can rely on the exit code.' },
        { title: 'Never edits your code', text: 'It only reads the project. go-gates arch checks a layered service layout and go-gates ide runs JetBrains inspections.' },
      ],
      install: 'Install',
      source: 'View on GitHub',
    },
    techStack: {
      label: 'Toolkit',
      title: 'Tech stack',
    },
    experience: {
      label: 'Career',
      title: 'Work experience',
      current: 'Current',
    },
    projects: {
      label: 'Code',
      title: 'Selected projects',
      featured: 'Featured',
    },
    articles: {
      label: 'Writing',
      title: 'Articles',
      minRead: 'min read',
      error: 'Could not load articles.',
      locale: 'en-US',
    },
    carousels: {
      label: 'Posts',
      title: 'Featured',
      carousel: 'Carousel',
      locale: 'en-US',
    },
    contact: {
      label: 'Connect',
      title: 'Get in touch',
      subtitle: 'Inbox open. Drop me a line about Go, distributed systems or just to say hi.',
    },
    footer: {
      builtWith: 'Built with Astro · Hosted on GitHub Pages',
    },
  },

  pt: {
    meta: {
      title: 'Felipe Ascari | Senior Engineer',
      description: 'Senior Engineer especializado em sistemas distribuídos e infraestrutura financeira.',
    },
    nav: {
      about: 'Sobre',
      stack: 'Tecnologias',
      work: 'Experiência',
      projects: 'Projetos',
      skills: 'Skills',
      articles: 'Artigos',
      carousels: 'Posts',
      contact: 'Contato',
    },
    hero: {
      eyebrow: 'Senior Software Engineer',
      bio: 'Desenvolvo software há mais de 15 anos, com Go desde 2022, em sistemas distribuídos de alto volume onde um valor errado custa caro.',
    },
    about: {
      label: 'Sobre',
      title: 'Sobre mim',
      bio: 'Minha carreira começou com Dataflex, desenvolvendo sistemas de ERP e logística para transportadoras. Depois vieram dez anos de Java, quase todos em contabilidade pública, com tributação municipal e documentos fiscais, software que não tem margem para erro. Em seguida vieram a logística na Ambev e os sistemas de alto volume do Mercado Livre, onde construí microsserviços em Go para a operação de entregas com exigências rígidas de latência. Hoje, na McGraw Hill, desenvolvo um orquestrador de preços de ofertas que integra toda a cadeia de precificação de produtos e serviços do e-commerce de uma das maiores edtechs dos EUA.',
    },
    agentSkills: {
      label: 'IA',
      title: 'Skills de agente',
      lead: 'Boas práticas em código, arquitetura e processos guiaram toda a minha carreira, e trabalhar com agentes de IA não mudou isso.',
      body: 'Estas skills de agente, abertas a todos, reúnem o que aprendi sobre padrões, modelos mentais e Go. Elas se baseiam nos principais autores de cada tema e no fluxo de desenvolvimento que o Matt Pocock ensina, e continuam evoluindo com o uso e com feedback.',
      points: [
        { title: 'Fluxo de tarefa', text: 'Do ticket ambíguo ao commit revisado: esclarecer, planejar, implementar com teste primeiro, verificar e revisar.' },
        { title: 'Regras de Go', text: 'Estilo, erros, testes, concorrência e desenho de pacotes, a partir dos guias do Google e da Uber e do Effective Go.' },
        { title: 'Qualquer agente', text: 'Um instalador para Claude Code, Codex, Copilot e OpenCode, e o fluxo funciona em qualquer linguagem.' },
      ],
      browse: 'Conheça as skills',
      source: 'Ver no GitHub',
    },
    goGates: {
      label: 'Ferramentas',
      title: 'go-gates',
      lead: 'Uma ferramenta de linha de comando que verifica uma mudança em Go com um único comando, com PASS ou FAIL claro para cada verificação.',
      body: 'Ela roda gofmt, go vet, golangci-lint, regras de estilo, os comandos que o seu CI executa e os testes. Uma verificação pulada nunca conta como aprovada. Foi feita para as skills de Go acima e funciona igual à mão ou no CI.',
      points: [
        { title: 'Um comando', text: 'Formatação, vet, lint, regras de estilo, comandos do CI e testes, só nos arquivos que você alterou.' },
        { title: 'Sem IA no meio', text: 'Quem decide PASS ou FAIL são os comandos, então um script, um job de CI ou um agente pode confiar no código de saída.' },
        { title: 'Não edita o seu código', text: 'Ela só lê o projeto. O go-gates arch confere um layout de serviço em camadas e o go-gates ide roda as inspeções do JetBrains.' },
      ],
      install: 'Instalar',
      source: 'Ver no GitHub',
    },
    techStack: {
      label: 'Ferramentas',
      title: 'Tecnologias',
    },
    experience: {
      label: 'Carreira',
      title: 'Experiência profissional',
      current: 'Atual',
    },
    projects: {
      label: 'Código',
      title: 'Projetos',
      featured: 'Destaque',
    },
    articles: {
      label: 'Escrita',
      title: 'Artigos',
      minRead: 'min de leitura',
      error: 'Não foi possível carregar os artigos.',
      locale: 'pt-BR',
    },
    carousels: {
      label: 'Posts',
      title: 'Destaque',
      carousel: 'Carrossel',
      locale: 'pt-BR',
    },
    contact: {
      label: 'Contato',
      title: 'Entre em contato',
      subtitle: 'Inbox aberto. Manda uma mensagem sobre Go, sistemas distribuídos ou só pra trocar ideia.',
    },
    footer: {
      builtWith: 'Feito com Astro · Hospedado no GitHub Pages',
    },
  },
};

export function getTranslations(lang: Lang): Translations {
  return translations[lang];
}
