import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Calendar, FileText, Globe, MapPin, Sparkles } from 'lucide-react';
import { CONFERENCE_INFO, HERO_CAMPUS_BACKDROPS } from '../data/conferenceData';

interface HeroSectionProps {
  onOpenRegister: () => void;
  onExploreTracks: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(): TimeRemaining {
  const target = new Date(CONFERENCE_INFO.targetIsoDate).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const MOVING_CAMPUS_CARDS = [
  {
    src: '/assets/campus-gate.jpg',
    title: 'B.K. Birla College Gate',
    subtitle: 'Main Campus Entrance, Kalyan',
  },
  {
    src: '/assets/campus-statue.jpg',
    title: 'Founder Heritage Garden',
    subtitle: 'Pujya Shri B.K. Birla ji Memorial',
  },
  {
    src: '/assets/campus-garden.jpg',
    title: 'Green Academic Block',
    subtitle: 'Eco-Friendly Campus Courtyard',
  },
  {
    src: '/src/assets/images/hero_conference_campus_1796581041854.jpg',
    title: 'Seminar Hall Venue',
    subtitle: 'IT Building Auditorium',
  },
  {
    src: '/src/assets/images/gallery_academic_keynote_1796581042015.jpg',
    title: 'International Symposium',
    subtitle: 'Blind Peer-Reviewed Tracks',
  },
];

export default function HeroSection({ onOpenRegister, onExploreTracks }: HeroSectionProps) {
  const [countdown, setCountdown] = useState<TimeRemaining>(getCountdown);
  const [bgIndex, setBgIndex] = useState(0);
  const [registerHovered, setRegisterHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const bgTimer = window.setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_CAMPUS_BACKDROPS.length);
    }, 5200);
    return () => window.clearInterval(bgTimer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="home"
      className="relative min-h-[860px] flex flex-col justify-between pt-24 pb-8 lg:pt-28 lg:pb-10 overflow-hidden bg-[#EBF2FA] text-[#092F68] border-b border-[#D5E2F1]"
    >
      {/* Continuously Moving & Crossfading B.K. Birla College Campus Photos */}
      <div className="absolute inset-0">
        {HERO_CAMPUS_BACKDROPS.map((backdrop, idx) => {
          const isCurrent = idx === bgIndex;
          return (
            <div
              key={backdrop.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isCurrent ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={backdrop.image}
                alt={backdrop.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center animate-ken-burns opacity-90"
              />
            </div>
          );
        })}

        {/* Light, Airy Translucent Sky-White Scrim so Campus Photos Remain Bright & Visible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 255, 255, 0.72) 0%, rgba(235, 242, 250, 0.44) 50%, rgba(220, 234, 248, 0.64) 100%)',
          }}
        />
      </div>

      {/* Subtle Floating Animated Geometric Abstract Accents Behind Transparent Cards */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, -20, 8, 0],
                  rotate: [0, 10, -5, 0],
                }
          }
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-16 -right-12 w-96 h-96"
        >
          <svg viewBox="0 0 360 360" className="w-full h-full">
            <circle cx="180" cy="180" r="140" fill="#164A91" fillOpacity="0.08" />
            <polygon
              points="180,45 296,112 296,248 180,315 64,248 64,112"
              fill="none"
              stroke="#164A91"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
          </svg>
        </motion.div>

        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  y: [0, 18, -12, 0],
                  rotate: [45, 56, 38, 45],
                }
          }
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-24 -left-16 w-72 h-72 rounded-[44px] bg-[#F5A900]/16 border border-[#F5A900]/30"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Primary Transparent Frosted-Glass Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white/70 backdrop-blur-md border border-white/85 rounded-3xl p-6 sm:p-8 lg:p-9 shadow-xl space-y-6"
          >
            {/* Institutional Header */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-2 border-b border-[#D5E2F1] pb-5"
            >
              <div className="flex items-center gap-3.5">
                <img
                  src="/assets/college-crest.png"
                  alt="B.K. Birla College Crest"
                  className="w-13 h-13 rounded-full bg-white border border-[#D5E2F1] p-0.5 object-contain shrink-0 shadow-xs"
                />
                <div>
                  <p className="text-base sm:text-lg font-bold tracking-wide text-[#092F68]">
                    {CONFERENCE_INFO.institution}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Empowered Autonomous Status · Affiliated to University of Mumbai · NAAC &apos;A++&apos; (CGPA 3.51)
                  </p>
                </div>
              </div>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed pt-1">
                {CONFERENCE_INFO.departments} <span className="text-[#F5A900] font-bold">·</span>{' '}
                {CONFERENCE_INFO.association}
              </p>
            </motion.div>

            {/* Conference Display Title */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="space-y-2.5"
            >
              <p className="text-sm sm:text-base font-semibold tracking-wide text-[#164A91]">
                {CONFERENCE_INFO.edition}
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#092F68] leading-[1.06]">
                {CONFERENCE_INFO.title}
              </h1>
              <div className="pt-1">
                <p className="text-xs sm:text-sm font-medium text-slate-600 mb-1">Main Conference Theme</p>
                <p className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-[#164A91] leading-snug">
                  “{CONFERENCE_INFO.theme}”
                </p>
              </div>
            </motion.div>

            {/* Transparent Frosted Information Cards */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="grid sm:grid-cols-3 gap-3 pt-1"
            >
              <div className="flex items-start gap-2.5 bg-white/75 hover:bg-white backdrop-blur-sm border border-[#D5E2F1] rounded-xl px-3.5 py-3 transition-colors">
                <Calendar className="w-4 h-4 text-[#164A91] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-slate-500 font-medium">Conference Date</p>
                  <p className="text-xs sm:text-sm font-semibold text-[#092F68]">Saturday, 27 Feb 2027</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 bg-white/75 hover:bg-white backdrop-blur-sm border border-[#D5E2F1] rounded-xl px-3.5 py-3 transition-colors">
                <MapPin className="w-4 h-4 text-[#164A91] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-slate-500 font-medium">Venue</p>
                  <p className="text-xs sm:text-sm font-semibold text-[#092F68]">Seminar Hall, IT Building</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 bg-white/75 hover:bg-white backdrop-blur-sm border border-[#D5E2F1] rounded-xl px-3.5 py-3 transition-colors">
                <Globe className="w-4 h-4 text-[#164A91] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] text-slate-500 font-medium">Format</p>
                  <p className="text-xs sm:text-sm font-semibold text-[#092F68]">Hybrid Mode</p>
                </div>
              </div>
            </motion.div>

            {/* Primary CTA with Proximity Hover Popup & Secondary Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <div
                className="relative p-2 -m-2"
                onMouseEnter={() => setRegisterHovered(true)}
                onMouseLeave={() => setRegisterHovered(false)}
              >
                <motion.button
                  type="button"
                  onClick={() => {
                    setRegisterHovered(false);
                    onOpenRegister();
                  }}
                  animate={registerHovered ? { scale: 1.07, y: -4 } : { scale: 1, y: 0 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="inline-flex items-center gap-2 bg-[#F5A900] hover:bg-[#E09A00] text-[#092F68] font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-md hover:shadow-xl hover:shadow-[#F5A900]/35 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Register Now</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <AnimatePresence>
                  {registerHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.93 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.94 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 25 }}
                      className="hidden sm:block absolute left-0 bottom-full mb-3 w-72 bg-white border border-[#D5E2F1] rounded-2xl shadow-2xl p-4 z-40 pointer-events-none"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#164A91] mb-1">
                        <Sparkles className="w-3.5 h-3.5 text-[#F5A900]" />
                        <span>Click to Complete Registration</span>
                      </div>
                      <p className="text-xs font-semibold text-[#092F68]">
                        Indian Students: ₹1,000/team · Faculty: ₹1,500
                      </p>
                      <p className="text-[11px] text-slate-600 mt-1">
                        International: $15 – $20 US · Due 31 January 2027
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={onExploreTracks}
                className="inline-flex items-center gap-2 bg-white/85 hover:bg-[#EBF2FA] text-[#092F68] border border-[#164A91]/25 font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Explore Conference Tracks</span>
              </button>

              <a
                href={CONFERENCE_INFO.brochurePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#164A91] hover:text-[#092F68] px-2 py-2 transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" />
                <span>Official Brochure (PDF)</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Secondary Column: Transparent Frosted Countdown & Campus Backdrop Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="bg-white/70 backdrop-blur-md border border-white/85 rounded-3xl p-6 sm:p-7 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-[#D5E2F1] pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#164A91]">Countdown to Conference Day</p>
                  <p className="text-base font-bold text-[#092F68] mt-0.5">{CONFERENCE_INFO.dateDisplay}</p>
                </div>
                <span className="text-xs font-[family-name:var(--font-mono)] font-semibold text-slate-600 tabular-nums">
                  09:00 IST
                </span>
              </div>

              {/* 4-Unit Animated Countdown Grid */}
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3" aria-label="Conference countdown timer">
                {[
                  { label: 'Days', value: pad(countdown.days) },
                  { label: 'Hours', value: pad(countdown.hours) },
                  { label: 'Minutes', value: pad(countdown.minutes) },
                  { label: 'Seconds', value: pad(countdown.seconds) },
                ].map((unit) => (
                  <motion.div
                    key={unit.label}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.15 }}
                    className="bg-[#EBF2FA]/85 border border-[#D5E2F1] rounded-xl py-3.5 px-2 text-center"
                  >
                    <div className="font-[family-name:var(--font-mono)] text-2xl sm:text-3xl font-bold text-[#092F68] tabular-nums">
                      {unit.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 mt-1 font-medium">{unit.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Key Dates Snapshot */}
              <dl className="divide-y divide-[#D5E2F1] text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Full Paper &amp; Registration</dt>
                  <dd className="font-semibold text-[#092F68] text-right tabular-nums">31 January 2027</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Acceptance Notification</dt>
                  <dd className="font-semibold text-[#092F68] text-right tabular-nums">10 January 2027</dd>
                </div>
                <div className="py-2.5 flex justify-between gap-4">
                  <dt className="text-slate-600">Submission Queries</dt>
                  <dd className="font-semibold text-[#164A91] text-right break-all">{CONFERENCE_INFO.email}</dd>
                </div>
              </dl>

              {/* Interactive Campus Photo Backdrop Switcher */}
              <div className="bg-white/80 border border-[#D5E2F1] rounded-2xl p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={HERO_CAMPUS_BACKDROPS[bgIndex].image}
                    alt={HERO_CAMPUS_BACKDROPS[bgIndex].alt}
                    className="w-12 h-12 rounded-lg object-cover shrink-0 border border-[#D5E2F1]"
                  />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#164A91] font-semibold">Now Viewing Campus Photo</p>
                    <p className="text-xs font-bold text-[#092F68] truncate">
                      {HERO_CAMPUS_BACKDROPS[bgIndex].label}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {HERO_CAMPUS_BACKDROPS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`View campus backdrop: ${item.label}`}
                      onClick={() => setBgIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === bgIndex ? 'w-5 bg-[#164A91]' : 'w-2 bg-slate-300 hover:bg-[#F5A900]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Continuously Moving Birla College Campus Photo Reel at Bottom of Home Page */}
      <div className="relative z-10 mt-10 pt-4 border-t border-white/60 bg-white/70 backdrop-blur-md overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-2 flex items-center justify-between text-xs text-slate-600">
          <span className="font-bold text-[#092F68]">B.K. Birla College Campus &amp; Venues</span>
          <span className="hidden sm:inline">Hover to pause · Continuously moving showcase</span>
        </div>
        <div className="overflow-hidden py-2">
          <div className="animate-marquee gap-4 px-4">
            {[...MOVING_CAMPUS_CARDS, ...MOVING_CAMPUS_CARDS].map((card, i) => (
              <div
                key={`${card.title}-${i}`}
                className="w-64 sm:w-72 shrink-0 rounded-xl overflow-hidden bg-white/85 backdrop-blur-md border border-[#D5E2F1] flex items-center gap-3 p-2.5 hover:bg-[#EBF2FA] transition-colors shadow-xs"
              >
                <img
                  src={card.src}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-14 rounded-lg object-cover shrink-0 border border-[#D5E2F1]"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#092F68] truncate">{card.title}</p>
                  <p className="text-[11px] text-slate-600 truncate mt-0.5">{card.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
