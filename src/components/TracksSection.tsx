import { useState } from 'react';
import { Award, CheckCircle2, Search, Trophy, Users } from 'lucide-react';
import { CONFERENCE_TRACKS } from '../data/conferenceData';

interface TracksSectionProps {
  selectedTrackId: number | null;
  onSelectTrack: (trackId: number) => void;
  onRegisterWithTrack: (trackId: number) => void;
}

const FOCUS_FILTERS = [
  'All Tracks',
  'Business & Strategy',
  'Technology & AI',
  'Sustainability & Governance',
  'Wellness & Society',
] as const;

export default function TracksSection({
  selectedTrackId,
  onSelectTrack,
  onRegisterWithTrack,
}: TracksSectionProps) {
  const [focusFilter, setFocusFilter] = useState<(typeof FOCUS_FILTERS)[number]>('All Tracks');
  const [searchQuery, setSearchQuery] = useState('');

  const activeTrack =
    CONFERENCE_TRACKS.find((t) => t.id === selectedTrackId) ?? CONFERENCE_TRACKS[0];

  const filteredTracks = CONFERENCE_TRACKS.filter((track) => {
    const matchesFocus = focusFilter === 'All Tracks' || track.focusArea === focusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      track.title.toLowerCase().includes(q) ||
      track.code.toLowerCase().includes(q) ||
      track.subThemes.some((s) => s.toLowerCase().includes(q)) ||
      track.coordinators.some((c) => c.toLowerCase().includes(q));
    return matchesFocus && matchesSearch;
  });

  return (
    <section id="tracks" className="bg-white py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header & Search Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#164A91]">
              Call for Papers · 7 Interdisciplinary Tracks
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#092F68]">
              Conference Tracks &amp; Sub-Themes
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore original research themes spanning management, artificial intelligence, ESG sustainability,
              governance, Indian Knowledge Systems, humanities, and entrepreneurship.
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="track-search" className="sr-only">
              Search conference tracks or sub-themes
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="track-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sub-themes or coordinators..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-[#092F68] placeholder:text-slate-400 focus:outline-none focus:border-[#164A91] focus:bg-white transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Interactive Domain Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F5F7FA] border border-slate-200 rounded-xl w-fit">
          {FOCUS_FILTERS.map((filter) => {
            const isActive = focusFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setFocusFilter(filter)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#164A91] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#092F68] hover:bg-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Interactive Split Explorer: Left Track List + Right Selected Track Detail */}
        {filteredTracks.length === 0 ? (
          <div className="bg-[#F5F7FA] border border-slate-200 rounded-2xl p-10 text-center space-y-3">
            <p className="text-base font-semibold text-[#092F68]">No tracks matched “{searchQuery}”</p>
            <p className="text-sm text-slate-600">Try clearing your search or selecting “All Tracks”.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFocusFilter('All Tracks');
              }}
              className="px-4 py-2 bg-[#164A91] text-white text-xs font-semibold rounded-lg hover:bg-[#092F68] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Track Selector List */}
            <div className="lg:col-span-5 space-y-2.5">
              {filteredTracks.map((track) => {
                const isSelected = activeTrack.id === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectTrack(track.id)}
                    className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#EBF2FA] text-[#092F68] border-[#164A91] shadow-sm'
                        : 'bg-[#F5F7FA] hover:bg-white text-[#092F68] border-slate-200 hover:border-[#164A91]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-xs font-[family-name:var(--font-mono)] font-bold tabular-nums ${
                          isSelected ? 'text-[#164A91]' : 'text-[#164A91]'
                        }`}
                      >
                        {track.code}
                      </span>
                      <span className="text-xs text-slate-500 tabular-nums">
                        {track.subThemes.length} Sub-themes
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold leading-snug text-[#092F68]">
                      {track.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            {/* Active Track Detailed Specification Card */}
            <div className="lg:col-span-7 bg-[#F5F7FA] border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-9 space-y-6">
              <div className="space-y-2 border-b border-slate-200 pb-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-[family-name:var(--font-mono)] font-semibold text-[#164A91]">
                    {activeTrack.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTrack.focusArea}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTrack.subThemes.length} Research Sub-Themes</span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#092F68] leading-snug">
                  {activeTrack.title}
                </h3>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#092F68] mb-3.5">Sub-Themes</h4>
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {activeTrack.subThemes.map((subTheme) => (
                    <li key={subTheme} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#164A91] shrink-0 mt-0.5" />
                      <span>{subTheme}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">Track Coordinators</p>
                  <p className="text-sm font-semibold text-[#092F68]">
                    {activeTrack.coordinators.join('  ·  ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRegisterWithTrack(activeTrack.id)}
                  className="bg-[#F5A900] hover:bg-[#E09A00] text-[#092F68] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer whitespace-nowrap shrink-0"
                >
                  Submit / Register for {activeTrack.code}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Who Can Participate & Award Categories */}
        <div className="grid md:grid-cols-12 gap-6 pt-4">
          <div className="md:col-span-7 bg-[#F5F7FA] border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <Users className="w-5 h-5 text-[#164A91]" />
              <h3 className="text-lg font-bold text-[#092F68]">Who Can Participate?</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-700">
              <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 font-medium text-[#092F68]">
                Undergraduate &amp; Postgraduate Interdisciplinary Students
              </div>
              <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 font-medium text-[#092F68]">
                Research Scholars
              </div>
              <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 font-medium text-[#092F68]">
                Academicians
              </div>
              <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 font-medium text-[#092F68]">
                Industry Professionals
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The conference features dedicated evaluation streams for Undergraduate Students, Postgraduate Students,
              Academicians, Research Professionals, and Industry Professionals.
            </p>
          </div>

          <div className="md:col-span-5 bg-[#EBF2FA] text-[#092F68] border border-[#C6DAEF] rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <Trophy className="w-5 h-5 text-[#D99000]" />
                <h3 className="text-lg font-bold text-[#092F68]">Award Categories</h3>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Excellence in original research and scholarly delivery is recognised across all seven tracks:
              </p>
            </div>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2.5 bg-white border border-[#C6DAEF] rounded-xl px-4 py-3 text-sm font-semibold text-[#092F68]">
                <Award className="w-4 h-4 text-[#164A91] shrink-0" />
                <span>Best Research Paper per track</span>
              </li>
              <li className="flex items-center gap-2.5 bg-white border border-[#C6DAEF] rounded-xl px-4 py-3 text-sm font-semibold text-[#092F68]">
                <Award className="w-4 h-4 text-[#164A91] shrink-0" />
                <span>Best Research Presentation per track</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
