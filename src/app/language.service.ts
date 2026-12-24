import { Injectable, signal } from '@angular/core';

export type Language = 'pt-BR' | 'en';

type TranslationSet = Record<string, string>;

const translations: Record<Language, TranslationSet> = {
  'pt-BR': {
    'nav.blog': 'Blog',
    'nav.contact': 'Contato',
    'nav.mainNavigation': 'Navegação principal',
    'nav.home': 'Início',
    'nav.toggleMenu': 'Alternar menu de navegação',
    'nav.languageSelector': 'Seletor de idioma',
    'nav.switchToPortuguese': 'Mudar para português',
    'nav.switchToEnglish': 'Mudar para inglês',
    'theme.switchToLight': 'Mudar para o tema claro',
    'theme.switchToDark': 'Mudar para o tema escuro',
    'home.intro': 'Olá, eu sou o João Vitor Soares',
    'home.headline': 'Construo e evoluo os sistemas .NET de que as empresas dependem.',
    'home.description': 'Sou engenheiro de software backend em Belo Horizonte, especializado em C#, ASP.NET Core e SQL Server. Desde 2021 entrego funcionalidades, resolvo problemas em produção e modernizo aplicações corporativas legadas sem parar a operação. Aqui você encontra minha trajetória e, no blog, o que venho aprendendo pelo caminho.',
    'home.workTogether': 'Vamos trabalhar juntos',
    'home.viewCv': 'Ver currículo',
    'home.coreTechnologies': 'Tecnologias principais',
    'home.experience': 'Experiência',
    'home.experienceTitle': 'Da infraestrutura à engenharia backend, evoluindo sistemas corporativos ao longo do tempo.',
    'home.experienceIntro': 'Experiência prática em backend, manutenção, modernização e evolução de sistemas essenciais para o negócio.',
    'home.experience.showMore': 'Mostrar mais experiências',
    'home.experience.showLess': 'Mostrar menos experiências',
    'home.current': 'Atual',
    'home.relevantTechnologies': 'Tecnologias relevantes',
    'home.credentials': 'Formação e certificações',
    'home.credentialsTitle': 'Base técnica construída ao longo da trajetória.',
    'home.education': 'Formação',
    'home.certifications': 'Certificações',
    'home.experience.location': 'Belo Horizonte, Brasil · Híbrido',
    'home.experience.ambipar.period': 'Mar. de 2026 - Atual',
    'home.experience.tecla.period': 'Ago. de 2025 - Mar. de 2026',
    'home.experience.planner.period': 'Nov. de 2021 - Ago. de 2025',
    'home.experience.ambipar.role': '.NET Developer',
    'home.experience.ambipar.description': 'Desenvolvimento e manutenção de aplicações empresariais em .NET, com foco em backend utilizando C#, ASP.NET e SQL Server. Atuação no desenvolvimento de novas funcionalidades, resolução de problemas em produção, integrações com banco de dados, melhorias de performance e modernização gradual de sistemas existentes. Foco em estabilidade, manutenibilidade e evolução contínua de sistemas internos críticos para o negócio.',
    'home.experience.tecla.role': '.NET Developer',
    'home.experience.tecla.description': 'Atuação em ambiente de consultoria, contribuindo para o desenvolvimento e manutenção de aplicações .NET de um cliente enterprise de longo prazo. Foco principalmente em desenvolvimento backend com C#, ASP.NET e SQL Server, trabalhando na evolução de funcionalidades, manutenção de sistemas legados, suporte à produção e resolução de demandas técnicas do dia a dia. Contribuição para a confiabilidade e evolução contínua das aplicações, adaptando soluções às necessidades do negócio e a um ambiente enterprise já estabelecido.',
    'home.experience.planner.location': 'Minas Gerais, Brasil · Presencial',
    'home.experience.planner.role': 'Full Stack Developer / IT Support',
    'home.experience.planner.description': 'Atuação inicial em suporte de TI, com atendimento a usuários, manutenção de estações de trabalho, troubleshooting de rede, administração de servidores e suporte à infraestrutura interna. Ao longo da experiência, transição progressiva para o desenvolvimento de software, mantendo atividades de suporte e infraestrutura quando necessário. Atuação principalmente com C# e .NET na manutenção, evolução e modernização de sistemas empresariais legados com ASP.NET MVC, ASP.NET WebForms e Windows Forms, incluindo novas funcionalidades, melhorias de interface, otimização de performance, automação de processos internos e evolução das camadas de acesso a dados com SQL Server, Entity Framework e ADO.NET.',
    'home.experience.support': 'Suporte técnico',
    'home.experience.infrastructure': 'Infraestrutura',
    'home.experience.networking': 'Redes',
    'home.experience.serverAdministration': 'Administração de servidores',
    'home.education.puc.title': 'Pós-graduação em Engenharia de Software',
    'home.education.unicesumar.title': 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    'home.education.puc.period': 'Nov. de 2024 - Mai. de 2026',
    'home.education.unicesumar.period': 'Out. de 2020 - Jun. de 2023',
    'home.certifications.security': 'Emitido em nov. de 2025',
    'home.certifications.azure': 'Emitido em mar. de 2025',
    'home.certifications.efset': '62/100 · C1 Advanced',
    'services.eyebrow': 'O que eu faço',
    'services.title': 'Trabalho backend prático para produtos que precisam continuar avançando.',
    'services.backendTitle': 'Desenvolvimento backend',
    'services.backendDescription': 'Construção de aplicações e APIs confiáveis e fáceis de manter, com C# e ASP.NET Core.',
    'services.modernizationTitle': 'Modernização de sistemas legados',
    'services.modernizationDescription': 'Evolução de aplicações existentes sem perder de vista a estabilidade e a manutenção.',
    'services.integrationsTitle': 'APIs e integrações',
    'services.integrationsDescription': 'Desenho de APIs REST e integrações entre sistemas e serviços.',
    'blog.eyebrow': 'Blog',
    'blog.title': 'Notas de engenharia .NET.',
    'blog.intro': 'Aprendizados práticos sobre backend, modernização de sistemas legados, APIs e acesso a dados, vindos do dia a dia com aplicações corporativas.',
    'blog.filterByTopic': 'Filtrar por assunto',
    'blog.allTopics': 'Todos',
    'blog.topics': 'Assuntos',
    'blog.minRead': 'min de leitura',
    'blog.empty': 'Nenhum artigo encontrado para este assunto.',
    'blog.backToBlog': 'Voltar para o blog',
    'blog.copy': 'Copiar',
    'blog.copied': 'Copiado',
    'blog.writtenBy': 'Escrito por',
    'blog.authorBio': 'Engenheiro de software focado em backend, modernização e manutenção de sistemas corporativos de longo prazo.',
    'blog.moreArticles': 'Mais artigos',
    'blog.previous': 'Anterior',
    'blog.next': 'Próximo',
    'blog.notFound': 'Artigo não encontrado.',
    'blog.latestEyebrow': 'Escrita recente',
    'blog.latestTitle': 'Notas do dia a dia no backend.',
    'blog.viewAll': 'Ver todos os artigos',
    'contact.eyebrow': 'Contato',
    'contact.title': 'Vamos trabalhar juntos.',
    'contact.description': 'Você tem um projeto, uma oportunidade ou quer simplesmente entrar em contato?',
    'footer.linkedin': 'LinkedIn de João Vitor Soares',
    'footer.github': 'GitHub de João Vitor Soares'
  },
  en: {
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.mainNavigation': 'Main navigation',
    'nav.home': 'Home',
    'nav.toggleMenu': 'Toggle navigation menu',
    'nav.languageSelector': 'Language selector',
    'nav.switchToPortuguese': 'Switch to Portuguese',
    'nav.switchToEnglish': 'Switch to English',
    'theme.switchToLight': 'Switch to light theme',
    'theme.switchToDark': 'Switch to dark theme',
    'home.intro': "Hi, I'm João Vitor Soares",
    'home.headline': 'I build and evolve the .NET systems businesses depend on.',
    'home.description': "I'm a backend software engineer based in Belo Horizonte, Brazil, specializing in C#, ASP.NET Core and SQL Server. Since 2021 I've been shipping features, fixing production issues and modernizing legacy enterprise applications without stopping the business. Here you'll find my experience and, on the blog, what I've been learning along the way.",
    'home.workTogether': "Let's work together",
    'home.viewCv': 'View CV',
    'home.coreTechnologies': 'Core technologies',
    'home.experience': 'Experience',
    'home.experienceTitle': 'From infrastructure to backend engineering, evolving enterprise systems over time.',
    'home.experienceIntro': 'Practical experience across backend development, maintenance, modernization, and the long-term evolution of business-critical systems.',
    'home.experience.showMore': 'Show more experiences',
    'home.experience.showLess': 'Show less experiences',
    'home.current': 'Current',
    'home.relevantTechnologies': 'Relevant technologies',
    'home.credentials': 'Education and certifications',
    'home.credentialsTitle': 'A technical foundation built over time.',
    'home.education': 'Education',
    'home.certifications': 'Certifications',
    'home.experience.location': 'Belo Horizonte, Brazil · Hybrid',
    'home.experience.ambipar.period': 'Mar 2026 - Present',
    'home.experience.tecla.period': 'Aug 2025 - Mar 2026',
    'home.experience.planner.period': 'Nov 2021 - Aug 2025',
    'home.experience.ambipar.role': '.NET Developer',
    'home.experience.ambipar.description': 'Developing and maintaining enterprise .NET applications, with a focus on backend systems using C#, ASP.NET and SQL Server. Working on new features, production issue resolution, database integrations, performance improvements and the gradual modernization of existing systems. Focused on stability, maintainability and the continuous evolution of internal systems that are critical to the business.',
    'home.experience.tecla.role': '.NET Developer',
    'home.experience.tecla.description': 'Worked in a consulting environment, contributing to the development and maintenance of .NET applications for a long-term enterprise client. Focused primarily on backend development with C#, ASP.NET and SQL Server, evolving features, maintaining legacy systems, supporting production and addressing day-to-day technical needs. Contributed to application reliability and continuous improvement while adapting solutions to business needs within an established enterprise environment.',
    'home.experience.planner.location': 'Minas Gerais, Brazil · On-site',
    'home.experience.planner.role': 'Full Stack Developer / IT Support',
    'home.experience.planner.description': 'Started in IT support, handling user assistance, workstation maintenance, network troubleshooting, server administration and internal infrastructure support. Over time, transitioned progressively into software development while continuing to support infrastructure when needed. Focused mainly on C# and .NET to maintain, evolve and modernize legacy enterprise systems built with ASP.NET MVC, ASP.NET WebForms and Windows Forms, contributing to new features, interface improvements, performance optimization, internal process automation and data-access layers using SQL Server, Entity Framework and ADO.NET.',
    'home.experience.support': 'Technical support',
    'home.experience.infrastructure': 'Infrastructure',
    'home.experience.networking': 'Networking',
    'home.experience.serverAdministration': 'Server administration',
    'home.education.puc.title': 'Postgraduate Degree in Software Engineering',
    'home.education.unicesumar.title': 'Associate Degree in Systems Analysis and Development',
    'home.education.puc.period': 'Nov 2024 - May 2026',
    'home.education.unicesumar.period': 'Oct 2020 - Jun 2023',
    'home.certifications.security': 'Issued Nov 2025',
    'home.certifications.azure': 'Issued Mar 2025',
    'home.certifications.efset': '62/100 · C1 Advanced',
    'services.eyebrow': 'What I do',
    'services.title': 'Practical backend work for products that need to keep moving.',
    'services.backendTitle': 'Backend Development',
    'services.backendDescription': 'Building reliable, maintainable applications and APIs with C# and ASP.NET Core.',
    'services.modernizationTitle': 'Legacy Modernization',
    'services.modernizationDescription': 'Improving existing applications while keeping stability and maintainability in view.',
    'services.integrationsTitle': 'APIs & Integrations',
    'services.integrationsDescription': 'Designing REST APIs and integrations between systems and services.',
    'blog.eyebrow': 'Blog',
    'blog.title': '.NET engineering notes.',
    'blog.intro': 'Practical lessons on backend development, legacy modernization, APIs and data access, drawn from day-to-day work on enterprise applications.',
    'blog.filterByTopic': 'Filter by topic',
    'blog.allTopics': 'All',
    'blog.topics': 'Topics',
    'blog.minRead': 'min read',
    'blog.empty': 'No articles found for this topic.',
    'blog.backToBlog': 'Back to blog',
    'blog.copy': 'Copy',
    'blog.copied': 'Copied',
    'blog.writtenBy': 'Written by',
    'blog.authorBio': 'Backend-focused software engineer working on modernization and the long-term maintenance of enterprise systems.',
    'blog.moreArticles': 'More articles',
    'blog.previous': 'Previous',
    'blog.next': 'Next',
    'blog.notFound': 'Article not found.',
    'blog.latestEyebrow': 'Recent writing',
    'blog.latestTitle': 'Notes from day-to-day backend work.',
    'blog.viewAll': 'View all articles',
    'contact.eyebrow': 'Contact',
    'contact.title': "Let's work together.",
    'contact.description': 'Have a project, an opportunity, or just want to get in touch?',
    'footer.linkedin': 'João Vitor Soares on LinkedIn',
    'footer.github': 'João Vitor Soares on GitHub'
  }
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly language = signal<Language>(this.getSavedLanguage());

  constructor() {
    this.applyLanguage(this.language());
  }

  t(key: string): string {
    return translations[this.language()][key] ?? key;
  }

  setLanguage(language: Language) {
    this.language.set(language);
    this.applyLanguage(language);
    localStorage.setItem('language', language);
  }

  private getSavedLanguage(): Language {
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage === 'pt-BR' || savedLanguage === 'en' ? savedLanguage : 'en';
  }

  private applyLanguage(language: Language) {
    document.documentElement.lang = language === 'pt-BR' ? 'pt-BR' : 'en';
  }
}
