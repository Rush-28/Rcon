import { Award, Building2, Check, Cpu, GraduationCap, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_HIGHLIGHTS, COLLEGE_ACHIEVEMENTS, CONFERENCE_INFO } from '../data/conferenceData';

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#F5F7FA] py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
        {/* Part 1: About the Conference */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#164A91]">
              About the Conference
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#092F68] leading-tight">
              Resilience in the Age of Disruption
            </h2>
            <div className="space-y-4 text-[15px] sm:text-base text-slate-700 leading-relaxed max-w-2xl">
              <p>
                R-Con 2027, the 11th International Research Conference, is jointly organised by the{' '}
                <strong className="font-semibold text-[#092F68]">Department of Management Studies</strong> and the{' '}
                <strong className="font-semibold text-[#092F68]">
                  Department of Computer Science and Information Technology
                </strong>
                , in association with the{' '}
                <strong className="font-semibold text-[#092F68]">Internal Quality Assurance Cell (IQAC)</strong> of B.K.
                Birla College, Kalyan.
              </p>
              <p>
                Centred on the theme <em>“Resilience in the Age of Disruption”</em>, the conference brings together
                students, faculty members, and research scholars to present original research and discuss practical
                responses to change across business, technology, and society.
              </p>
              <p>
                Its interdisciplinary tracks cover business strategy and leadership, artificial intelligence and digital
                transformation, sustainability, governance and ethics, and Indian Knowledge Systems and holistic wellness,
                alongside humanities and entrepreneurship.
              </p>
            </div>
          </div>

          {/* 4 Conference Highlight Cards */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {ABOUT_HIGHLIGHTS.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-3 hover:border-[#164A91]/40 hover:shadow-md transition-all"
              >
                <div className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#D99000] tabular-nums">
                  {card.metric}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-[#092F68]">{card.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="border-t border-slate-200" />

        {/* Part 2: About the College & Achievements */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/college-crest.png"
                  alt="B.K. Birla College Emblem"
                  className="w-12 h-12 object-contain shrink-0"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#164A91]">
                    Host Institution · Est. 1972
                  </p>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-[#092F68]">
                    B.K. Birla College, Kalyan
                  </h3>
                </div>
              </div>

              <p className="text-[15px] text-slate-700 leading-relaxed">
                {CONFERENCE_INFO.institutionFull} is a multi-faculty premier institution of higher learning, with an
                enrolment of <strong className="text-[#092F68]">15,000+ students</strong> (10,100+ students in UG, PG
                and Research Programs and 4,900+ in Junior College), affiliated to the University of Mumbai (UoM). The
                College was established in 1972 by Kalyan Citizens&apos; Education Society with the blessings of Pujya
                Shri B. K. Birla ji and Pujya Smt. Sarala ji Birla.
              </p>
            </div>

            {/* Quick Institutional Metrics */}
            <div className="grid grid-cols-3 gap-4 border-y border-slate-200 py-5">
              <div>
                <div className="font-[family-name:var(--font-mono)] text-xl sm:text-2xl font-semibold text-[#092F68] tabular-nums">
                  1972
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Year Established</div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-mono)] text-xl sm:text-2xl font-semibold text-[#092F68] tabular-nums">
                  15,000+
                </div>
                <div className="text-xs text-slate-600 mt-0.5">Total Student Enrolment</div>
              </div>
              <div>
                <div className="font-[family-name:var(--font-mono)] text-xl sm:text-2xl font-semibold text-[#164A91] tabular-nums">
                  3.51 CGPA
                </div>
                <div className="text-xs text-slate-600 mt-0.5">NAAC &apos;A++&apos; Grade (2024)</div>
              </div>
            </div>

            {/* Key Achievements */}
            <div>
              <h4 className="text-sm font-bold text-[#092F68] mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#F5A900]" />
                <span>Key Institutional Achievements</span>
              </h4>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {COLLEGE_ACHIEVEMENTS.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#164A91] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Genuine B.K. Birla College Photography Stack */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <figure className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col group">
              <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <img
                  src="/assets/campus-gate.jpg"
                  alt="B.K. Birla College Kalyan main entrance gate"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <figcaption className="p-3.5 text-xs text-slate-600">
                <span className="font-semibold text-[#092F68]">Main Campus Entrance</span> · B.K. Birla College, Kalyan
              </figcaption>
            </figure>

            <div className="grid grid-cols-2 gap-4">
              <figure className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col group">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src="/assets/campus-statue.jpg"
                    alt="Memorial bust of Pujya Shri B.K. Birla ji on campus"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <figcaption className="p-3 text-xs text-slate-600">
                  <span className="font-semibold text-[#092F68]">Founder Memorial</span> · Garden
                </figcaption>
              </figure>

              <figure className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col group">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src="/assets/campus-garden.jpg"
                    alt="B.K. Birla College campus botanical walkway"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <figcaption className="p-3 text-xs text-slate-600">
                  <span className="font-semibold text-[#092F68]">Green Campus</span> · Courtyard
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Part 3: Organising Departments */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF2FA] text-[#164A91] border border-[#C6DAEF] flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#092F68]">Department of Management Studies</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Department of Management Studies encourages students to apply research and business principles to real
              organisational challenges. At R-Con 2027, the department explores how strategic leadership, effective risk
              management, and responsible business practices help organisations adapt to disruption and build resilience.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#EBF2FA] text-[#164A91] border border-[#C6DAEF] flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#092F68]">Department of CS &amp; IT</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Department of Computer Science and Information Technology promotes applied research in artificial
              intelligence, data analytics, cybersecurity, cloud computing, and robotics. At R-Con 2027, the department
              explores how these technologies build secure, adaptable digital systems and address real-world challenges.
            </p>
          </div>

          <div className="bg-[#EBF2FA] text-[#092F68] rounded-2xl border border-[#C6DAEF] p-6 sm:p-7 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-white text-[#164A91] border border-[#C6DAEF] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#092F68]">Internal Quality Assurance Cell (IQAC)</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Conducted in association with the Internal Quality Assurance Cell of B.K. Birla College, Kalyan, upholding
              academic rigour, blind peer-review standards, plagiarism screening, and interdisciplinary scholarly
              collaboration across UG, PG, faculty, and industry delegates.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-[#164A91]">
              <GraduationCap className="w-4 h-4 text-[#D99000]" />
              <span>Empowered Autonomous Quality Assurance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
