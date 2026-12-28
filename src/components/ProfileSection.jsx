import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowUpRight, Download, GraduationCap, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { educationData, profileData } from '../data/portfolioData';

export function ProfileSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let animated = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          animate(el.querySelectorAll('.profile-reveal'), {
            opacity: [0, 1],
            translateY: [24, 0],
            delay: stagger(90),
            duration: 750,
            ease: 'outExpo',
          });
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-anchor relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="profile-reveal mb-12 flex flex-col gap-3 sm:mb-16">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 font-mono text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            PROFILE
          </span>
          <h2 id="profile" className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Kenalan lebih dekat dengan <span className="text-gradient-brand">Firman.</span>
          </h2>
        </div>

        {/* Main Profile Layout */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Column */}
          <div className="profile-reveal relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <div className="relative">
              {/* Decorative offset frame */}
              <div className="absolute -inset-3 -rotate-3 rounded-[2rem] bg-gradient-to-br from-primary/30 via-transparent to-secondary/30 blur-sm" />
              <div className="relative overflow-hidden rounded-[2rem] border border-base-content/15 bg-base-200 shadow-2xl">
                <img
                  src={profileData.avatar}
                  alt={`Foto profil ${profileData.name}`}
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
                {/* Bottom subtle caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 text-white">
                  <p className="font-display text-lg font-bold leading-tight">{profileData.name}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-white/80">
                    <MapPin className="h-3.5 w-3.5 text-primary" />
                    {profileData.location}
                  </p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="animate-float-slow absolute -right-3 -top-4 rounded-2xl border border-base-content/12 bg-base-100/90 px-4 py-2.5 shadow-xl backdrop-blur-md sm:-right-6">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-secondary" />
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-base-content/55">
                      Lulusan {educationData.year}
                    </p>
                    <p className="text-xs font-bold">{educationData.honor}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Column */}
          <div className="profile-reveal lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              {profileData.role}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold leading-snug sm:text-3xl">
              Membangun pengalaman web yang bersih, cepat, dan siap dipakai di dunia nyata.
            </h3>

            <p className="mt-5 text-base leading-relaxed text-base-content/78">
              {profileData.summary}
            </p>
            <p className="mt-4 text-base leading-relaxed text-base-content/72">
              {profileData.summarySecondary}
            </p>

            {/* Quick Stats Grid */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {profileData.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-base-content/10 bg-base-200/65 p-3.5 backdrop-blur-sm transition-colors hover:border-primary/35"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-base-content/55">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-bold leading-tight">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Download CV & Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profileData.cvUrl}
                download={profileData.cvFileName}
                className="btn btn-primary rounded-full px-7 shadow-lg shadow-primary/25"
              >
                <Download className="h-4 w-4" />
                Download CV (PDF)
              </a>

              <a
                href={profileData.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost rounded-full border border-base-content/15 px-5 hover:border-primary/40"
              >
                Pratinjau CV
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-4 flex items-center gap-1.5 text-xs text-base-content/55">
              <ShieldCheck className="h-3.5 w-3.5 text-success" />
              File CV asli format PDF siap diunduh: <code className="text-[11px]">{profileData.cvFileName}</code>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
