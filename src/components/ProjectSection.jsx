import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { animate, stagger } from 'animejs';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  Pause,
  Play,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { ProjectMockup } from './ProjectMockup';

const AUTOPLAY_MS = 6000;

export function ProjectSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const stageRef = useRef(null);
  const progressBarRef = useRef(null);
  const progressAnimRef = useRef(null);
  const touchStartXRef = useRef(null);
  const navigate = useNavigate();

  const total = projectsData.length;
  const activeProject = projectsData[activeIndex];

  const goTo = useCallback(
    (nextIndex, dir) => {
      const normalized = (nextIndex + total) % total;
      if (normalized === activeIndex) return;
      const computedDir = dir ?? (normalized > activeIndex ? 1 : -1);
      setDirection(computedDir);
      setActiveIndex(normalized);
    },
    [activeIndex, total]
  );

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo]);

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  // Animate slide transition using anime.js v4
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const anims = [];
    const visual = stage.querySelector('.carousel-visual');
    const details = stage.querySelectorAll('.carousel-stagger');

    if (visual) {
      anims.push(
        animate(visual, {
          opacity: [0, 1],
          translateX: [direction * 64, 0],
          scale: [0.94, 1],
          rotateY: [direction * 6, 0],
          duration: 720,
          ease: 'outExpo',
        })
      );
    }

    if (details.length) {
      anims.push(
        animate(details, {
          opacity: [0, 1],
          translateX: [direction * 28, 0],
          translateY: [10, 0],
          delay: stagger(65, { start: 80 }),
          duration: 620,
          ease: 'outQuart',
        })
      );
    }

    return () => {
      anims.forEach((a) => a.pause?.());
    };
  }, [activeIndex, direction]);

  // Autoplay + anime.js progress bar
  useEffect(() => {
    if (progressAnimRef.current) {
      progressAnimRef.current.pause?.();
      progressAnimRef.current = null;
    }

    if (paused) return;

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
      progressAnimRef.current = animate(progressBarRef.current, {
        scaleX: [0, 1],
        duration: AUTOPLAY_MS,
        ease: 'linear',
        onComplete: () => {
          setDirection(1);
          setActiveIndex((prev) => (prev + 1) % total);
        },
      });
    }

    return () => {
      if (progressAnimRef.current) {
        progressAnimRef.current.pause?.();
      }
    };
  }, [activeIndex, paused, total]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 48) {
      if (diff < 0) handleNext();
      else handlePrev();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrev();
  };

  return (
    <section
      id="project"
      className="section-anchor relative overflow-hidden py-20 sm:py-28"
      onKeyDown={handleKeyDown}
    >
      {/* Subtle section aura */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[32rem] w-[32rem] -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading & Controls Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1 font-mono text-xs font-medium text-accent">
              <Layers className="h-3.5 w-3.5" />
              PROJECTS
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Karya pilihan dengan{' '}
              <span className="text-gradient-brand">dampak nyata.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-base-content/70 sm:text-base">
              Geser carousel atau klik kartu proyek untuk melihat detail arsitektur, fitur utama, dan tautan repositori maupun live demo.
            </p>
          </div>

          {/* Desktop carousel arrows + autoplay toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="btn btn-circle btn-ghost btn-sm h-10 w-10 border border-base-content/12 bg-base-200/70"
              aria-label={paused ? 'Lanjutkan autoplay' : 'Jeda autoplay'}
              title={paused ? 'Play Autoplay' : 'Pause Autoplay'}
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              className="btn btn-circle btn-outline btn-sm h-11 w-11 border-base-content/20 hover:border-primary hover:bg-primary hover:text-primary-content"
              aria-label="Proyek sebelumnya"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="btn btn-circle btn-primary btn-sm h-11 w-11 shadow-md shadow-primary/25"
              aria-label="Proyek berikutnya"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Main Anime.js Carousel Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-[2rem] border border-base-content/12 bg-base-200/55 p-4 shadow-2xl backdrop-blur-xl sm:p-7 lg:p-9"
        >
          {/* Animated Autoplay Progress Bar */}
          <div className="mb-6 h-1 w-full overflow-hidden rounded-full bg-base-content/10">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          <div
            ref={stageRef}
            className="grid items-center gap-7 overflow-hidden lg:grid-cols-12 lg:gap-10"
            style={{ perspective: '1200px' }}
          >
            {/* Interactive Preview Visual (Clickable -> Redirects to detail page) */}
            <div className="carousel-visual min-w-0 lg:col-span-7">
              <div
                role="button"
                tabIndex={0}
                onClick={() => navigate(`/project/${activeProject.slug}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/project/${activeProject.slug}`);
                  }
                }}
                className="group relative block cursor-pointer transition-transform duration-500 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
                aria-label={`Buka detail proyek ${activeProject.title}`}
              >
                <ProjectMockup slug={activeProject.slug} compact />

                {/* Hover overlay prompt */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/35 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-2 rounded-full bg-base-100 px-5 py-2.5 text-sm font-bold text-base-content shadow-xl">
                    Lihat Detail Project
                    <ArrowRight className="h-4 w-4 text-primary" />
                  </span>
                </div>
              </div>
            </div>

            {/* Project Info Column */}
            <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
              <div>
                <div className="carousel-stagger flex items-center gap-3">
                  <span className="font-mono text-3xl font-extrabold text-primary/45 sm:text-4xl">
                    {activeProject.indexLabel}
                  </span>
                  <div className="h-6 w-[1px] bg-base-content/15" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-base-content/60">
                      {activeProject.year} • {activeProject.organization}
                    </p>
                    <p className="text-xs font-medium text-primary">{activeProject.category}</p>
                  </div>
                </div>

                <h3 className="carousel-stagger mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {activeProject.title}
                </h3>
                <p className="carousel-stagger mt-1 text-sm font-medium text-base-content/65">
                  {activeProject.subtitle}
                </p>

                <p className="carousel-stagger mt-4 text-sm leading-relaxed text-base-content/80 sm:text-base">
                  {activeProject.shortDesc}
                </p>

                {/* Tech Stack Chips */}
                <div className="carousel-stagger mt-5 flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-base-content/12 bg-base-100/75 px-3 py-1 font-mono text-[11px] font-medium text-base-content/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="carousel-stagger mt-7 flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/project/${activeProject.slug}`}
                  className="btn btn-primary rounded-full px-6 shadow-md shadow-primary/25"
                >
                  Detail Project
                  <ArrowRight className="h-4 w-4" />
                </Link>

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost rounded-full border border-base-content/15 px-4"
                  >
                    Live Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}

                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost rounded-full border border-base-content/15 px-4"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Selector Strip / Thumbnail Pills */}
          <div className="mt-8 grid gap-3 border-t border-base-content/10 pt-6 sm:grid-cols-3">
            {projectsData.map((proj, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
                  className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-primary/50 bg-primary/10 shadow-sm'
                      : 'border-base-content/8 bg-base-100/45 opacity-75 hover:border-base-content/20 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                      isSelected
                        ? 'bg-primary text-primary-content'
                        : 'bg-base-300 text-base-content/70'
                    }`}
                  >
                    {proj.indexLabel}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-bold">{proj.title}</p>
                    <p className="truncate text-[11px] text-base-content/60">{proj.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Counter Dots (compact indicator) */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {projectsData.map((proj, idx) => (
            <button
              key={proj.slug}
              type="button"
              onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex ? 'w-8 bg-primary' : 'w-2 bg-base-content/25 hover:bg-base-content/45'
              }`}
              aria-label={`Pilih proyek ${proj.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
