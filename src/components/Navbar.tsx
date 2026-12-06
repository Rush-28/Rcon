import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, Sparkles, X } from 'lucide-react';
import { CONFERENCE_TRACKS } from '../data/conferenceData';

interface NavbarProps {
  activeSection: string;
  onSelectTrack: (trackId: number) => void;
  onOpenRegister: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'tracks', label: 'Conference Tracks', hasDropdown: true },
  { id: 'dates', label: 'Important Dates' },
  { id: 'guidelines', label: 'Submission Guidelines' },
  { id: 'registration', label: 'Registration' },
  { id: 'committee', label: 'Committee' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onSelectTrack, onOpenRegister }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tracksDropdownOpen, setTracksDropdownOpen] = useState(false);
  const [registerHovered, setRegisterHovered] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setTracksDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setTracksDropdownOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white/94 backdrop-blur-lg shadow-md border-b border-[#D5E2F1] py-2.5'
          : 'bg-white/78 backdrop-blur-md border-b border-white/60 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164A91] rounded"
        >
          <img
            src="/assets/college-crest.png"
            alt="B.K. Birla College Emblem"
            className={`rounded-full bg-white border border-[#D5E2F1] object-contain p-0.5 transition-all duration-200 ${
              scrolled ? 'w-8 h-8' : 'w-9 h-9'
            }`}
          />
          <span className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold tracking-tight text-[#092F68] whitespace-nowrap shrink-0">
            R-Con 2027
          </span>
        </a>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            if (item.hasDropdown) {
              return (
                <div
                  key={item.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setTracksDropdownOpen(true)}
                  onMouseLeave={() => setTracksDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setTracksDropdownOpen((prev) => !prev)}
                    aria-expanded={tracksDropdownOpen}
                    className={`group inline-flex items-center gap-1 text-[13px] xl:text-sm font-semibold whitespace-nowrap shrink-0 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164A91] rounded cursor-pointer ${
                      isActive ? 'text-[#164A91]' : 'text-slate-700 hover:text-[#092F68]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        tracksDropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {tracksDropdownOpen && (
                    <div className="absolute left-0 top-full pt-2 w-80">
                      <div className="bg-white rounded-xl shadow-2xl border border-[#D5E2F1] overflow-hidden py-2">
                        <button
                          type="button"
                          onClick={() => scrollToSection('tracks')}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-[#164A91] hover:bg-[#EBF2FA] border-b border-slate-100 cursor-pointer"
                        >
                          View All 7 Conference Tracks
                        </button>
                        {CONFERENCE_TRACKS.map((track) => (
                          <button
                            key={track.id}
                            type="button"
                            onClick={() => {
                              setTracksDropdownOpen(false);
                              onSelectTrack(track.id);
                              scrollToSection('tracks');
                            }}
                            className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-[#EBF2FA] hover:text-[#092F68] transition-colors flex items-baseline gap-2 cursor-pointer"
                          >
                            <span className="font-semibold text-[#164A91] shrink-0">{track.code}:</span>
                            <span className="truncate">{track.shortTitle}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative text-[13px] xl:text-sm font-semibold whitespace-nowrap shrink-0 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#164A91] rounded ${
                  isActive ? 'text-[#164A91]' : 'text-slate-700 hover:text-[#092F68]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#F5A900] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA with Proximity Hover Popup + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="relative p-1 -m-1"
            onMouseEnter={() => setRegisterHovered(true)}
            onMouseLeave={() => setRegisterHovered(false)}
          >
            <motion.button
              type="button"
              onClick={() => {
                setRegisterHovered(false);
                onOpenRegister();
              }}
              animate={registerHovered ? { scale: 1.07, y: -3 } : { scale: 1, y: 0 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="bg-[#F5A900] hover:bg-[#E09A00] text-[#092F68] font-bold text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg shadow-sm hover:shadow-lg hover:shadow-[#F5A900]/35 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#092F68]"
            >
              Register Now
            </motion.button>

            <AnimatePresence>
              {registerHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                  className="hidden md:block absolute right-0 top-full mt-2.5 w-64 bg-white border border-[#D5E2F1] rounded-xl shadow-2xl p-3.5 text-left z-50"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#164A91] mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#F5A900]" />
                    <span>R-Con 2027 Registration Open</span>
                  </div>
                  <p className="text-xs text-[#092F68] font-semibold">
                    Students ₹1,000/team · Faculty ₹1,500
                  </p>
                  <p className="text-[11px] text-slate-600 mt-1">
                    Deadline: 31 January 2027 · Click to register
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#092F68] hover:bg-[#EBF2FA] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-lg border-t border-[#D5E2F1] px-4 py-4 shadow-xl">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#EBF2FA] text-[#164A91]'
                      : 'text-slate-700 hover:bg-[#F5F7FA] hover:text-[#092F68]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
