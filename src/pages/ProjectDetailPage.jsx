import { useEffect, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { animate, stagger } from 'animejs';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Github,
  UserCheck,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { ProjectMockup } from '../components/ProjectMockup';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const pageRef = useRef(null);

  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projectsData[projectIndex] : null;
  const prevProject =
    projectIndex >= 0 ? projectsData[(projectIndex - 1 + projectsData.length) % projectsData.length] : null;
  const nextProject =
    projectIndex >= 0 ? projectsData[(projectIndex + 1) % projectsData.length] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const el = pageRef.current;
    if (!el || !project) return;

    const anim = animate(el.querySelectorAll('.detail-reveal'), {
      opacity: [0, 1],
      translateY: [26, 0],
      delay: stagger(80, { start: 60 }),
      duration: 750,
      ease: 'outExpo',
    });

    return () => anim.pause?.();
  }, [slug, project]);

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-4 pt-28 text-center">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
          Proyek tidak ditemukan
        </h1>
        <p className="mt-3 text-base-content/70">
          Maaf, proyek yang kamu cari tidak tersedia. Silakan kembali ke daftar proyek.
        </p>
        <Link to="/" className="btn btn-primary mt-6 rounded-full px-7">
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Home
        </Link>
      </main>
    );
  }

  return (
    <main ref={pageRef} className="relative overflow-hidden pt-28 pb-20 sm:pt-32">
      {/* Ambient aura */}
      <div className="pointer-events-none absolute -top-20 right-0 h-[28rem] w-[28rem] rounded-full bg-primary/14 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={() => navigate('/', { state: { scrollTo: 'project' } })}
          className="detail-reveal btn btn-ghost btn-sm mb-8 rounded-full border border-base-content/12 bg-base-200/60 px-4 hover:border-primary/40"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Daftar Project
        </button>

        {/* Hero Header */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="detail-reveal lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 font-mono text-xs font-medium text-primary">
              PROJECT {project.indexLabel} • {project.category}
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-2 text-lg font-medium text-base-content/70 sm:text-xl">
              {project.subtitle}
            </p>
          </div>

          <div className="detail-reveal flex flex-wrap gap-2.5 lg:col-span-4 lg:justify-end">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary rounded-full px-6 shadow-md shadow-primary/25"
              >
                Kunjungi Live Site
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary rounded-full px-6 shadow-md shadow-primary/25"
              >
                <Github className="h-4 w-4" />
                Lihat Source Code
              </a>
            )}
            <a
              href={project.organizationUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline rounded-full border-base-content/20 px-5"
            >
              {project.organization}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Interactive Mockup Showcase */}
        <div className="detail-reveal mt-10">
          <ProjectMockup slug={project.slug} />
        </div>

        {/* Meta Strip */}
        <div className="detail-reveal mt-8 grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-base-content/10 bg-base-200/65 p-4">
            <UserCheck className="h-5 w-5 text-primary" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-base-content/55">
                Peran
              </p>
              <p className="text-sm font-bold">{project.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-base-content/10 bg-base-200/65 p-4">
            <Building2 className="h-5 w-5 text-accent" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-base-content/55">
                Program / Mitra
              </p>
              <p className="text-sm font-bold">{project.organization}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-base-content/10 bg-base-200/65 p-4">
            <Calendar className="h-5 w-5 text-secondary" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-base-content/55">
                Tahun
              </p>
              <p className="text-sm font-bold">{project.year}</p>
            </div>
          </div>
        </div>

        {/* Overview & Stack */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="detail-reveal lg:col-span-7">
            <h2 className="font-display text-2xl font-bold">Ringkasan Proyek</h2>
            <p className="mt-4 text-base leading-relaxed text-base-content/78">
              {project.fullDesc}
            </p>

            {/* Workflow Steps */}
            <h3 className="mt-10 font-display text-xl font-bold">Alur Aplikasi</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.workflowSteps.map((w, i) => (
                <div
                  key={w.step}
                  className="rounded-2xl border border-base-content/10 bg-base-200/55 p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/15 font-mono text-xs font-bold text-primary">
                      0{i + 1}
                    </span>
                    <span className="font-display text-sm font-bold">{w.step}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-base-content/70">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-reveal lg:col-span-5">
            <div className="rounded-3xl border border-base-content/10 bg-base-200/60 p-6 backdrop-blur-sm">
              <h2 className="font-display text-xl font-bold">Teknologi yang Digunakan</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-primary/25 bg-base-100 px-3.5 py-1.5 font-mono text-xs font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="divider my-6 opacity-50" />

              <h3 className="font-display text-lg font-bold">Fitur Utama</h3>
              <ul className="mt-4 space-y-3">
                {project.features.map((feat) => (
                  <li key={feat.title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-sm font-semibold">{feat.title}</p>
                      <p className="text-xs leading-relaxed text-base-content/68">{feat.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Next / Prev Navigation */}
        <div className="detail-reveal mt-16 grid gap-4 border-t border-base-content/10 pt-10 sm:grid-cols-2">
          {prevProject && (
            <Link
              to={`/project/${prevProject.slug}`}
              className="group flex items-center gap-4 rounded-3xl border border-base-content/10 bg-base-200/55 p-5 transition-all hover:border-primary/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-base-100 transition-transform group-hover:-translate-x-1">
                <ArrowLeft className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-base-content/55">
                  Proyek Sebelumnya
                </p>
                <p className="font-display text-lg font-bold">{prevProject.title}</p>
              </div>
            </Link>
          )}
          {nextProject && (
            <Link
              to={`/project/${nextProject.slug}`}
              className="group flex items-center justify-between gap-4 rounded-3xl border border-base-content/10 bg-base-200/55 p-5 text-right transition-all hover:border-primary/40"
            >
              <div className="ml-auto">
                <p className="font-mono text-[10px] uppercase tracking-wider text-base-content/55">
                  Proyek Berikutnya
                </p>
                <p className="font-display text-lg font-bold">{nextProject.title}</p>
              </div>
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-base-100 transition-transform group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
