import { FormEvent, useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONFERENCE_INFO, CONTACT_COORDINATORS } from '../data/conferenceData';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [sentPreview, setSentPreview] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONFERENCE_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !message.trim()) {
      setErrorMsg('Please enter your name and your query message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid return email address.');
      return;
    }

    setSentPreview(true);
  };

  const mailtoUrl = `mailto:${CONFERENCE_INFO.email}?subject=${encodeURIComponent(
    subject.trim() || `R-Con 2027 Inquiry from ${name.trim()}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
  )}`;

  return (
    <section id="contact" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#164A91]">
            For Query &amp; Venue Information
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#092F68]">
            Contact &amp; Conference Venue
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Reach out to our conference coordinators for paper submission, CMT Paper ID, or registration queries.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Venue, Official Email & 6 Coordinator Phones */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#F5F7FA] border border-slate-200 rounded-2xl p-6 space-y-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#EBF2FA] text-[#164A91] border border-[#C6DAEF] flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#092F68]">Conference Venue</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Seminar Hall, IT Building,
                  <br />
                  B.K. Birla College (Empowered Autonomous Status), Kalyan
                </p>
              </div>

              <div className="bg-[#F5F7FA] border border-slate-200 rounded-2xl p-6 space-y-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#EBF2FA] text-[#164A91] border border-[#C6DAEF] flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#092F68]">Official Conference Email</h3>
                <a
                  href={`mailto:${CONFERENCE_INFO.email}`}
                  className="block text-sm font-semibold text-[#164A91] break-all hover:underline"
                >
                  {CONFERENCE_INFO.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#092F68] pt-1 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#164A91]" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy email address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Coordinator Phone Directory */}
            <div className="bg-[#F5F7FA] border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-4">
              <h3 className="text-base font-bold text-[#092F68]">Conference Coordinators (For Queries)</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {CONTACT_COORDINATORS.map((coord) => (
                  <a
                    key={coord.name}
                    href={coord.href}
                    className="flex items-center justify-between gap-3 bg-white hover:bg-[#EBF2FA] border border-slate-200 rounded-xl px-4 py-3 transition-colors group"
                  >
                    <div>
                      <div className="text-sm font-bold text-[#092F68]">{coord.name}</div>
                      <div className="font-[family-name:var(--font-mono)] text-xs text-slate-600 tabular-nums mt-0.5">
                        {coord.phone}
                      </div>
                    </div>
                    <Phone className="w-4 h-4 text-[#164A91] group-hover:text-[#092F68] shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Validated Query Composer */}
          <div className="lg:col-span-5 bg-[#F5F7FA] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="border-b border-slate-200 pb-4">
              <p className="text-xs font-semibold text-[#164A91]">Send an Inquiry</p>
              <h3 className="text-xl font-bold text-[#092F68] mt-0.5">Write to Organising Team</h3>
            </div>

            {sentPreview ? (
              <div className="space-y-4 bg-white border border-slate-200 rounded-xl p-5">
                <p className="text-sm font-bold text-[#092F68]">Your inquiry is ready to dispatch</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Click below to open your email client addressed to{' '}
                  <strong className="text-[#092F68]">{CONFERENCE_INFO.email}</strong> with your query pre-filled.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 bg-[#F5A900] hover:bg-[#E09A00] text-[#092F68] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send via Email Client</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSentPreview(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    New Query
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="bg-red-50 border border-red-200 text-red-800 text-xs rounded-xl px-3.5 py-2.5"
                  >
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@institution.edu"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                    Subject / CMT Paper ID
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Track 2 Paper Submission Query"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your question regarding submission, tracks, or registration..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#164A91] hover:bg-[#092F68] text-white font-bold text-sm py-3 rounded-xl transition-colors cursor-pointer"
                >
                  Prepare Email Query
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
