import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import {
  ArrowDownRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

export function HeroSection() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const orbOneRef = useRef(null);
  const orbTwoRef = useRef(null);
  const cardLeftRef = useRef(null);
  const cardRightRef = useRef(null);
  const ringRef = useRef(null);
  const headlineRef = useRef(null);

  // Entrance animation with anime.js v4
  useEffect(() => {
    const scope = sectionRef.current;
    if (!scope) return;

    const anims = [];
    const items = scope.querySelectorAll('.hero-reveal');
    if (items.length) {
      anims.push(
        animate(items, {
          opacity: [0, 1],
          translateY: [28, 0],
          delay: stagger(95, { start: 80 }),
          duration: 850,
          ease: 'outExpo',
        })
      );
    }

    const badges = scope.querySelectorAll('.hero-float-chip');
    if (badges.length) {
      anims.push(
        animate(badges, {
          opacity: [0, 1],
          scale: [0.85, 1],
          delay: stagger(120, { start: 420 }),
          duration: 750,
          ease: 'outBack',
        })
      );
    }

    return () => {
      anims.forEach((a) => a.pause?.());
    };
  }, []);

  // Multi-layer scroll + pointer parallax (GPU accelerated transforms via rAF)
  useEffect(() => {
    let rafId = null;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const applyParallax = () => {
      pointerX += (targetX - pointerX) * 0.08;
      pointerY += (targetY - pointerY) * 0.08;

      const sy = Math.min(window.scrollY, 1200);

      if (gridRef.current) {
        gridRef.current.style.transform = `translate3d(${pointerX * -10}px, ${sy * 0.22 + pointerY * -10}px, 0)`;
      }
      if (orbOneRef.current) {
        orbOneRef.current.style.transform = `translate3d(${pointerX * 36}px, ${sy * 0.34 + pointerY * 28}px, 0)`;
      }
      if (orbTwoRef.current) {
        orbTwoRef.current.style.transform = `translate3d(${pointerX * -42}px, ${sy * 0.26 + pointerY * -32}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pointerX * -18}px, ${sy * 0.18 + pointerY * -18}px, 0) rotate(${sy * 0.05}deg)`;
      }
      if (cardLeftRef.current) {
        cardLeftRef.current.style.transform = `translate3d(${pointerX * -24}px, ${sy * -0.14 + pointerY * -22}px, 0) rotate(-3deg)`;
      }
      if (cardRightRef.current) {
        cardRightRef.current.style.transform = `translate3d(${pointerX * 26}px, ${sy * -0.22 + pointerY * 20}px, 0) rotate(3deg)`;
      }
      if (headlineRef.current) {
        headlineRef.current.style.transform = `translate3d(0, ${sy * 0.08}px, 0)`;
      }

      if (Math.abs(targetX - pointerX) > 0.001 || Math.abs(targetY - pointerY) > 0.001) {
        rafId = requestAnimationFrame(applyParallax);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(applyParallax);
    };

    const onMouseMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      schedule();
    };

    const onScroll = () => {
      schedule();
    };

    applyParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32"
    >
      {/* Parallax Background Layers */}
      <div
        ref={gridRef}
        className="bg-architect-grid pointer-events-none absolute -inset-24 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_42%,black_30%,transparent_100%)] will-change-transform"
      />
      <div
        ref={orbOneRef}
        className="pointer-events-none absolute -top-24 -left-24 h-[26rem] w-[26rem] rounded-full bg-primary/22 blur-[110px] will-change-transform sm:h-[34rem] sm:w-[34rem]"
      />
      <div
        ref={orbTwoRef}
        className="pointer-events-none absolute -right-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-secondary/18 blur-[110px] will-change-transform sm:h-[32rem] sm:w-[32rem]"
      />
      <div
        ref={ringRef}
        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-base-content/10 will-change-transform lg:block"
      />

      {/* Floating Parallax Tech Cards (Desktop) */}
      <div
        ref={cardLeftRef}
        className="hero-float-chip pointer-events-none absolute left-[4%] top-[28%] hidden w-56 rounded-2xl border border-base-content/12 bg-base-200/65 p-4 shadow-2xl backdrop-blur-xl will-change-transform xl:block"
      >
        <div className="mb-2 flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          <span className="font-mono text-[11px] font-semibold text-base-content/70">
            stack.config.js
          </span>
        </div>
        <pre className="font-mono text-[10px] leading-relaxed text-base-content/75">
          {`{
  front: ['React', 'Vue'],
  back:  ['Node', 'Laravel'],
  db:    ['MySQL', 'Mongo']
}`}
        </pre>
      </div>

      <div
        ref={cardRightRef}
        className="hero-float-chip pointer-events-none absolute right-[4%] bottom-[22%] hidden w-56 rounded-2xl border border-base-content/12 bg-base-200/65 p-4 shadow-2xl backdrop-blur-xl will-change-transform xl:block"
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-base-content/75">
            <Code2 className="h-4 w-4 text-secondary" />
            AI-Assisted Flow
          </span>
          <span className="badge badge-xs badge-success">Active</span>
        </div>
        <p className="mt-2 text-[11px] leading-snug text-base-content/65">
          OpenAI Codex prototyping + clean code review &amp; refactoring.
        </p>
      </div>

      {/* Foreground Content */}
      <div ref={headlineRef} className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center sm:px-6">
        <div className="hero-reveal mb-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-base-content/12 bg-base-200/70 px-4 py-1.5 text-xs font-medium backdrop-blur-md">
          <span className="inline-flex h-2 w-2 rounded-full bg-success shadow-[0_0_10px_var(--color-success)]" />
          <span className="font-semibold">{profileData.brandName}</span>
          <span className="text-base-content/35">•</span>
          <span>Jasa Pembuatan &amp; Pengelolaan Web</span>
          <span className="hidden text-base-content/35 sm:inline">•</span>
          <span className="hidden items-center gap-1 text-base-content/70 sm:inline-flex">
            <MapPin className="h-3 w-3 text-primary" />
            {profileData.location}
          </span>
        </div>

        <h1 className="hero-reveal font-display text-[clamp(1.3rem,6.9vw,3.7rem)] font-extrabold leading-[1.08] tracking-tight">
          <span className="block">{profileData.taglineLead}</span>
          <span className="text-gradient-brand mt-1 block">{profileData.taglineAccent}</span>
        </h1>

        {/* CTA Buttons */}
        <div className="hero-reveal mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollToSection('services')}
            className="btn btn-primary btn-md rounded-full px-7 shadow-lg shadow-primary/25 sm:btn-lg"
          >
            Layanan {profileData.brandLead}
            <ArrowDownRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('project')}
            className="btn btn-outline btn-md rounded-full border-base-content/20 px-6 hover:border-primary hover:bg-primary hover:text-primary-content sm:btn-lg"
          >
            Jelajahi Proyek
          </button>

          <a
            href={profileData.cvUrl}
            download={profileData.cvFileName}
            className="btn btn-ghost btn-md rounded-full border border-base-content/12 px-5 hover:border-primary/40 sm:btn-lg"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
        </div>

        {/* Social Links */}
        <div className="hero-reveal mt-10 flex items-center justify-center gap-2.5">
          {[
            { icon: Github, label: 'GitHub', href: profileData.socials.github },
            { icon: Linkedin, label: 'LinkedIn', href: profileData.socials.linkedin },
            { icon: Mail, label: 'Email', href: profileData.socials.email },
          ].map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel={label === 'Email' ? undefined : 'noreferrer'}
              className="btn btn-circle btn-ghost border border-base-content/10 bg-base-200/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/15 hover:text-primary"
              aria-label={label}
              title={label}
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        {/* Core Tech Ribbon */}
        <div className="hero-reveal mt-14 flex flex-wrap items-center justify-center gap-2">
          {['React.js', 'Vue.js', 'Next.js', 'Node.js', 'Express.js', 'Laravel', 'MySQL', 'MongoDB'].map(
            (tech) => (
              <span
                key={tech}
                className="rounded-full border border-base-content/10 bg-base-200/55 px-3.5 py-1 font-mono text-xs text-base-content/75 backdrop-blur-sm"
              >
                {tech}
              </span>
            )
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <button
        type="button"
        onClick={() => scrollToSection('profile')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-base-content/45 transition-colors hover:text-primary sm:flex cursor-pointer"
        aria-label="Scroll ke bagian profil"
      >
        <span>Scroll</span>
        <span className="h-8 w-[1px] bg-gradient-to-b from-primary to-transparent" />
      </button> */}
    </section>
  );
}
