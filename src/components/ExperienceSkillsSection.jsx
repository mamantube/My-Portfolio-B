import {
  Award,
  Cpu,
  Database,
  ExternalLink,
  GraduationCap,
  Layout,
  Rocket,
  Server,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  certificationsData,
  educationData,
  skillCategories,
} from '../data/portfolioData';

const ICON_MAP = {
  Layout,
  Server,
  Database,
  Sparkles,
  Rocket,
  Users,
};

export function ExperienceSkillsSection() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Technical Skills Bento */}
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-secondary/25 bg-secondary/10 px-3.5 py-1 font-mono text-xs font-medium text-secondary">
            <Cpu className="h-3.5 w-3.5" />
            SKILLS &amp; STACK
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Teknologi yang kami gunakan.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Sparkles;
            return (
              <div
                key={cat.title}
                className="group rounded-3xl border border-base-content/10 bg-base-200/55 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/12 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-content">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-base-content/10 bg-base-100/75 px-3 py-1 text-xs font-medium text-base-content/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Education & Certifications */}
        <div className="mt-16 grid items-start gap-8 lg:grid-cols-12">
          {/* Education Card */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-secondary">
              <GraduationCap className="h-4 w-4" />
              Pendidikan
            </span>
            <div className="mt-5 rounded-3xl border border-secondary/25 bg-gradient-to-br from-secondary/12 via-base-200/70 to-base-200/50 p-6 sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-secondary-content shadow-md">
                <GraduationCap className="h-6 w-6" />
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-secondary">
                Lulus {educationData.year} • {educationData.honor}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold leading-snug">
                {educationData.institution}
              </h3>
              <p className="mt-1.5 text-sm text-base-content/75">
                {educationData.degree}
              </p>
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
              <Award className="h-4 w-4" />
              Sertifikasi &amp; Pelatihan
            </span>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {certificationsData.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-3 rounded-2xl border border-base-content/10 bg-base-200/55 p-4 transition-all duration-300 hover:border-accent/45 hover:bg-base-200"
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      {cert.issuer} • {cert.date}
                    </p>
                    <p className="mt-1 text-sm font-bold leading-snug group-hover:text-accent">
                      {cert.title}
                    </p>
                  </div>
                  <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-base-content/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
