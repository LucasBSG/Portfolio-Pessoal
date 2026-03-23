const navItems = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Contato", href: "#contato" },
];

const aboutHighlights = [
  {
    value: ".NET",
    label: "Foco em soluções escaláveis, resilientes e de alta disponibilidade.",
  },
  {
    value: "AWS + Azure",
    label: "Experiência com nuvem, pipelines e operação de ambientes produtivos.",
  },
  {
    value: "Kubernetes",
    label: "Containers, orquestração, Helm e workloads em EKS e ECS Fargate.",
  },
  {
    value: "Automação",
    label: "GitHub Actions com testes e segurança integrados ao fluxo de entrega.",
  },
];

const bodyPillars = [
  {
    title: "Apresentação profissional",
    text: "Área destinada à proposta de valor, ao posicionamento técnico e à apresentação inicial.",
  },
  {
    title: "Projetos em destaque",
    text: "Espaço para estudos de caso, stacks utilizadas e links para repositórios ou demos.",
  },
  {
    title: "Resultados e credibilidade",
    text: "Seção para experiência, impacto técnico, métricas e diferenciais profissionais.",
  },
];

const competencies = [
  "Desenvolvimento & Frameworks: .NET (C#), ASP.NET Core, Entity Framework.",
  "Cloud & Infraestrutura: AWS (EC2, VPC, ECS/Fargate, EKS, CloudWatch), Azure (Pipelines, Boards e Repos).",
  "Containers & Orquestração: Docker, Kubernetes (K8s), Helm.",
  "Persistência de dados com PostgreSQL e MySQL, Redis e InfluxDB para dados não estruturados.",
  "Implementação e gerenciamento de aplicações em clusters Kubernetes (EKS) e serviços serverless como AWS ECS/Fargate.",
  "Criação de fluxos de trabalho automatizados via GitHub Actions, integrando testes unitários, integrados e análise de segurança diretamente ao ciclo de entrega do software.",
];

const experiences = [
  {
    role: "Desenvolvedor de Software Júnior",
    company: "Spott",
    period: "dez/2024 a fev/2026",
    summary:
      "Atuação full stack no desenvolvimento de uma aplicação monolítica de CMS para o gerenciamento de usuários, clientes de frotas e carregadores de veículos elétricos.",
    highlights: [
      "Atuação no desenvolvimento front-end e back-end da aplicação principal da empresa.",
      "Desenvolvimento mobile com Expo, Next.js, React Native e TypeScript.",
      "Criação de APIs REST e integrações com o protocolo OCPP para monitoramento de estações de carregamento.",
      "Uso de Postman e Swagger para integrar dados dinâmicos com PostgreSQL e RabbitMQ.",
      "Construção de estruturas em MVC para melhorar a experiência de usuários comuns e clientes de frotas da Spott.",
      "Uso de Docker no desenvolvimento e Kubernetes gerenciado em produção.",
      "Uso de InfluxDB e Redis para alimentar relatórios no Grafana.",
      "Colaboração diária com revisão e aprovação de Pull Requests no GitHub.",
      "Organização de tarefas com ClickUp, seguindo metodologias ágeis e Scrum.",
    ],
  },
  {
    role: "Suporte Técnico de Plataforma",
    company: "HeroFit Brasil",
    period: "mar/2022 a set/2024",
    summary:
      "Atuação em suporte técnico para uma plataforma de treinamento em ambientes multi-cloud, com foco em disponibilidade, performance e operação contínua.",
    highlights: [
      "Gerenciamento de infraestrutura AWS e Azure, sustentando SLA de 99.9% de uptime.",
      "Administração de aplicações com Docker, com otimização de builds e ganho de eficiência.",
      "Suporte a SQL Server on-premises e cloud, incluindo tuning, backup automatizado e disaster recovery.",
      "Monitoramento proativo com CloudWatch e Azure Monitor, acelerando a detecção de incidentes.",
      "Automação operacional com Bash e PowerShell, além da manutenção de pipelines CI/CD com Jenkins e Azure DevOps.",
      "Troubleshooting, RCA e reforço de segurança com IAM, Azure AD e Security Groups.",
    ],
  },
];

export function SiteShell() {
  const currentExperience = experiences[0];

  return (
    <div className="site-shell">
      <div className="toolbar">
        <div className="toolbar__inner">
          <p className="toolbar__note">Lucas Camanducci | Portfólio pessoal</p>
          <a className="toolbar__link" href="mailto:lcamanducci@gmail.com">
            lcamanducci@gmail.com
          </a>
        </div>
      </div>

      <header className="site-header">
        <div className="site-header__brand">
          <span className="brand-mark" aria-hidden="true">
            LC
          </span>
          <div>
            <p className="brand-kicker">Lucas Camanducci</p>
            <h1 className="brand-title">Base inicial do meu portfólio</h1>
          </div>
        </div>

        <nav className="site-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="site-nav__link">
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="site-main">
        <section className="hero-panel" id="sobre">
          <div className="hero-panel__content">
            <p className="eyebrow">Sobre</p>
            <h2>Desenvolvedor de Software com sólida base em .NET, cloud e ambientes prontos para produção.</h2>
            <p className="hero-panel__text">
              Desenvolvedor de Software com sólida base em .NET, focado na
              criação de soluções escaláveis, resilientes e de alta
              disponibilidade. Tenho conhecimento no ciclo de vida completo de
              desenvolvimento, desde a arquitetura de containers até a
              implementação em nuvem, com AWS e Azure. Meu foco está em
              garantir a eficiência operacional das aplicações por meio de
              automação, desenvolvendo ambientes seguros e prontos para
              produção.
            </p>

            <div className="hero-panel__actions">
              <a
                href="https://www.linkedin.com/in/lucas-camanducci"
                className="button button--primary"
                target="_blank"
                rel="noreferrer"
              >
                Abrir LinkedIn
              </a>
              <a
                href="https://github.com/LucasBSG"
                className="button button--secondary"
                target="_blank"
                rel="noreferrer"
              >
                Ver GitHub
              </a>
            </div>

            <div className="competencies-panel">
              <p className="eyebrow">Competências</p>
              <ul className="competencies-list">
                {competencies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="hero-panel__card">
            <p className="hero-panel__card-label">Main Abilities</p>
            <div className="hero-panel__grid">
              {aboutHighlights.map((item) => (
                <article key={item.value} className="metric-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </aside>
        </section>

        <section className="content-section" id="projetos">
          <div className="section-heading">
            <p className="eyebrow">Projetos</p>
            <h3>Estrutura pronta para receber os projetos que melhor representam sua trajetória técnica.</h3>
          </div>

          <div className="content-grid">
            {bodyPillars.map((pillar, index) => (
              <article key={pillar.title} className="content-card">
                <p className="content-card__index">0{index + 1}</p>
                <h4>{pillar.title}</h4>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section content-section--split" id="experiencia">
          <div className="section-heading">
            <p className="eyebrow">Experiência</p>
            <h3>A experiência mais recente aparece em destaque, com o histórico anterior logo abaixo.</h3>
          </div>

          <div className="experience-stack">
            <article className="experience-card experience-card--current">
              <p className="eyebrow">Experiência mais recente</p>
              <h4>
                {currentExperience.role} | {currentExperience.company}
              </h4>
              <p className="experience-card__period">{currentExperience.period}</p>
              <p>{currentExperience.summary}</p>
              <ul className="experience-card__list">
                {currentExperience.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            {experiences.slice(1).map((experience) => (
              <article
                key={`${experience.company}-${experience.period}`}
                className="experience-card"
              >
                <p className="eyebrow">Experiência anterior</p>
                <h4>
                  {experience.role} | {experience.company}
                </h4>
                <p className="experience-card__period">{experience.period}</p>
                <p>{experience.summary}</p>
                <ul className="experience-card__list">
                  {experience.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contato">
        <div>
          <p className="eyebrow">Contato</p>
          <h4>Lucas Camanducci | canais principais para networking, conexões e oportunidades.</h4>
        </div>
        <div className="site-footer__meta">
          <a href="mailto:lcamanducci@gmail.com">lcamanducci@gmail.com</a>
          <a
            href="https://www.linkedin.com/in/lucas-camanducci"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/LucasBSG"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
