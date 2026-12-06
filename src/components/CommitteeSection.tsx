import { useState } from 'react';
import { Search, Users } from 'lucide-react';
import { COMMITTEE_MEMBERS, CommitteeMember } from '../data/conferenceData';

type CategoryTab =
  | 'All'
  | CommitteeMember['category'];

const CATEGORY_TABS: CategoryTab[] = [
  'All',
  'Patrons & Leadership',
  'Conference Coordinators',
  'Core Committee',
  'Track Coordinators',
  'Organizing Committee',
];

export default function CommitteeSection() {
  const [activeTab, setActiveTab] = useState<CategoryTab>('Patrons & Leadership');
  const [searchTerm, setSearchTerm] = useState('');

  const visibleMembers = COMMITTEE_MEMBERS.filter((member) => {
    const matchesTab = activeTab === 'All' || member.category === activeTab;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      member.name.toLowerCase().includes(q) ||
      member.role.toLowerCase().includes(q) ||
      (member.designation && member.designation.toLowerCase().includes(q));
    return matchesTab && matchesQuery;
  });

  return (
    <section id="committee" className="bg-white py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#164A91]">
              Academic Governance &amp; Organising Team
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#092F68]">
              Conference Committee
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Patrons, college leadership, conference coordinators, core committee, track coordinators, and organising
              members of R-Con 2027.
            </p>
          </div>

          <div className="w-full lg:w-72">
            <label htmlFor="committee-search" className="sr-only">
              Search committee members
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="committee-search"
                type="search"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  if (e.target.value.trim() && activeTab !== 'All') {
                    setActiveTab('All');
                  }
                }}
                placeholder="Search member or role..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-[#092F68] placeholder:text-slate-400 focus:outline-none focus:border-[#164A91] focus:bg-white transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Committee categories"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F5F7FA] border border-slate-200 rounded-xl w-fit"
        >
          {CATEGORY_TABS.map((tab) => {
            const count =
              tab === 'All'
                ? COMMITTEE_MEMBERS.length
                : COMMITTEE_MEMBERS.filter((m) => m.category === tab).length;
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#164A91] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#092F68] hover:bg-white'
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`font-[family-name:var(--font-mono)] text-[11px] tabular-nums ${
                    isActive ? 'text-[#F5A900]' : 'text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Members Grid */}
        {visibleMembers.length === 0 ? (
          <div className="bg-[#F5F7FA] border border-slate-200 rounded-2xl p-10 text-center space-y-2">
            <Users className="w-6 h-6 text-slate-400 mx-auto" />
            <p className="text-base font-semibold text-[#092F68]">No committee members found</p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setActiveTab('Patrons & Leadership');
              }}
              className="text-xs font-semibold text-[#164A91] hover:underline cursor-pointer"
            >
              Reset search
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleMembers.map((member, index) => (
              <div
                key={`${member.category}-${member.name}-${index}`}
                className="bg-[#F5F7FA] border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-2 hover:border-[#164A91]/40 transition-colors"
              >
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#164A91]">{member.role}</div>
                  <h3 className="text-base font-bold text-[#092F68]">{member.name}</h3>
                </div>
                {member.designation ? (
                  <p className="text-xs text-slate-600">{member.designation}</p>
                ) : (
                  <p className="text-xs text-slate-500">{member.category}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
