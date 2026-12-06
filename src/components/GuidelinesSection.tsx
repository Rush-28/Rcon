import { useState } from 'react';
import { BookOpen, CheckSquare, FileCheck, Presentation, Square, UploadCloud } from 'lucide-react';
import {
  CMT_STEPS,
  CONFERENCE_INFO,
  PAPER_PREP_RULES,
  PRESENTATION_PUBLICATION_RULES,
} from '../data/conferenceData';

type GuidelineTab = 'preparation' | 'cmt' | 'publication';

const COMPLIANCE_CHECKLIST = [
  'Original, unpublished manuscript (maximum 3,500 words including abstract)',
  'Title page includes paper title, all authors in intended order, affiliations & track',
  'Formatted in Times New Roman (14pt title, 12pt body, 1.5 line spacing, 1-inch margins)',
  'In-text citations and reference list formatted in APA style',
  'Student team does not exceed 4 members (with optional faculty guide)',
  'Each author and co-author registered separately before 31 January 2027',
];

export default function GuidelinesSection() {
  const [activeTab, setActiveTab] = useState<GuidelineTab>('preparation');
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleItem = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <section id="guidelines" className="bg-white py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Tab Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#164A91]">
              Author Instructions &amp; Peer Review
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#092F68]">
              Submission Guidelines
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Original, unpublished papers aligned with <em>“{CONFERENCE_INFO.theme}”</em> must be prepared and
              submitted through the Microsoft CMT portal by <strong className="text-[#092F68]">31st January 2027</strong>.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Submission guidelines sections"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F5F7FA] border border-slate-200 rounded-xl w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'preparation'}
              onClick={() => setActiveTab('preparation')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'preparation'
                  ? 'bg-[#164A91] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#092F68] hover:bg-white'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>1. Paper Preparation</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'cmt'}
              onClick={() => setActiveTab('cmt')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'cmt'
                  ? 'bg-[#164A91] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#092F68] hover:bg-white'
              }`}
            >
              <UploadCloud className="w-4 h-4" />
              <span>2. Microsoft CMT Steps</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'publication'}
              onClick={() => setActiveTab('publication')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'publication'
                  ? 'bg-[#164A91] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#092F68] hover:bg-white'
              }`}
            >
              <Presentation className="w-4 h-4" />
              <span>3. Review &amp; Publication</span>
            </button>
          </div>
        </div>

        {/* Main Split Layout: Active Tab Content + Interactive Manuscript Readiness Checklist */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Active Guideline Panel */}
          <div className="lg:col-span-8">
            {activeTab === 'preparation' && (
              <div className="grid sm:grid-cols-2 gap-4">
                {PAPER_PREP_RULES.map((rule, index) => (
                  <div
                    key={rule.title}
                    className="bg-[#F5F7FA] border border-slate-200 rounded-2xl p-6 space-y-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#164A91] tabular-nums">
                        0{index + 1}.
                      </span>
                      <h3 className="text-base font-bold text-[#092F68]">{rule.title}</h3>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{rule.detail}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'cmt' && (
              <div className="bg-[#F5F7FA] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#092F68]">Submit Through Microsoft CMT</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Official R-Con 2027 Microsoft CMT portal link will be shared in the official conference announcement.
                    </p>
                  </div>
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#164A91] shrink-0">
                    6-Step Workflow
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {CMT_STEPS.map((item) => (
                    <div key={item.step} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#164A91] text-[#F5A900] font-[family-name:var(--font-mono)] text-xs font-bold flex items-center justify-center shrink-0">
                          {item.step}
                        </span>
                        <h4 className="text-sm font-bold text-[#092F68]">{item.title}</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 bg-white border border-slate-200 rounded-xl p-4">
                  For submission queries, email{' '}
                  <a
                    href={`mailto:${CONFERENCE_INFO.email}`}
                    className="font-semibold text-[#164A91] underline underline-offset-2"
                  >
                    {CONFERENCE_INFO.email}
                  </a>{' '}
                  and include your <strong>CMT Paper ID</strong> if available.
                </p>
              </div>
            )}

            {activeTab === 'publication' && (
              <div className="bg-[#F5F7FA] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#092F68]">Research Paper Presentation &amp; Publication</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Peer review, plagiarism screening, presentation timing, and ISSN/ISBN proceedings policies.
                    </p>
                  </div>
                  <div className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#092F68] bg-[#F5A900] px-3 py-1.5 rounded-lg shrink-0 tabular-nums">
                    10 min Talk + 5 min Q&amp;A
                  </div>
                </div>

                <ul className="space-y-3">
                  {PRESENTATION_PUBLICATION_RULES.map((rule, i) => (
                    <li
                      key={rule}
                      className="flex items-start gap-3 bg-white border border-slate-200 rounded-xl p-4 text-sm text-slate-700 leading-relaxed"
                    >
                      <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#164A91] mt-0.5 tabular-nums shrink-0">
                        0{i + 1}
                      </span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Interactive Manuscript Compliance Checklist */}
          <aside className="lg:col-span-4 bg-[#EBF2FA] text-[#092F68] border border-[#C6DAEF] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="flex items-start justify-between gap-3 border-b border-[#C6DAEF] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#164A91]">Pre-Submission Tool</p>
                <h3 className="text-lg font-bold text-[#092F68] mt-0.5">Manuscript Readiness Check</h3>
              </div>
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#164A91] tabular-nums">
                {completedCount}/{COMPLIANCE_CHECKLIST.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {COMPLIANCE_CHECKLIST.map((item, idx) => {
                const isChecked = Boolean(checkedItems[idx]);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-pressed={isChecked}
                    className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                      isChecked
                        ? 'bg-[#DCE8F6] border-[#164A91] text-[#092F68]'
                        : 'bg-white border-[#D5E2F1] text-slate-700 hover:border-[#164A91]/50'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-[#164A91] shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    )}
                    <span className="text-xs leading-relaxed font-medium">{item}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#C6DAEF] flex items-center justify-between gap-2 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#164A91] shrink-0" />
                <span>
                  {completedCount === COMPLIANCE_CHECKLIST.length
                    ? 'Ready for CMT submission'
                    : 'Tick items to verify compliance'}
                </span>
              </div>
              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setCheckedItems({})}
                  className="text-xs font-semibold text-[#164A91] hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
