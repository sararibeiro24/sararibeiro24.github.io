import { useEffect, useMemo, useState } from "react";
import {
  ACTIVITIES,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROJECTS,
  SKILLS,
  VOLUNTEER,
} from "./constants";
import { LocaleContext } from "./locale-context";

const translations = {
  en: {
    navLabel: "Main navigation",
    languageLabel: "Language",
    build: "Build",
    education: "Education",
    projects: "Projects",
    experience: "Experience",
    activities: "Activities",
    skills: "Skills",
    contact: "Contact",
    heroIntro: "MSc student at FEUP with a particular interest in networks, distributed systems, and low-level code. Looking for new opportunities.",
    buildTitle: "IT'S ABOUT TIME WE MET",
    buildDescription: "MSc student in Informatics and Computing Engineering at FEUP, University of Porto. I'm drawn to the parts of a system nobody sees, the layers underneath that make everything else feel simple. I like building them carefully and understanding how they fit together, from networks to low-level code.",
    educationTitle: "Education",
    projectsTitle: "Projects",
    projectsHint: "click any project to view details",
    experienceTitle: "Experience",
    activitiesTitle: "Activities",
    activitiesHint: "click any activity to view details",
    skillsTitle: "Technical skills",
    languagesTitle: "Languages",
    volunteeringTitle: "Volunteering",
    contactTitle: "What's next?",
    tagline: "Get in touch!",
    close: "Close modal",
    viewProject: "View Project",
    source: "Source",
    thisWeek: "This week",
    last7Days: "Last 7 days on GitHub",
    commits: "commits, incl. private",
    loadError: "Could not load commits",
    githubProfile: "View GitHub profile",
    downloadCV: "Download CV",
    curriculumVitae: "Curriculum Vitae • PDF",
    vibingPaused: "Paused",
    vibingPlaying: "Playing",
    vibingTitle: "Vibing with Sara",
    vibingAudioPause: "Pause ambient audio",
    vibingAudioPlay: "Play ambient audio",
    aiButton: "Ask AI",
    aiTitle: "Ask Pipo about Sara",
    aiWelcome: "Hi! I'm Pipo, Sara's AI assistant. Ask me about her experience, projects or skills.",
    aiSubtitle: "AI assistant",
    aiSuggestions: ["What has Sara worked on?", "Which languages does she know?", "How can I contact her?"],
    aiPlaceholder: "Type a question...",
    aiSend: "Send",
    aiThinking: "Thinking...",
    aiError: "Sorry, the assistant is unavailable right now. Try again later.",
    aiRateLimit: "You've reached the question limit. Please try again later (within 30 minutes).",  
    aiRemaining: "Questions available",
  },
    pt: {
    navLabel: "Navegação principal",
    languageLabel: "Idioma",
    build: "Build",
    education: "Educação",
    projects: "Projetos",
    experience: "Experiência",
    activities: "Atividades",
    skills: "Competências",
    contact: "Contacto",
    heroIntro: "Estudante de Mestrado na FEUP, com especial interesse em redes, sistemas distribuídos e programação de baixo nível. À procura de novas oportunidades.",
    buildTitle: "JÁ ERA TEMPO DE NOS CONHECERMOS",
    buildDescription: "Estudante de Mestrado em Engenharia Informática e Computação na FEUP, Universidade do Porto. Atraem-me as partes de um sistema que ninguém vê, as camadas por baixo que fazem tudo o resto parecer simples. Gosto de as construir com cuidado e perceber como encaixam umas nas outras, das redes à programação de baixo nível.",
    educationTitle: "Educação",
    projectsTitle: "Projetos",
    projectsHint: "clica num projeto para veres os detalhes",
    experienceTitle: "Experiência",
    activitiesTitle: "Atividades",
    activitiesHint: "clica numa atividade para veres os detalhes",
    skillsTitle: "Competências técnicas",
    languagesTitle: "Idiomas",
    volunteeringTitle: "Voluntariado",
    contactTitle: "O que se segue?",
    tagline: "Entra em contacto!",
    close: "Fechar janela",
    viewProject: "Ver projeto",
    source: "Código",
    thisWeek: "Esta semana",
    last7Days: "Últimos 7 dias no GitHub",
    commits: "commits, incluindo privados",
    loadError: "Não foi possível carregar os commits",
    githubProfile: "Ver perfil do GitHub",
    downloadCV: "Descarregar CV",
    curriculumVitae: "Curriculum Vitae • PDF",
    vibingPaused: "Em pausa",
    vibingPlaying: "A tocar",
    vibingTitle: "Vibing com a Sara",
    vibingAudioPause: "Pausar áudio ambiente",
    vibingAudioPlay: "Tocar áudio ambiente",
    aiButton: "Perguntar à IA",
    aiTitle: "Pergunta ao Pipo sobre a Sara",
    aiWelcome: "Olá! Sou o Pipo, o assistente de IA da Sara. Pergunta-me sobre a experiência, os projetos ou as competências dela.",
    aiSubtitle: "Assistente de IA",
    aiSuggestions: ["Em que é que a Sara já trabalhou?", "Que linguagens é que ela domina?", "Como posso contactá-la?"],
    aiPlaceholder: "Escreve uma pergunta...",
    aiSend: "Enviar",
    aiThinking: "A pensar...",
    aiError: "Desculpa, o assistente não está disponível de momento. Tenta mais tarde.",
    aiRateLimit: "Atingiste o limite de perguntas. Tenta novamente mais tarde (no máximo, daqui a 30 minutos).",
    aiRemaining: "Perguntas disponíveis",
  },
};

const portugueseContent = {
  experience: [
    {
      role: "Monitora (Teaching Assistant)",
      org: "Faculdade de Engenharia, Universidade do Porto",
      when: "Set 2026 — Presente",
      points: [
        "Supervisão de equipas de estudantes de 1.º ano desde a semana de orientação até aos projetos semestrais, com acompanhamento contínuo nas aulas e revisões de projeto.",
        "Apoio à integração académica dos estudantes, promovendo boas práticas de engenharia em trabalho em equipa, comunicação e gestão de tempo.",
      ],
    },
    {
      role: "Bolseira de Iniciação à Investigação (BII)",
      org: "INEGI",
      when: "Out 2025 — Jun 2026",
      points: [
        "Desenvolvimento de relatórios em Power BI, com um relatório financeiro como projeto principal: preparação e compreensão de dados de Excel armazenados numa base de dados, e row-level security (RLS).",
      ],
    },
    {
      role: "Estagiária de Software XR",
      org: "INESC TEC",
      when: "Verão de 2025",
      points: [
        "Extensão de uma plataforma industrial de formação XR usando Unity (C#), implementando a importação e conversão de modelos CAD através de scripts em Python, leitura integrada de documentos PDF e melhorias de interface. Planeamento, implementação e teste independente das funcionalidades atribuídas.",
      ],
    },
    {
      role: "Assistente de Loja",
      org: "Pans & Company",
      when: "Jun 2024 — Jul 2025",
      points: [
        "Atendimento ao cliente e preparação de alimentos sob padrões de qualidade e segurança, em paralelo com estudos a tempo inteiro.",
      ],
    },
  ],
  education: [
    {
      name: "Licenciatura em Engenharia Informática e Computação",
      where: "Faculdade de Engenharia, Universidade do Porto",
      when: "Set 2023 — Jun 2026",
      text: "Concluída nos 3 anos previstos, focada nos fundamentos do desenvolvimento de software e sistemas de computação.",
    },
    {
      name: "Mestrado em Engenharia Informática e Computação",
      where: "Faculdade de Engenharia, Universidade do Porto",
      when: "Set 2026 — Presente",
      text: "Interesses em redes de computadores, sistemas, programação de baixo nível e tecnologias imersivas.",
    },
  ],
  projects: [
    {
      role: "Portfólio Pessoal",
      org: "React & Cloudflare Workers",
      description: "Portfólio pessoal bilingue construído com React e Tailwind CSS, incluindo um assistente de IA próprio com Cloudflare Worker e Gemini API.",
      points: [
        "Desenho e implementação de uma interface minimalista, responsiva e bilingue (EN/PT) com React, Vite e Tailwind CSS.",
        "Integração de um assistente de IA através de uma Cloudflare Worker como proxy seguro para a Gemini API, alimentado automaticamente por um cv.json gerado no build.",
        "Automatização da recolha de estatísticas de contribuições do GitHub e deploy contínuo para o GitHub Pages via GitHub Actions.",
      ],
    },
    {
      role: "Serial Link Layer Protocol",
      org: "C",
      description: "Protocolo fiável de camada de ligação implementado em C sobre uma interface série (RS-232), suportando delimitação de tramas, byte stuffing e controlo de erros Stop-and-Wait ARQ para transferência de ficheiros.",
      points: [
        "Desenho e implementação de um protocolo fiável de Camada de Ligação de Dados sobre comunicação série RS-232 em C para transmissão de dados entre dois sistemas.",
        "Engenharia de sincronização de tramas, byte stuffing/destuffing para transparência de dados e deteção de erros usando checksums BCC.",
        "Implementação de controlo de fluxo e mecanismos de recuperação de erros via Stop-and-Wait ARQ com gestão de timeouts, confirmações (RR) e rejeições (REJ).",
        "Construção de uma camada de aplicação superior para transferir ficheiros de tamanho arbitrário de forma fiável, avaliando débito e eficiência de transmissão sob condições simuladas de canal com ruído.",
      ],
      info: "https://github.com/sararibeiro24/Y3S1-COMPUTER_NETWORKS",
    },
    {
      role: "Distributed Chat Application",
      org: "Java",
      description: "Chatroom distribuída, escalável e multithread desenvolvida em Java utilizando programação com sockets, suportando salas concorrentes, presença de utilizadores, mensagens sincronizadas e uma sala de IA com Ollama.",
      points: [
        "Desenvolvimento de um sistema de chatroom distribuído e tolerante a falhas em Java, utilizando sockets TCP/UDP para comunicação cliente-servidor em tempo real.",
        "Engenharia de controlos de concorrência e estruturas de dados thread-safe para gerir sessões concorrentes de utilizadores e eliminar condições de corrida.",
        "Implementação das funcionalidades essenciais de mensagens: salas multicanal, mensagens privadas e de difusão (broadcast), registo de utilizadores, monitorização ativa de presença e uma sala de IA com Ollama para responder a perguntas dos utilizadores.",
        "Desenho de coordenação de estado distribuído para garantir consistência de mensagens e recuperação elegante durante desconexões de clientes ou falhas de rede.",
      ],
      info: "https://github.com/sararibeiro24/Y3S2-PARALLEL_DISTRIBUTED_COMPUTING/tree/main/assign2",
    },
    {
      role: "Compiladores",
      org: "Java & JVM Bytecode",
      description: "Compilador completo para a linguagem Java-- escrito com JavaCC, com construção de AST, verificação semântica de tipos e geração otimizada de bytecode da JVM via Jasmin.",
      points: [
        "Construção de um front-end completo de compilador usando JavaCC para análise léxica e sintática, processando código Java-- numa Árvore de Sintaxe Abstrata (AST) com recuperação de erros.",
        "Engenharia de rotinas de análise semântica: criação de tabela de símbolos, verificação de tipos, resolução de métodos e verificação de inicialização de variáveis.",
        "Implementação de geração de bytecode da JVM usando o formato assembler Jasmin, manipulando fluxo de controlo, expressões, arrays e invocações de métodos.",
        "Aplicação de otimizações de compilação, incluindo alocação de registos via análise de liveness de variáveis e coloração de grafos, bem como eliminação de código morto.",
      ],
      info: "https://github.com/sararibeiro24/Y3S2-COMPILERS",
    },
    {
      role: "GameVerse",
      org: "Full-Stack",
      description: "Plataforma web full-stack orientada a base de dados para exploração de videojogos e discussões comunitárias, construída com PostgreSQL, APIs de backend e design responsivo.",
      points: [
        "Arquitetura e implementação de uma base de dados relacional em PostgreSQL com esquemas normalizados (3NF), índices, transações, triggers e stored procedures.",
        "Desenvolvimento de funcionalidades full-stack, incluindo autenticação de utilizadores, bibliotecas de jogos personalizadas, reviews, ratings e fóruns de discussão em tópicos.",
        "Integração de controlo de acessos baseado em funções (RBAC), suportando permissões distintas para utilizadores, moderadores e administradores.",
        "Reforço da segurança da aplicação contra vulnerabilidades web comuns: injeção de SQL, Cross-Site Scripting (XSS) e Cross-Site Request Forgery (CSRF).",
      ],
      info: "https://github.com/sararibeiro24/Y3S1-DATABASE_WEB_APPLICATIONS_LABORATORY",
    },
  ],
  activities: [
    {
      org: "BEST Porto",
      role: "Topic Intern - EBEC’27",
      when: "Nov 2026 — Presente",
      description: "Apoio na preparação, definição de tópicos e execução de Case Study, Innovative Design e Hackathon.",
      points: [
        "Participar em sessões de brainstorming e reuniões de testes para definir os desafios.",
        "Apoiar na seleção e definição dos tópicos de Case Study, Innovative Design e Hackathon.",
        "Colaborar com os Topic Responsibles na preparação dos guiões (briefs) e apresentações aos participantes.",
        "Dar apoio aos organizadores e participantes durante a competição.",
      ],
    },
    {
      org: "BEST Porto",
      role: "IT Responsible - SciTeCh 26",
      when: "Ago 2026 — Out 2026",
      description: "Responsável pelo desenvolvimento e manutenção de IT da SciTeCh.",
      info: "https://scitech.bestporto.org/",
      linkLabel: "Ver Website",
      points: [
        "Manter e atualizar o website da SciTeCh.",
        "Desenvolver novas funcionalidades para a Competition App.",
        "Apoiar na preparação de sessões de formação de IT.",
        "Dar suporte aos tópicos técnicos durante a Hackathon.",
      ],
    },
  ],
  skills: [
    { label: "Linguagens de Programação", items: ["C", "C++", "Java", "C#", "JavaScript", "Python", "PHP", "SQL"] },
    { label: "Desenvolvimento Web", items: ["HTML", "CSS", "React", "Node.js", "Laravel"] },
    { label: "Bases de Dados", items: ["PostgreSQL", "SQLite"] },
    { label: "Ferramentas & Sistemas", items: ["Git", "Linux", "Bash", "Docker", "Wireshark", "VirtualBox", "Vite"] },
    { label: "Outras Tecnologias", items: ["Unity (XR)", "Flutter", "Power BI", "Figma", "Ollama"] },
  ],
  languages: [
    { ...LANGUAGES[0], name: "Português", level: "Nativo" },
    { ...LANGUAGES[1], name: "Inglês" },
  ],
  volunteering: [
    {
      org: "FEUP Buddies",
      role: "Mentora Académica",
      when: "Set 2024 — Jun 2026",
      text: "Apoio a estudantes Erasmus a adaptarem-se à vida universitária e a integrarem-se na comunidade da FEUP.",
    },
    {
      org: "Apoio Comunitário",
      role: "Voluntária",
      text: "\"Banco Alimentar\", limpezas de praias, apoio a pessoas sem-abrigo.",
    },
  ],
};

export function LocaleProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      const saved = window.localStorage.getItem("portfolio-language");
      if (saved === "en" || saved === "pt") return saved;
      return "pt";
    } catch (error) {
      console.error("Unable to read the saved language preference.", error);
      return "pt";
    }
  });

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem("portfolio-language", language);
    } catch (error) {
      console.error("Unable to save the language preference.", error);
    }
  }, [language]);

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: translations[language],
    content: language === "pt"
      ? portugueseContent
      : {
        experience: EXPERIENCE,
        education: EDUCATION,
        projects: PROJECTS,
        activities: ACTIVITIES,
        skills: SKILLS,
        languages: LANGUAGES,
        volunteering: VOLUNTEER,
      },
  }), [language]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
