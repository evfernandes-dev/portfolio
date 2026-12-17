const SITE = {
  github: "https://github.com/evfernandes-dev",
  linkedin: "https://www.linkedin.com/in/emanuel-vitor-fernandes-6a3796421/",
  email: "emanuelvitorfn7@gmail.com",
  avatar: "https://github.com/evfernandes-dev.png?size=480"
};

const AI_ANSWERS = {
  pt: {
    greeting: "Olá! Sou o EV-AI, a versão digital do Emanuel. Posso falar sobre trajetória, stack, projetos com IA e disponibilidade para estágio. O que você quer saber?",
    answers: {
      about: "Sou o Emanuel Vitor, estudante de ADS com foco em back-end em Recife. Estudo Análise e Desenvolvimento de Sistemas e construo APIs REST com Java e Spring Boot, ferramentas em Python e automações com n8n. Este portfólio reúne meus principais projetos.",
      skills: "Uso Java e Spring Boot para APIs REST, Python e FastAPI para bots " +
        "e n8n para automações. Estudo RAG, chamadas de ferramentas e avaliação de LLMs.",
      projects: "O Assistente Financeiro registra despesas e receitas pelo Telegram. " +
        "Também desenvolvi APIs em Java para contas bancárias e chamados de suporte.",
      ai: "No Hanoi Eval, avalio modelos locais na Torre de Hanói. " +
        "O Estoque IA usa Ollama para consultar dados fictícios de uma farmácia " +
        "no SQLite pelo terminal ou pela interface gráfica.",
      internship: "Sim! Estou em busca de estágio em desenvolvimento de software. Se tiver uma oportunidade, me chama em emanuelvitorfn7@gmail.com ou pelo LinkedIn.",
      contact: "Você pode falar comigo por e-mail (emanuelvitorfn7@gmail.com), LinkedIn ou GitHub. Os links estão na seção de contato, logo abaixo.",
      fallback: "Ainda não sei responder isso. Tente perguntar sobre experiência, stack, projetos com IA ou disponibilidade para estágio."
    },
    chips: [
      { key: "about", label: "Quem é você?" },
      { key: "skills", label: "Qual sua stack?" },
      { key: "ai", label: "Projetos com IA" },
      { key: "internship", label: "Aberto a estágio?" }
    ]
  },
  en: {
    greeting: "Hi! I am EV-AI, Emanuel's digital twin. I can talk about his background, stack, AI projects and internship availability. What do you want to know?",
    answers: {
      about: "I am Emanuel Vitor, a Systems Analysis and Development student focused on back-end, based in Recife. I build REST APIs with Java and Spring Boot, Python tools and n8n automations. This portfolio gathers my main projects.",
      skills: "I use Java and Spring Boot for REST APIs, Python and FastAPI for bots, " +
        "and n8n for automation. I study RAG, tool calling and LLM evaluation.",
      projects: "Assistente Financeiro tracks expenses and income through Telegram. " +
        "I also built Java APIs for bank accounts and support tickets.",
      ai: "In Hanoi Eval, I evaluate local models on the Tower of Hanoi puzzle. " +
        "Estoque IA uses Ollama to query a fictional pharmacy's SQLite inventory " +
        "from the command line or a desktop app.",
      internship: "Yes! I am looking for a software development internship. If you have an opening, reach me at emanuelvitorfn7@gmail.com or on LinkedIn.",
      contact: "You can reach me by email (emanuelvitorfn7@gmail.com), LinkedIn or GitHub. The links are in the contact section right below.",
      fallback: "I do not know how to answer that yet. Try asking about background, stack, AI projects or internship availability."
    },
    chips: [
      { key: "about", label: "Who are you?" },
      { key: "skills", label: "What is your stack?" },
      { key: "ai", label: "AI projects" },
      { key: "internship", label: "Open to internships?" }
    ]
  }
};

// TODO: preencher `demo` e `docs` apenas quando os links existirem; campos vazios não renderizam botões.
const PROJECTS = [
  {
    name: "Hanoi Eval",
    repo: "https://github.com/evfernandes-dev/hanoi-eval",
    docs: "https://github.com/evfernandes-dev/hanoi-eval/blob/main/experimento_v9/resultados.json",
    cat: "ai",
    featured: true,
    featuredRank: 1,
    tech: ["Python", "Ollama", "RAG"],
    desc: {
      pt: "Na v9, comparei 11 condições na Torre de Hanói. " +
        "Na melhor delas, o Qwen2.5 3B acertou 41 de 70 jogadas de referência.",
      en: "In v9, I tested Qwen2.5 3B on the Tower of Hanoi under 11 conditions. " +
        "In the best one, it matched 41 of 70 reference moves."
    }
  },
  {
    name: "Assistente Financeiro",
    repo: "https://github.com/evfernandes-dev/assistente-financeiro",
    cat: "backend",
    featured: true,
    featuredRank: 4,
    tech: ["Python", "FastAPI", "PostgreSQL", "Whisper"],
    desc: {
      pt: "Bot do Telegram que registra receitas e despesas por texto ou voz " +
        "e gera relatórios mensais em português.",
      en: "Telegram bot that records income and expenses from text or voice " +
        "messages and generates monthly reports in Brazilian Portuguese."
    }
  },
  {
    name: "Xadrez Java",
    repo: "https://github.com/evfernandes-dev/xadrez-java",
    cat: "ai",
    featured: false,
    tech: ["Java", "Ollama", "LLM local", "Terminal"],
    desc: {
      pt: "Jogo de xadrez no terminal em Java puro, com regras completas (roque, en passant, promoção e xeque-mate) e modo contra um LLM local via Ollama, com três níveis de dificuldade.",
      en: "Terminal chess game in pure Java with full rules (castling, en passant, promotion and checkmate) and a mode against a local LLM through Ollama, with three difficulty levels."
    }
  },
  {
    name: "Estoque IA",
    repo: "https://github.com/evfernandes-dev/estoque-ia",
    cat: "ai",
    featured: true,
    featuredRank: 2,
    tech: ["Python", "Ollama", "SQLite", "RAG"],
    desc: {
      pt: "Agente local que usa Ollama e ferramentas de consulta ao SQLite " +
        "para responder sobre o estoque fictício de uma farmácia " +
        "pelo terminal ou pela interface gráfica.",
      en: "Local agent that uses Ollama and SQLite tools to answer questions " +
        "about a fictional pharmacy's inventory from the command line or a desktop app."
    }
  },
  {
    name: "Digital Banking API",
    repo: "https://github.com/evfernandes-dev/digital-banking-api",
    cat: "backend",
    featured: true,
    featuredRank: 3,
    demo: "",
    docs: "",
    tech: ["Java", "Spring Boot", "Spring Data JPA", "MySQL"],
    desc: {
      pt: "API REST para contas bancárias com criação, listagem, saldo, depósito e saque. Inclui validação de entrada, regras de negócio, tratamento centralizado de erros e testes de service e controller.",
      en: "REST API for bank accounts with create, list, balance, deposit and withdraw operations. Includes input validation, business rules, centralized error handling and tests for the service and controller layers."
    }
  },
  {
    name: "Help Desk Pro",
    repo: "https://github.com/evfernandes-dev/helpdesk-pro",
    cat: "backend",
    featured: true,
    featuredRank: 5,
    demo: "",
    docs: "",
    tech: ["Java 21", "Spring Boot", "MySQL", "Docker", "JUnit"],
    desc: {
      pt: "Sistema de gestão de chamados de help desk: API REST em Java 21 com Spring Boot e MySQL, usando Maven, JUnit, Mockito e ambiente Docker.",
      en: "Help desk ticket management system: REST API built with Java 21, Spring Boot and MySQL, using Maven, JUnit, Mockito and a Docker environment."
    }
  },
  {
    name: "IDEON",
    repo: "https://github.com/evfernandes-dev/IDEON",
    cat: "ai",
    featured: true,
    featuredRank: 6,
    docs: "https://github.com/evfernandes-dev/IDEON/commit/f427b69d1c1ef151e5203017b92b8ba7915b274f",
    tech: ["Python", "Flask", "SQLite", "TypeScript"],
    desc: {
      pt: "Projeto em equipe para criar atividades com IA. Desenvolvi o MVP em Flask, " +
        "com validação de questões e testes de permissões e pontuação.",
      en: "Our hackathon team built a platform for AI-assisted quizzes. I developed " +
        "the Flask MVP with question validation and tests for permissions and XP."
    }
  },
  {
    name: "Shopee Afiliados · n8n",
    repo: "https://github.com/evfernandes-dev/shopee-afiliados-n8n",
    cat: "automation",
    featured: false,
    tech: ["n8n", "REST API", "GraphQL", "Telegram", "Docker"],
    desc: {
      pt: "Workflow no n8n que consulta a API de afiliados da Shopee, filtra acessórios de eletrônicos, remove duplicatas e publica ofertas no Telegram a cada 30 minutos.",
      en: "n8n workflow that queries the Shopee Affiliate API, filters electronics accessories, removes duplicates and publishes offers to Telegram every 30 minutes."
    }
  },
  {
    name: "Alerta Dólar · n8n",
    repo: "https://github.com/evfernandes-dev/n8n-alerta-dolar",
    cat: "automation",
    featured: false,
    tech: ["n8n", "Webhook", "Google Sheets", "Gmail"],
    desc: {
      pt: "Workflow n8n acionado por webhook que consulta a cotação USD/BRL, avalia o valor em um nó Switch e registra no Google Sheets ou envia alerta por Gmail.",
      en: "Webhook-triggered n8n workflow that fetches the USD/BRL exchange rate, evaluates it in a Switch node and either logs it to Google Sheets or sends a Gmail alert."
    }
  },
  {
    name: "Calculadora de Valproato",
    repo: "https://github.com/evfernandes-dev/calculadora-valproato",
    cat: "python",
    featured: false,
    tech: ["Python", "CustomTkinter"],
    desc: {
      pt: "Aplicativo desktop em Python/CustomTkinter que planeja a dispensação de valproato em farmácia pública, calculando mês a mês as caixas fechadas e o saldo restante.",
      en: "Python/CustomTkinter desktop app that plans valproate dispensing at a public pharmacy, calculating sealed boxes and the remaining balance month by month."
    }
  },
  {
    name: "Tradutor de Documentos",
    repo: "https://github.com/evfernandes-dev/tradutor-documentos",
    cat: "python",
    featured: false,
    tech: ["Python", "PDF", "DOCX"],
    desc: {
      pt: "Aplicativo desktop em Python para traduzir arquivos TXT, PDF, DOCX, ODT e RTF, com escolha de idiomas, salvamento do resultado e histórico local.",
      en: "Python desktop app for translating TXT, PDF, DOCX, ODT and RTF files, with language selection, saving and local translation history."
    }
  },
  {
    name: "Analisador de Senhas",
    repo: "https://github.com/evfernandes-dev/automatic-senha",
    cat: "python",
    featured: false,
    tech: ["Python", "Security", "GUI"],
    desc: {
      pt: "Analisador e gerador de senhas em Python com interface gráfica escura: avaliação de força em tempo real, requisitos faltantes e sugestões de senhas fortes.",
      en: "Python password analyzer and generator with a dark GUI: real-time strength scoring, missing requirements and strong password suggestions."
    }
  },
  {
    name: "Conversor de Arquivos",
    repo: "https://github.com/evfernandes-dev/conversor-de-arquivo",
    cat: "python",
    featured: false,
    tech: ["Python", "Excel", "CSV", "JSON"],
    desc: {
      pt: "Aplicativo desktop em Python para converter Excel, CSV, JSON e TSV, com interface gráfica, escolha de destino e tratamento de erros.",
      en: "Python desktop app to convert Excel, CSV, JSON and TSV files, with a GUI, output selection and error handling."
    }
  }
];
