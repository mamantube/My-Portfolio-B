import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [serviceType, setServiceType] = useState('Pembuatan Website Baru');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const greeting = name
      ? `Halo ${profileData.brandName}, saya ${name}.`
      : `Halo ${profileData.brandName},`;
    const need = `\nKebutuhan: ${serviceType}`;
    const topic = subject ? `\nTopik: ${subject}` : '';
    const body = message
      ? `\n\n${message}`
      : '\n\nSaya tertarik berkonsultasi mengenai kebutuhan website.';
    const encoded = encodeURIComponent(`${greeting}${need}${topic}${body}`);
    window.open(`${profileData.socials.whatsapp}?text=${encoded}`, '_blank', 'noreferrer');
  };

  return (
    <section id="contact" className="section-anchor relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-[26rem] w-[42rem] -translate-x-1/2 rounded-full bg-primary/14 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left CTA & Direct Info */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 font-mono text-xs font-medium text-primary">
              <MessageCircle className="h-3.5 w-3.5" />
              CONTACT
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Mari bangun sesuatu yang <span className="text-gradient-brand">hebat.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-base-content/72">
              Butuh jasa pembuatan atau pengelolaan website bersama <span className="font-semibold text-base-content">{profileData.brandName}</span>? Atau ingin berdiskusi peluang kerja &amp; kolaborasi Full Stack Web Developer? Hubungi kami kapan saja.
            </p>

            <div className="mt-8 space-y-3">
              {/* Email row with Copy button */}
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-base-content/10 bg-base-200/65 p-4">
                <a href={profileData.socials.email} className="flex min-w-0 items-center gap-3 hover:text-primary">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-base-content/55">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold">{profileData.email}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-ghost btn-sm btn-circle shrink-0"
                  aria-label="Salin alamat email"
                  title="Salin email"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-success" />
                  ) : (
                    <Copy className="h-4 w-4 text-base-content/60" />
                  )}
                </button>
              </div>

              {/* Phone / WhatsApp */}
              <a
                href={profileData.socials.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-base-content/10 bg-base-200/65 p-4 transition-colors hover:border-primary/35"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-success/15 text-success">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-base-content/55">
                    WhatsApp / Telepon
                  </p>
                  <p className="text-sm font-semibold">{profileData.phone}</p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-2xl border border-base-content/10 bg-base-200/65 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-base-content/55">
                    Lokasi
                  </p>
                  <p className="text-sm font-semibold">{profileData.location}</p>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-sm rounded-full border-base-content/20 px-4 hover:border-primary hover:bg-primary hover:text-primary-content"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline btn-sm rounded-full border-base-content/20 px-4 hover:border-primary hover:bg-primary hover:text-primary-content"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Right Quick Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleWhatsAppSubmit}
              className="rounded-[2rem] border border-base-content/12 bg-base-200/60 p-6 shadow-xl backdrop-blur-xl sm:p-8"
            >
              <h3 className="font-display text-2xl font-bold">Konsultasi &amp; Pesan Cepat</h3>
              <p className="mt-1 text-sm text-base-content/65">
                Pesanmu langsung diarahkan ke WhatsApp {profileData.brandName} untuk respon yang lebih cepat.
              </p>

              <label className="form-control mt-6 w-full">
                <span className="mb-1.5 text-xs font-semibold text-base-content/75">
                  Jenis Kebutuhan
                </span>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="select select-bordered w-full rounded-xl bg-base-100/80 focus:border-primary focus:outline-none"
                >
                  <option value="Pembuatan Website Baru">Pembuatan Website Baru</option>
                  <option value="Pengelolaan & Maintenance Website">Pengelolaan &amp; Maintenance Website</option>
                  <option value="Redesign & Optimasi Website">Redesign &amp; Optimasi Website</option>
                  <option value="Peluang Kerja / Kolaborasi">Peluang Kerja / Kolaborasi</option>
                </select>
              </label>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="form-control w-full">
                  <span className="mb-1.5 text-xs font-semibold text-base-content/75">Nama</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama kamu atau perusahaan"
                    className="input input-bordered w-full rounded-xl bg-base-100/80 focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="form-control w-full">
                  <span className="mb-1.5 text-xs font-semibold text-base-content/75">Topik</span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Misal: Kolaborasi Web App"
                    className="input input-bordered w-full rounded-xl bg-base-100/80 focus:border-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="form-control mt-4 w-full">
                <span className="mb-1.5 text-xs font-semibold text-base-content/75">Pesan</span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan singkat kebutuhan proyek atau posisi yang ingin didiskusikan..."
                  className="textarea textarea-bordered w-full rounded-xl bg-base-100/80 leading-relaxed focus:border-primary focus:outline-none"
                />
              </label>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="btn btn-primary rounded-full px-7 shadow-lg shadow-primary/25"
                >
                  <Send className="h-4 w-4" />
                  Kirim via WhatsApp
                </button>
                <a
                  href={`mailto:${profileData.email}?subject=${encodeURIComponent(
                    subject || 'Diskusi Kolaborasi'
                  )}&body=${encodeURIComponent(message)}`}
                  className="btn btn-ghost rounded-full border border-base-content/15 px-5"
                >
                  <Mail className="h-4 w-4" />
                  Atau lewat Email
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
