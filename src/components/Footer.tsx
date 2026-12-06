import { FileText } from 'lucide-react';
import { CONFERENCE_INFO } from '../data/conferenceData';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#EBF2FA] text-[#092F68] border-t border-[#C6DAEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-[#C6DAEF]">
          {/* Brand & Institutional Attribution */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/assets/college-crest.png"
                alt="B.K. Birla College Emblem"
                className="w-10 h-10 rounded-full bg-white border border-[#C6DAEF] p-0.5 object-contain shrink-0"
              />
              <div>
                <p className="font-[family-name:var(--font-display)] text-xl font-bold text-[#092F68]">
                  {CONFERENCE_INFO.title}
                </p>
                <p className="text-xs font-semibold text-[#164A91]">{CONFERENCE_INFO.edition}</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md">
              {CONFERENCE_INFO.institutionFull}. Organised by {CONFERENCE_INFO.departments}, in association with the
              Internal Quality Assurance Cell (IQAC).
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#164A91] mb-3">
              Conference Sections
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-700">
              {[
                { id: 'home', label: 'Home' },
                { id: 'tracks', label: 'Conference Tracks' },
                { id: 'dates', label: 'Important Dates' },
                { id: 'guidelines', label: 'Submission Guidelines' },
                { id: 'registration', label: 'Registration' },
                { id: 'committee', label: 'Committee' },
                { id: 'about', label: 'About' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-[#164A91] hover:underline underline-offset-2 transition-colors cursor-pointer text-left font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Brochure & Email */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#164A91]">
              Brochure &amp; Queries
            </h3>
            <p className="text-xs sm:text-sm text-slate-700">
              Email:{' '}
              <a
                href={`mailto:${CONFERENCE_INFO.email}`}
                className="text-[#092F68] font-semibold hover:text-[#164A91] underline underline-offset-2 break-all"
              >
                {CONFERENCE_INFO.email}
              </a>
            </p>
            <a
              href={CONFERENCE_INFO.brochurePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F7FA] border border-[#C6DAEF] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#092F68] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#D99000]" />
              <span>View Official Brochure PDF</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>© 2027 B.K. Birla College (Empowered Autonomous Status), Kalyan · R-Con 2027</p>
          <p>{CONFERENCE_INFO.dateDisplay} · {CONFERENCE_INFO.mode}</p>
        </div>
      </div>
    </footer>
  );
}
