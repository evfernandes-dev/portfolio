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
      about: "Sou o Emanuel Vitor, estudante de ADS em Recife focado em AI Engineering e back-end. Construo agentes com LLM, avalio modelos em experimentos reproduzíveis e desenvolvo APIs em Java e Python.",
      skills: "Minha stack une desenvolvimento de software e IA aplicada: Python, Java, Spring Boot, Spring Data JPA, FastAPI, MySQL, PostgreSQL e SQLite. Em IA, uso LLMs locais via Ollama e Groq, RAG com embeddings, tool calling e avaliação de LLMs, sempre com validação em código e testes automatizados.",
      projects: "Destaco o Estoque IA (agente com tool calling e RAG), o Hanoi AI Lab e o Cube Eval (avaliação de LLMs), a Digital Banking API, o Assistente Financeiro e o Help Desk Pro.",
      ai: "Em IA: Estoque IA (tool calling validado em código, RAG e grounding), Hanoi AI Lab e Cube Eval (experimentos com controles e resultados publicados) e Assistente Financeiro (Whisper + LLM via Groq com FastAPI).",
      internship: "Sim! Busco estágio em AI Engineering ou back-end. Se tiver uma oportunidade, me chama em emanuelvitorfn7@gmail.com ou pelo LinkedIn.",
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
      about: "I am Emanuel Vitor, a Systems Analysis and Development student in Recife focused on AI Engineering and back-end. I build LLM agents, evaluate models in reproducible experiments and develop Java and Python APIs.",
      skills: "My stack combines software development and applied AI: Python, Java, Spring Boot, Spring Data JPA, FastAPI, MySQL, PostgreSQL and SQLite. On the AI side, I use local LLMs via Ollama and Groq, RAG with embeddings, tool calling and LLM evaluation, always with code validation and automated tests.",
      projects: "Highlights: Estoque IA (agent with tool calling and RAG), Hanoi AI Lab and Cube Eval (LLM evaluation), Digital Banking API, the Finance Assistant and Help Desk Pro.",
      ai: "On AI: Estoque IA (code-validated tool calling, RAG and grounding), Hanoi AI Lab and Cube Eval (controlled experiments with published results) and the Finance Assistant (Whisper + LLM via Groq with FastAPI).",
      internship: "Yes! I am looking for an AI Engineering or back-end internship. If you have an opening, reach me at emanuelvitorfn7@gmail.com or on LinkedIn.",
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
    name: "Estoque IA",
    repo: "https://github.com/evfernandes-dev/estoque-ia",
    cat: "ai",
    featured: true,
    featuredRank: 1,
    demo: "",
    docs: "",
    tech: ["Python", "Ollama", "Tool calling", "RAG", "SQLite"],
    desc: {
      pt: "Agente local que responde sobre o estoque de uma farmácia fictícia. O modelo nunca escreve SQL: o código valida os argumentos, o banco abre em somente leitura e há checagem de grounding. 164 testes e CI.",
      en: "Local agent that answers questions about a fictional pharmacy stock. The model never writes SQL: code validates arguments, the database opens read-only and answers are grounding-checked. 164 tests and CI."
    }
  },
  {
    name: "Hanoi AI Lab",
    repo: "https://github.com/evfernandes-dev/hanoi-eval",
    cat: "ai",
    featured: true,
    featuredRank: 2,
    demo: "",
    docs: "",
    tech: ["Python", "LLM evaluation", "RAG", "MySQL"],
    desc: {
      pt: "Experimento controlado sobre um LLM pequeno resolvendo a Torre de Hanói, com e sem RAG: pré-registro, grupos de controle e validador determinístico. Resultado negativo publicado. 210 testes.",
      en: "Controlled experiment on a small LLM solving the Tower of Hanoi with and without RAG: pre-registration, control groups and a deterministic validator. Negative result published. 210 tests."
    }
  },
  {
    name: "Cube Eval",
    repo: "https://github.com/evfernandes-dev/cube-eval",
    cat: "ai",
    featured: true,
    featuredRank: 3,
    demo: "",
    docs: "",
    tech: ["Python", "Ollama", "Benchmark", "RAG"],
    desc: {
      pt: "Benchmark reproduzível: exemplos recuperados ajudam o Qwen2.5 3B a resolver um cubo 2x2? 120 partidas versionadas em JSONL, com baselines, análise do viés de resposta do modelo e CI.",
      en: "Reproducible benchmark: do retrieved examples help Qwen2.5 3B solve a 2x2 cube? 120 games versioned as JSONL, with baselines, an analysis of the model's answer bias and CI."
    }
  },
  {
    name: "Digital Banking API",
    repo: "https://github.com/evfernandes-dev/digital-banking-api",
    cat: "backend",
    featured: true,
    featuredRank: 4,
    demo: "",
    docs: "",
    tech: ["Java", "Spring Boot", "MySQL", "Flyway", "Testcontainers"],
    desc: {
      pt: "API bancária com transferência sem deadlock (locks em ordem de id), extrato imutável, migrações Flyway e testes de concorrência em MySQL real. 33 testes e CI.",
      en: "Banking API with deadlock-free transfers (locks in id order), an append-only statement, Flyway migrations and concurrency tests on real MySQL. 33 tests and CI."
    }
  },
  {
    name: "Assistente Financeiro",
    repo: "https://github.com/evfernandes-dev/assistente-financeiro",
    cat: "ai",
    featured: true,
    featuredRank: 5,
    demo: "",
    docs: "",
    tech: ["Python", "FastAPI", "Groq", "Whisper", "PostgreSQL"],
    desc: {
      pt: "Bot de Telegram que registra gastos por texto ou voz: transcrição com Whisper, extração do lançamento por LLM, validação em código e PostgreSQL, atrás de um webhook FastAPI.",
      en: "Telegram bot that records expenses from text or voice: Whisper transcription, LLM entry extraction, code validation and PostgreSQL behind a FastAPI webhook."
    }
  },
  {
    name: "Help Desk Pro",
    repo: "https://github.com/evfernandes-dev/helpdesk-pro",
    cat: "backend",
    featured: true,
    featuredRank: 6,
    demo: "",
    docs: "",
    tech: ["Java 21", "Spring Security", "MySQL", "OpenAPI", "Docker"],
    desc: {
      pt: "API de chamados com perfis USER e ADMIN, DTOs, paginação, Swagger UI e startup que recusa senha fraca. 27 testes e CI.",
      en: "Ticket API with USER and ADMIN roles, DTOs, pagination, Swagger UI and a startup that refuses weak passwords. 27 tests and CI."
    }
  },
  {
    name: "Validador de WhatsApp",
    repo: "https://github.com/evfernandes-dev/validador-parabola",
    cat: "backend",
    featured: false,
    tech: ["Go", "SQLite", "REST API", "Docker"],
    desc: {
      pt: "API HTTP em Go que consulta se um telefone tem conta no WhatsApp, um número por requisição, sem enviar mensagens, com testes e Docker.",
      en: "Go HTTP API that checks whether a phone number has a WhatsApp account, one number per request, without sending messages, with tests and Docker."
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
    name: "IDEON",
    repo: "https://github.com/gabrielalveslopes/IDEON",
    cat: "ai",
    featured: false,
    tech: ["TypeScript", "Web app", "AI", "Hackathon"],
    desc: {
      pt: "Projeto de equipe em hackathon: plataforma educacional gamificada em que professores transformam materiais em atividades com IA e alunos acompanham a evolução. O MVP inclui check-in privado de saúde mental.",
      en: "Hackathon team project: a gamified education platform where teachers turn learning materials into AI-assisted activities while students track their progress. The MVP includes a private mental health check-in."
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
    name: "Email Organizer",
    repo: "https://github.com/evfernandes-dev/n8n-email-organizer",
    cat: "automation",
    featured: false,
    tech: ["Python", "n8n", "JavaScript"],
    desc: {
      pt: "Automação com Python, JavaScript e n8n que classifica e-mails por assunto e conteúdo em Finanças, Suporte, Vendas e Outros, sem depender de APIs pagas.",
      en: "Automation built with Python, JavaScript and n8n that classifies emails by subject and content into Finance, Support, Sales and Other, without paid APIs."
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
    name: "F1 Neural Predictor",
    repo: "https://github.com/evfernandes-dev/f1-neural-predictor",
    cat: "ai",
    featured: false,
    tech: ["Python", "Pandas", "Neural Network", "OpenF1"],
    desc: {
      pt: "Painel interativo em Python que estima a probabilidade de vitória de pilotos de Fórmula 1 com dados da API OpenF1, Pandas e uma rede neural.",
      en: "Interactive Python dashboard that estimates Formula 1 drivers' win probability using OpenF1 API data, Pandas and a neural network."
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
    name: "Loja Virtual",
    repo: "https://github.com/evfernandes-dev/online_store",
    cat: "python",
    featured: false,
    tech: ["Python", "OOP", "GUI"],
    desc: {
      pt: "Aplicação desktop de loja virtual em Python focada em POO: produtos físicos e digitais, carrinho, frete por estratégia, controle de estoque e recibo em .txt.",
      en: "Python desktop online store focused on OOP: physical and digital products, shopping cart, strategy-based shipping, stock control and a .txt receipt."
    }
  },
  {
    name: "Sistema Bancário",
    repo: "https://github.com/evfernandes-dev/SistemaBancario",
    cat: "backend",
    featured: false,
    tech: ["Java", "OOP", "Console"],
    desc: {
      pt: "Sistema bancário em Java puro para praticar POO: contas, depósitos, saques e transferências via console, sem frameworks.",
      en: "Pure Java banking system to practice OOP: accounts, deposits, withdrawals and transfers via console, with no frameworks."
    }
  },
  {
    name: "PyMind",
    repo: "https://github.com/evfernandes-dev/PyMind-dio",
    cat: "ai",
    featured: false,
    tech: ["Python", "Flask", "AI"],
    desc: {
      pt: "Caderno inteligente de Python back-end: aprendizagem ativa com IA, curadoria de fontes e engenharia de prompts, servido com Flask.",
      en: "Smart Python back-end notebook: active learning with AI, source curation and prompt engineering, served with Flask."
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
