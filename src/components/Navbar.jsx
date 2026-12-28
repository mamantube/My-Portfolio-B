import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profileData } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'profile', label: 'Profile' },
  { id: 'services', label: 'Layanan' },
  { id: 'project', label: 'Project' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ isDark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('project');
      return;
    }

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleNavClick = (sectionId) => {
    setMobileOpen(false);
    setActiveSection(sectionId);

    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 transition-all duration-500 ease-out pointer-events-none">
      <div
        className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-auto ${
          scrolled
            ? 'mt-3 max-w-3xl rounded-full px-3 py-2 sm:px-4 glass-capsule'
            : 'mt-0 max-w-7xl rounded-none border-b border-base-content/8 px-3 py-4 sm:px-6 glass-surface'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Brand mark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 rounded-full pr-2 text-left focus:outline-none cursor-pointer"
            aria-label="Kembali ke beranda"
          >
            <span className="flex h-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent px-2.5 font-display text-[11px] font-extrabold tracking-tight text-primary-content shadow-md transition-transform duration-300 group-hover:scale-105">
              {profileData.brandMark}
            </span>
            <span
              className={`font-display text-sm font-bold tracking-tight transition-all duration-300 whitespace-nowrap ${
                scrolled ? 'hidden sm:inline' : 'inline'
              }`}
            >
              {profileData.brandLead}
              <span className="text-primary">.{profileData.brandAccent}</span>
            </span>
          </button>

          {/* Desktop nav links */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-primary text-primary-content shadow-sm'
                      : 'text-base-content/75 hover:bg-base-content/8 hover:text-base-content'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              className="btn btn-circle btn-ghost btn-sm h-9 w-9 border border-base-content/10 bg-base-100/50 hover:bg-base-content/10"
              aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              title={isDark ? 'Light Mode' : 'Dark Mode'}
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-secondary transition-transform duration-300 hover:rotate-45" />
              ) : (
                <Moon className="h-4 w-4 text-primary transition-transform duration-300 hover:-rotate-12" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="btn btn-circle btn-ghost btn-sm h-9 w-9 border border-base-content/10 bg-base-100/50 md:hidden"
              aria-label="Toggle menu navigasi"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile glass dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-sm rounded-3xl p-3 glass-capsule md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navigasi mobile">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-primary text-primary-content'
                      : 'text-base-content/80 hover:bg-base-content/8'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-primary-content' : 'bg-base-content/25'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
