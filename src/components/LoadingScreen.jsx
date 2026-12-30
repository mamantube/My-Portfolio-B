import { useEffect, useRef, useState } from 'react';
import { animate, createTimeline, stagger } from 'animejs';

export function LoadingScreen({ isDark = true, onFinish }) {
  const overlayRef = useRef(null);
  const progressBarRef = useRef(null);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const finish = () => {
      document.body.style.overflow = prevOverflow;
      onFinishRef.current?.();
    };

    if (prefersReducedMotion) {
      setPercent(100);
      const timer = setTimeout(finish, 250);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
      };
    }

    const counter = { value: 0 };
    const markParts = overlay.querySelectorAll('.loader-mark-part');
    const wordmarkParts = overlay.querySelectorAll('.loader-wordmark');
    const metaParts = overlay.querySelectorAll('.loader-meta');
    const centerBlock = overlay.querySelector('.loader-center');

    const tl = createTimeline({
      defaults: { ease: 'outExpo' },
    });

    tl.add(markParts, {
      opacity: [0, 1],
      translateY: [18, 0],
      scale: [0.82, 1],
      delay: stagger(65),
      duration: 550,
    })
      .add(
        wordmarkParts,
        {
          opacity: [0, 1],
          translateY: [14, 0],
          delay: stagger(90),
          duration: 500,
        },
        '-=300'
      )
      .add(
        metaParts,
        {
          opacity: [0, 1],
          translateY: [10, 0],
          duration: 420,
        },
        '-=320'
      );

    const progressAnim = animate(counter, {
      value: 100,
      duration: 1350,
      ease: 'inOutQuart',
      onUpdate: () => {
        const next = Math.round(counter.value);
        setPercent(next);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${counter.value / 100})`;
        }
      },
      onComplete: () => {
        if (centerBlock) {
          animate(centerBlock, {
            opacity: [1, 0],
            translateY: [0, -16],
            scale: [1, 0.96],
            duration: 320,
            ease: 'inQuad',
          });
        }

        animate(overlay, {
          translateY: ['0%', '-100%'],
          duration: 620,
          delay: 140,
          ease: 'inOutExpo',
          onComplete: finish,
        });
      },
    });

    return () => {
      tl.pause?.();
      progressAnim.pause?.();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Memuat portofolio mamandev studio"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-base-100 text-base-content"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-architect-grid opacity-70" />
      <div
        className={`pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full blur-3xl ${
          isDark ? 'bg-primary/18' : 'bg-primary/12'
        }`}
      />
      <div
        className={`pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 rounded-full blur-3xl ${
          isDark ? 'bg-accent/16' : 'bg-accent/10'
        }`}
      />

      {/* Centerpiece */}
      <div className="loader-center relative z-10 flex flex-col items-center px-6 text-center">
        {/* Animated <MDS/> SVG Mark */}
        <svg
          width="132"
          height="60"
          viewBox="0 0 220 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="mb-5 h-14 w-auto sm:h-16"
        >
          {/* < Open Bracket */}
          <path
            className="loader-mark-part opacity-0"
            d="M25 18L5 50L25 82L33.5 76.5L17 50L33.5 23.5L25 18Z"
            fill={isDark ? '#00C495' : '#008B6B'}
          />
          {/* M */}
          <path
            className="loader-mark-part opacity-0"
            d="M39 76V24H50.2L60.2 51.6L70.2 24H80.4V76H71.2V42.4L63 65.4H56.6L48.4 42.4V76H39Z"
            fill="currentColor"
          />
          {/* D */}
          <path
            className="loader-mark-part opacity-0"
            d="M89.5 76V24H106.8C118.2 24 125.6 31.4 125.6 50C125.6 68.6 118.2 76 106.8 76H89.5ZM99.5 67.2H106.4C112.4 67.2 115.6 62.8 115.6 50C115.6 37.2 112.4 32.8 106.4 32.8H99.5V67.2Z"
            fill="currentColor"
          />
          {/* S */}
          <path
            className="loader-mark-part opacity-0"
            d="M144.8 77C134.8 77 128.4 71.2 128 61.6H137.8C138.2 66.2 141 68.6 145.6 68.6C150 68.6 152.8 66.4 152.8 62.8C152.8 59 149.8 57.4 143.2 55.2C134.6 52.4 129 48.6 129 39C129 29.8 135.8 23.2 146 23.2C155.8 23.2 162.2 28.8 162.6 38.2H153C152.6 33.8 150.2 31.6 145.8 31.6C141.6 31.6 138.8 33.8 138.8 37.2C138.8 40.8 141.6 42.4 148.2 44.6C157 47.4 162.6 51.2 162.6 61.2C162.6 70.8 155.4 77 144.8 77Z"
            fill="currentColor"
          />
          {/* / Slash */}
          <path
            className="loader-mark-part opacity-0"
            d="M174.5 18H184.5L171.5 82H161.5L174.5 18Z"
            fill={isDark ? '#E29A2C' : '#C87E12'}
          />
          {/* > Close Bracket */}
          <path
            className="loader-mark-part opacity-0"
            d="M195 18L215 50L195 82L186.5 76.5L203 50L186.5 23.5L195 18Z"
            fill={isDark ? '#00AED1' : '#0081A0'}
          />
        </svg>

        {/* Wordmark */}
        <div className="mb-2 flex items-baseline font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
          <span className="loader-wordmark opacity-0">mamandev</span>
          <span className="loader-wordmark text-primary opacity-0">.studio</span>
        </div>

        {/* Tagline */}
        <p className="loader-meta mb-7 font-mono text-[11px] uppercase tracking-[0.22em] text-base-content/55 opacity-0">
          // From Concept to Code
        </p>

        {/* Progress Bar & Counter */}
        <div className="loader-meta flex w-56 flex-col items-center gap-2.5 opacity-0 sm:w-64">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-base-content/10">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-primary via-accent to-secondary"
            />
          </div>
          <div className="flex w-full items-center justify-between font-mono text-[11px] text-base-content/50">
            <span>LOADING</span>
            <span className="font-semibold text-primary tabular-nums">{percent}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
