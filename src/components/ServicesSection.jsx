import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  MessageCircle,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  profileData,
  servicePackagesData,
  serviceProcessData,
  servicesData,
} from '../data/portfolioData';

const SERVICE_ICON_MAP = {
  Code2,
  Wrench,
  Sparkles,
};

export function ServicesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let animated = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          animate(el.querySelectorAll('.service-reveal'), {
            opacity: [0, 1],
            translateY: [24, 0],
            delay: stagger(75),
            duration: 720,
            ease: 'outExpo',
          });
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const openWhatsApp = (message) => {
    const encoded = encodeURIComponent(message);
    window.open(`${profileData.socials.whatsapp}?text=${encoded}`, '_blank', 'noreferrer');
  };

  return (
    <section id="services" ref={sectionRef} className="section-anchor relative overflow-hidden py-20 sm:py-28">
      {/* Ambient studio glow */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-primary/12 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <div className="service-reveal mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 font-mono text-xs font-medium text-primary">
              <BriefcaseBusiness className="h-3.5 w-3.5" />
              {profileData.brandName.toUpperCase()} • LAYANAN
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Jasa pembuatan &amp; pengelolaan{' '}
              <span className="text-gradient-brand">website profesional.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-base-content/72">
              Bersama <span className="font-semibold text-base-content">{profileData.brandName}</span>, kamu bisa membangun website baru dari nol atau menyerahkan perawatan website yang sudah berjalan agar selalu rapi, cepat, dan siap dipakai pelanggan.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              openWhatsApp('Halo mancadev studio, saya ingin konsultasi kebutuhan pembuatan atau pengelolaan website.')
            }
            className="btn btn-primary w-fit rounded-full px-6 shadow-lg shadow-primary/25"
          >
            <MessageCircle className="h-4 w-4" />
            Konsultasi Gratis
          </button>
        </div>

        {/* 3 Core Services Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {servicesData.map((service) => {
            const Icon = SERVICE_ICON_MAP[service.icon] || Sparkles;
            return (
              <div
                key={service.id}
                className="service-reveal group flex flex-col justify-between rounded-3xl border border-base-content/10 bg-base-200/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl sm:p-7"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/14 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-content">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-base-content/10 bg-base-100/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-base-content/70">
                      {service.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold leading-snug">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-base-content/72">{service.desc}</p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-base-content/10 pt-5 text-sm text-base-content/80">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-xs leading-relaxed sm:text-[13px]">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Work Process Strip */}
        <div className="service-reveal mt-12 rounded-3xl border border-base-content/10 bg-base-200/45 p-6 backdrop-blur-sm sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Alur Kerja {profileData.brandName}
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {serviceProcessData.map((item) => (
              <div key={item.step} className="relative">
                <span className="font-mono text-2xl font-extrabold text-primary/45">
                  {item.step}
                </span>
                <h4 className="mt-1 font-display text-base font-bold">{item.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-base-content/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Engagement Packages */}
        <div className="mt-14">
          <div className="service-reveal mb-8 text-center">
            <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
              Pilihan Layanan Fleksibel
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-base-content/70">
              Setiap kebutuhan website berbeda — konsultasikan ruang lingkup dan dapatkan estimasi terbaik langsung bersama tim {profileData.brandName}.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {servicePackagesData.map((pkg) => (
              <div
                key={pkg.id}
                className={`service-reveal relative flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                  pkg.highlight
                    ? 'border-primary/55 bg-gradient-to-b from-primary/14 via-base-200/80 to-base-200/60 shadow-xl shadow-primary/10'
                    : 'border-base-content/10 bg-base-200/55 hover:border-primary/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-xl font-bold">{pkg.name}</h4>
                    {pkg.highlight && (
                      <span className="badge badge-primary badge-sm font-mono text-[10px] font-semibold">
                        Populer
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-primary">
                    {pkg.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-base-content/72">{pkg.desc}</p>

                  <ul className="mt-5 space-y-2.5">
                    {pkg.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-base-content/82">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-base-content/10 pt-5">
                  <p className="mb-3 font-mono text-[11px] text-base-content/60">
                    Biaya fleksibel sesuai skala proyek
                  </p>
                  <button
                    type="button"
                    onClick={() => openWhatsApp(pkg.waMessage)}
                    className={`btn w-full rounded-full ${
                      pkg.highlight
                        ? 'btn-primary shadow-md shadow-primary/25'
                        : 'btn-outline border-base-content/20 hover:border-primary hover:bg-primary hover:text-primary-content'
                    }`}
                  >
                    Tanya Estimasi
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
