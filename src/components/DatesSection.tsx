import { AlertCircle, CalendarCheck2 } from 'lucide-react';
import { IMPORTANT_DATES } from '../data/conferenceData';

export default function DatesSection() {
  return (
    <section id="dates" className="bg-[#F5F7FA] py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#164A91]">
              Conference Schedule &amp; Deadlines
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#092F68]">
              Important Dates
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Key submission, notification, and registration milestones leading up to Saturday, 27th February 2027.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold text-[#092F68] shrink-0">
            <AlertCircle className="w-4 h-4 text-[#D99000] shrink-0" />
            <span>All authors of the paper are required to complete registration.</span>
          </div>
        </div>

        {/* 5-Stage Chronological Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {IMPORTANT_DATES.map((item, idx) => (
            <div
              key={item.label}
              className={`rounded-2xl p-6 flex flex-col justify-between gap-4 border transition-colors ${
                item.highlight
                  ? 'bg-[#EBF2FA] text-[#092F68] border-[#164A91] shadow-sm'
                  : 'bg-white text-[#092F68] border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold tabular-nums text-[#164A91]">
                    0{idx + 1}
                  </span>
                  {item.highlight && <CalendarCheck2 className="w-4 h-4 text-[#D99000]" />}
                </div>
                <p
                  className={`font-[family-name:var(--font-mono)] text-base sm:text-lg font-bold tabular-nums leading-snug ${
                    item.highlight ? 'text-[#164A91]' : 'text-[#092F68]'
                  }`}
                >
                  {item.date}
                </p>
                <h3 className="text-sm sm:text-base font-bold text-[#092F68]">{item.label}</h3>
              </div>

              <p className="text-xs leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
