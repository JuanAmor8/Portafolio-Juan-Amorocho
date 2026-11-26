import { useLanguage } from '../i18n/LanguageContext';

type Text = { es: string; en: string };

interface Project {
  title: string;
  context: Text;
  description: Text;
  metrics?: { value: string; label: Text }[];
  technologies: string[];
  image: string | null;
  // Shown instead of a screenshot when there is none.
  panel?: { question: Text; answer: Text };
  repo: string | null;
  color: keyof typeof accents;
}

// Full class strings so Tailwind's JIT picks them up.
const accents = {
  sky: { text: 'text-sky-400', bar: 'border-t-sky-500', panel: 'from-sky-500/25 to-blue-700/5' },
  emerald: { text: 'text-emerald-400', bar: 'border-t-emerald-500', panel: 'from-emerald-500/25 to-teal-700/5' },
  amber: { text: 'text-amber-400', bar: 'border-t-amber-500', panel: 'from-amber-500/25 to-orange-700/5' },
  violet: { text: 'text-violet-400', bar: 'border-t-violet-500', panel: 'from-violet-500/25 to-purple-700/5' },
  rose: { text: 'text-rose-400', bar: 'border-t-rose-500', panel: 'from-rose-500/25 to-pink-700/5' },
  lime: { text: 'text-lime-400', bar: 'border-t-lime-500', panel: 'from-lime-500/25 to-green-700/5' },
  cyan: { text: 'text-cyan-400', bar: 'border-t-cyan-500', panel: 'from-cyan-500/25 to-sky-700/5' },
};

const featured: Project[] = [
  {
    title: 'AI4SocialData',
    context: { es: 'IAsLab, Universidad Icesi · 2026 – Actualidad', en: 'IAsLab, Universidad Icesi · 2026 – Present' },
    description: {
      es: 'Rediseño del modelo de datos y la arquitectura de una plataforma de encuestas en operación desde 2021 para Comfandi y CaliBRANDO. Incluye un módulo de versionamiento con mapeo semántico entre versiones de un cuestionario, que habilita análisis longitudinales sobre los datos históricos.',
      en: 'Redesign of the data model and architecture of a survey platform in production since 2021 for Comfandi and CaliBRANDO. Includes a versioning module with semantic mapping between questionnaire versions that enables longitudinal analysis of historical data.',
    },
    metrics: [
      { value: '~29K', label: { es: 'respuestas recolectadas', en: 'responses collected' } },
      { value: '14', label: { es: 'cuestionarios', en: 'questionnaires' } },
      { value: 'RLS', label: { es: 'multitenant con RBAC', en: 'multi-tenant with RBAC' } },
    ],
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Docker', 'pytest', 'Playwright'],
    image: '/projects/ai4socialdata.jpg',
    repo: null,
    color: 'sky',
  },
  {
    title: 'Cotizador · Laboratorio de Inmunología',
    context: { es: 'Centro de Investigación, Universidad Icesi · 2026 – Actualidad', en: 'Research Center, Universidad Icesi · 2026 – Present' },
    description: {
      es: 'Herramienta web que reemplaza un proceso manual en Excel: calcula costo de insumos, depreciación de equipos por hora de uso y tiempo de personal, con overhead y margen configurables por cliente. Roles con Better Auth, validación con Zod y despliegue en Vercel.',
      en: 'Web tool that replaces a manual Excel process: it calculates supply costs, equipment depreciation per hour of use and staff time, with client-specific overhead and margins. Role-based access with Better Auth, Zod validation and deployment on Vercel.',
    },
    metrics: [
      { value: 'Web', label: { es: 'reemplaza el proceso manual en Excel', en: 'replaces the manual Excel process' } },
      { value: 'decimal.js', label: { es: 'montos sin errores de redondeo', en: 'amounts without rounding errors' } },
      { value: 'CI', label: { es: 'Vitest contra Postgres real', en: 'Vitest against real Postgres' } },
    ],
    technologies: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Vitest', 'GitHub Actions'],
    image: '/projects/cotizador.jpg',
    repo: null,
    color: 'emerald',
  },
  {
    title: 'Pipeline de Datos End-to-End',
    context: { es: 'Caso fintech LATAM · Bootcamp Qversity, Qubika · Abr 2026', en: 'LATAM fintech case study · Qversity Bootcamp, Qubika · Apr 2026' },
    description: {
      es: 'Pipeline ELT con arquitectura Medallion orquestado en Apache Airflow: del JSON crudo en AWS S3 a un esquema estrella en PostgreSQL con PySpark y dbt. Más de 5.000 registros corruptos tratados con un patrón auditable y 9 monedas normalizadas a USD, todo en Docker con CI.',
      en: 'ELT pipeline with a Medallion architecture orchestrated in Apache Airflow: from raw JSON in AWS S3 to a PostgreSQL star schema using PySpark and dbt. Over 5,000 corrupted records handled with an auditable pattern and 9 currencies normalized to USD, fully Dockerized with CI.',
    },
    metrics: [
      { value: '~88K', label: { es: 'transacciones en 7 países', en: 'transactions in 7 countries' } },
      { value: '200+', label: { es: 'tests de dbt', en: 'dbt tests' } },
      { value: '66', label: { es: 'medidas DAX en Power BI', en: 'DAX measures in Power BI' } },
    ],
    technologies: ['Airflow', 'PySpark', 'dbt', 'PostgreSQL', 'AWS S3', 'Power BI', 'Docker'],
    image: '/projects/qversity.jpg',
    repo: null,
    color: 'amber',
  },
  {
    title: 'Vigente',
    context: { es: 'Proyecto propio · 2026 – en desarrollo', en: 'Personal project · 2026 – in progress' },
    description: {
      es: 'Responde preguntas sobre el etiquetado frontal de alimentos en Colombia con la norma vigente en una fecha dada, o se abstiene. Un motor determinista decide sobre un conjunto de datos legal versionado y revisado a mano por dos lectores. La capa de LLM, en desarrollo, solo explicará decisiones ya tomadas.',
      en: 'Answers Colombian front-of-pack food labeling questions with the rule in force on a given date, or abstains. A deterministic engine decides from a versioned legal dataset hand-checked by two readers. The LLM layer, in progress, will only explain decisions already made.',
    },
    metrics: [
      { value: '880+', label: { es: 'tests en pytest', en: 'pytest tests' } },
      { value: '100%', label: { es: 'cobertura del motor de decisión', en: 'decision engine coverage' } },
      { value: '56', label: { es: 'citas verificadas contra los PDF oficiales', en: 'quotes checked against official PDFs' } },
    ],
    technologies: ['Python', 'Pydantic', 'SQLite', 'pytest', 'mypy', 'GitHub Actions'],
    image: null,
    panel: {
      question: { es: '¿Qué regla aplicaba a mi producto el 1 de enero de 2022?', en: 'Which rule applied to my product on 1 January 2022?' },
      answer: { es: 'Responde con la norma y su evidencia, pide los datos que faltan o se abstiene.', en: 'It answers with the rule and its evidence, asks for missing facts, or abstains.' },
    },
    repo: null,
    color: 'violet',
  },
];

const more: Project[] = [
  {
    title: 'SkillUp',
    context: { es: 'Plataforma de freelancers en tiempo real · Nov 2025', en: 'Real-time freelancer platform · Nov 2025' },
    description: {
      es: 'Backend con Django, Django Channels y Spring Boot, con tiempo real vía WebSockets y arquitectura orientada a eventos.',
      en: 'Backend with Django, Django Channels and Spring Boot, with real-time WebSockets and an event-driven architecture.',
    },
    technologies: ['Django', 'Django Channels', 'Spring Boot', 'WebSockets', 'HTMX'],
    image: null,
    repo: null,
    color: 'sky',
  },
  {
    title: 'CircleGuard',
    context: { es: 'Infraestructura multinube · 2026', en: 'Multi-cloud infrastructure · 2026' },
    description: {
      es: 'Infraestructura como código con Terraform para AKS y GKE, manifiestos de Kubernetes, observabilidad, chaos engineering y recuperación ante desastres multinube.',
      en: 'Infrastructure as code with Terraform for AKS and GKE, Kubernetes manifests, observability, chaos engineering and multi-cloud disaster recovery.',
    },
    technologies: ['Terraform', 'Kubernetes', 'Azure AKS', 'GKE'],
    image: null,
    repo: 'https://github.com/JuanAmor8/circleguard-infra',
    color: 'cyan',
  },
  {
    title: 'Coffee Bean Quality Control',
    context: { es: 'Deep Learning para control de calidad · Abr 2026', en: 'Deep Learning for quality control · Apr 2026' },
    description: {
      es: 'Clasificación binaria de granos de café defectuosos como alternativa a la inspección manual: red neuronal desde cero en NumPy frente a CNNs personalizadas (78,6 % de precisión).',
      en: 'Binary classification of defective coffee beans as an alternative to manual inspection: a from-scratch NumPy neural network versus custom CNNs (78.6% accuracy).',
    },
    technologies: ['Python', 'NumPy', 'CNN', 'Deep Learning'],
    image: null,
    repo: null,
    color: 'amber',
  },
  {
    title: 'Sugarcane Yield Prediction',
    context: { es: 'Machine Learning aplicado a agroindustria · Mar 2026', en: 'Machine Learning for agribusiness · Mar 2026' },
    description: {
      es: 'Modelos de regresión y clasificación para predecir productividad (TCH) y calidad (% de sacarosa) de caña de azúcar, con validación cruzada K-Fold.',
      en: 'Regression and classification models to predict sugarcane productivity (tons per hectare) and quality (sucrose %), with K-Fold cross-validation.',
    },
    technologies: ['Scikit-learn', 'Pandas', 'NumPy'],
    image: null,
    repo: null,
    color: 'lime',
  },
  {
    title: 'TriviaTime',
    context: { es: 'Aplicación web · Abr 2026', en: 'Web application · Apr 2026' },
    description: {
      es: 'Trivias con rankings, sesiones de juego, panel de administración e integración con OpenTDB.',
      en: 'Trivia app with leaderboards, game sessions, an admin panel and OpenTDB integration.',
    },
    technologies: ['Next.js', 'TypeScript', 'Zustand', 'Jest', 'Playwright'],
    image: null,
    repo: 'https://github.com/ICESI-CI3/nextjs-vama',
    color: 'violet',
  },
  {
    title: 'Firma Digital RSA/SHA-256',
    context: { es: 'Seguridad · Abr 2026', en: 'Security · Apr 2026' },
    description: {
      es: 'Firma y verificación de archivos con RSA-2048 y PKCS12 en Java, con arquitectura cliente-servidor sobre ZeroC Ice.',
      en: 'File signing and verification with RSA-2048 and PKCS12 in Java, with a client-server architecture over ZeroC Ice.',
    },
    technologies: ['Java', 'RSA', 'SHA-256', 'ZeroC Ice'],
    image: null,
    repo: 'https://github.com/Cibersecurity-Org/sigCheckImplementation',
    color: 'emerald',
  },
  {
    title: 'Votación Distribuida',
    context: { es: 'Sistemas distribuidos · Abr 2025', en: 'Distributed systems · Apr 2025' },
    description: {
      es: 'Sistema de votación electrónica en Java sobre ZeroC Ice, con store-and-forward y prevención de duplicados con UUID.',
      en: 'Electronic voting system in Java over ZeroC Ice, with store-and-forward and UUID-based duplicate prevention.',
    },
    technologies: ['Java', 'ZeroC Ice', 'Gradle'],
    image: null,
    repo: 'https://github.com/tomasquin2003/Software_IV_Final_Project',
    color: 'rose',
  },
];

const GithubIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
  </svg>
);

function RepoLink({ project, labels }: { project: Project; labels: { code: string; private: string } }) {
  if (!project.repo) {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-dark-500">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        {labels.private}
      </span>
    );
  }
  return (
    <a
      href={project.repo}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-sm ${accents[project.color].text} hover:text-white transition-colors`}
    >
      <GithubIcon />
      {labels.code}
    </a>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((tech) => (
        <li key={tech} className="px-2 py-1 text-xs font-mono bg-dark-800/60 border border-dark-700 rounded text-dark-300">
          {tech}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const { t, language } = useLanguage();
  const labels = { code: t.projects.viewCode, private: t.projects.privateRepo };

  return (
    <section id="projects" className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-subtitle mt-4">{t.projects.subtitle}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-cyan to-primary-500 mx-auto rounded-full mt-6" />
        </div>

        {/* Featured: case-study rows, media alternates sides on large screens */}
        <div className="space-y-16 lg:space-y-24">
          {featured.map((project, i) => {
            const accent = accents[project.color];
            return (
              <article key={project.title} className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-last' : ''}`}>
                  {project.image ? (
                    <div className="rounded-2xl overflow-hidden border border-dark-700/60 bg-dark-900 aspect-[16/10]">
                      <img
                        src={project.image}
                        alt={`${project.title} — ${language === 'es' ? 'captura' : 'screenshot'}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className={`rounded-2xl border border-dark-700/60 bg-gradient-to-br ${accent.panel} aspect-[16/10] flex flex-col justify-end gap-4 p-6 sm:p-10`}>
                      <p className="font-display font-bold text-2xl sm:text-4xl text-white leading-tight">
                        {project.panel?.question[language] ?? project.title}
                      </p>
                      {project.panel && <p className={`text-sm sm:text-base ${accent.text}`}>{project.panel.answer[language]}</p>}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <p className={`text-sm ${accent.text}`}>{project.context[language]}</p>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">{project.title}</h3>
                  <p className="text-dark-300 leading-relaxed">{project.description[language]}</p>

                  {project.metrics && (
                    <dl className="grid grid-cols-3 gap-4 py-2 border-y border-dark-800">
                      {project.metrics.map((m) => (
                        <div key={m.value} className="py-3">
                          <dt className="sr-only">{m.label[language]}</dt>
                          <dd className="font-display font-bold text-xl sm:text-2xl text-white">{m.value}</dd>
                          <dd className="text-xs text-dark-400 mt-1 leading-snug">{m.label[language]}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  <Tags items={project.technologies} />
                  <RepoLink project={project} labels={labels} />
                </div>
              </article>
            );
          })}
        </div>

        {/* More projects: compact grid */}
        <h3 className="text-2xl font-display font-semibold text-white mt-24 mb-8">{t.projects.more}</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {more.map((project) => (
            <article
              key={project.title}
              className={`flex flex-col rounded-xl bg-dark-900/50 border border-dark-700/50 border-t-2 ${accents[project.color].bar} overflow-hidden`}
            >
              <div className="p-6 flex flex-col gap-3 flex-1">
                <h4 className="text-lg font-semibold text-white">{project.title}</h4>
                <p className="text-xs text-dark-400">{project.context[language]}</p>
                <p className="text-sm text-dark-300 flex-1">{project.description[language]}</p>
                <Tags items={project.technologies} />
                <div className="pt-1">
                  <RepoLink project={project} labels={labels} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="https://github.com/JuanAmor8"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center space-x-2"
          >
            <GithubIcon />
            <span>{language === 'es' ? 'Ver más en GitHub' : 'View more on GitHub'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
