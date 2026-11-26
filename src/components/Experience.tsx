import { useLanguage } from '../i18n/LanguageContext';

const educationData = {
  es: [
    {
      id: 1,
      title: 'Ingeniería de Sistemas',
      institution: 'Universidad Icesi',
      location: 'Cali, Colombia',
      period: 'May 2022 – 2027 (esperado)',
      description: 'Último año. Promedio acumulado 4,0/5,0 y Cuadro de Honor en los semestres VI y VIII.',
      current: true,
    },
  ],
  en: [
    {
      id: 1,
      title: 'B.Sc. in Systems Engineering',
      institution: 'Universidad Icesi',
      location: 'Cali, Colombia',
      period: 'May 2022 – 2027 (expected)',
      description: 'Final year. Cumulative GPA 4.0/5.0 and Honor Roll in the 6th and 8th semesters.',
      current: true,
    },
  ],
};

const workData = {
  es: [
    {
      id: 1,
      title: 'Monitor de Desarrollo de Software',
      company: 'Centro de Investigación, Universidad Icesi',
      period: '2026 – Actualidad',
      description: 'Desarrollo el cotizador web del Laboratorio de Inmunología, que reemplaza un proceso manual en Excel, con Next.js, TypeScript, PostgreSQL y Prisma. Automatizo pruebas y CI en GitHub Actions, despliego en Vercel y levanto requerimientos con la directora del laboratorio en reuniones semanales.',
      current: true,
    },
    {
      id: 2,
      title: 'Desarrollador Full Stack Freelance',
      company: 'Independiente, Cali',
      period: '2022 – Actualidad',
      description: 'Desarrollo y mantengo aplicaciones web para clientes de diversas industrias con React, Next.js, Django y Node.js; he llevado más de 5 proyectos desde los requerimientos hasta producción.',
      current: true,
    },
  ],
  en: [
    {
      id: 1,
      title: 'Software Developer (Student Assistant)',
      company: 'Research Center, Universidad Icesi',
      period: '2026 – Present',
      description: "I develop the Immunology Lab's web-based quoting tool, replacing a manual Excel process, with Next.js, TypeScript, PostgreSQL and Prisma. I automate tests and CI in GitHub Actions, deploy to Vercel and gather requirements with the lab director in weekly meetings.",
      current: true,
    },
    {
      id: 2,
      title: 'Freelance Full Stack Developer',
      company: 'Self-employed, Cali',
      period: '2022 – Present',
      description: 'I build and maintain web applications for clients across industries with React, Next.js, Django and Node.js; delivered 5+ projects from requirements to production.',
      current: true,
    },
  ],
};

const certifications = [
  { id: 1, title: 'Qversity — Data Engineering Bootcamp', issuer: 'Qubika · 77 h via DataCamp', year: '2026' },
  { id: 2, title: 'AWS Academy Graduate — Cloud Architecting', issuer: 'AWS Training and Certification', year: '2026' },
  { id: 3, title: 'Introduction to MongoDB', issuer: 'MongoDB, Inc.', year: '2025' },
  { id: 4, title: 'Scrum Foundation Professional Certification (SFPC)', issuer: 'CertiProf', year: '2024' },
];

export default function Experience() {
  const { t, language } = useLanguage();
  const education = educationData[language];
  const work = workData[language];

  return (
    <section id="experience" className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-cyan/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <h2 className="section-title">{t.experience.title}</h2>
          <p className="section-subtitle mt-4">{t.experience.subtitle}</p>
          <div className="w-24 h-1 bg-gradient-to-r from-accent-cyan to-primary-500 mx-auto rounded-full mt-6" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-accent-cyan/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-accent-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-white">{t.experience.education}</h3>
            </div>

            {education.map((item) => (
              <div key={item.id} className="card-futuristic p-6 relative">
                {item.current && (
                  <span className="absolute top-4 right-4 px-2 py-1 text-xs font-mono bg-accent-cyan/20 text-accent-cyan rounded">
                    {t.experience.current}
                  </span>
                )}
                <h4 className="text-lg font-semibold text-white pr-16">{item.title}</h4>
                <p className="text-accent-cyan text-sm mt-1 font-semibold">{item.institution}</p>
                <p className="text-dark-400 text-sm">{item.location}</p>
                <p className="text-dark-500 text-sm font-mono mt-1">{item.period}</p>
                <p className="text-dark-400 text-sm mt-3">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Work */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-white">{t.experience.work}</h3>
            </div>

            {work.map((item) => (
              <div key={item.id} className="card-futuristic p-6 relative">
                {item.current && (
                  <span className="absolute top-4 right-4 px-2 py-1 text-xs font-mono bg-primary-500/20 text-primary-400 rounded">
                    {t.experience.current}
                  </span>
                )}
                <h4 className="text-lg font-semibold text-white pr-16">{item.title}</h4>
                <p className="text-primary-400 text-sm mt-1">{item.company}</p>
                <p className="text-dark-500 text-sm font-mono mt-1">{item.period}</p>
                <p className="text-dark-400 text-sm mt-3">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-accent-blue/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-white">{t.experience.certifications}</h3>
            </div>

            {certifications.map((item) => (
              <div key={item.id} className="card-futuristic p-6 hover:scale-[1.02] transition-transform duration-300">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-cyan to-primary-500 flex items-center justify-center">
                    <svg className="w-4 h-4 text-dark-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-base font-semibold text-white">{item.title}</h4>
                </div>
                <p className="text-accent-blue text-sm ml-11">{item.issuer}</p>
                <p className="text-dark-500 text-sm font-mono ml-11">{item.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
