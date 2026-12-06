import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, CreditCard, Landmark, Mail, QrCode, ShieldAlert } from 'lucide-react';
import {
  BANK_DETAILS,
  CONFERENCE_INFO,
  CONFERENCE_TRACKS,
  REGISTRATION_FEES,
} from '../data/conferenceData';

interface RegistrationSectionProps {
  preselectedTrackId: number | null;
}

interface RegistrationConfirmation {
  fullName: string;
  email: string;
  phone: string;
  affiliation: string;
  categoryLabel: string;
  feeDisplay: string;
  trackLabel: string;
  mode: string;
  cmtPaperId: string;
  neftRef: string;
  coAuthors: string;
  submittedAt: string;
}

export default function RegistrationSection({ preselectedTrackId }: RegistrationSectionProps) {
  const [regionTab, setRegionTab] = useState<'Indian' | 'International'>('Indian');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Registration Form State
  const [categoryId, setCategoryId] = useState<string>('indian-students');
  const [trackId, setTrackId] = useState<number>(preselectedTrackId ?? 1);
  const [mode, setMode] = useState<'In-Person (Kalyan Campus)' | 'Online (Hybrid Mode)'>('In-Person (Kalyan Campus)');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [coAuthors, setCoAuthors] = useState('');
  const [cmtPaperId, setCmtPaperId] = useState('');
  const [neftRef, setNeftRef] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<RegistrationConfirmation | null>(null);

  useEffect(() => {
    if (preselectedTrackId) {
      setTrackId(preselectedTrackId);
    }
  }, [preselectedTrackId]);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const selectedFee = REGISTRATION_FEES.find((f) => f.id === categoryId) ?? REGISTRATION_FEES[0];
  const selectedTrack = CONFERENCE_TRACKS.find((t) => t.id === trackId) ?? CONFERENCE_TRACKS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !affiliation.trim() || !phone.trim()) {
      setErrorMsg('Please complete your full name, institution/organisation, and contact number.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address for registration confirmation.');
      return;
    }

    const receipt: RegistrationConfirmation = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      affiliation: affiliation.trim(),
      categoryLabel: `${selectedFee.region} — ${selectedFee.participantType}`,
      feeDisplay: `${selectedFee.fee} (${selectedFee.unit})`,
      trackLabel: `${selectedTrack.code}: ${selectedTrack.title}`,
      mode,
      cmtPaperId: cmtPaperId.trim() || 'Pending / Not Assigned Yet',
      neftRef: neftRef.trim() || 'To be attached via payment slip scan',
      coAuthors: coAuthors.trim() || 'Individual / Single Author',
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    setConfirmation(receipt);
  };

  const buildMailtoHref = (receipt: RegistrationConfirmation) => {
    const subject = encodeURIComponent(
      `R-Con 2027 Registration & Payment Confirmation — ${receipt.fullName}`
    );
    const body = encodeURIComponent(
      [
        'Dear R-Con 2027 Organising Committee,',
        '',
        'Please find my conference registration and NEFT payment confirmation details below (payment slip scan attached):',
        '',
        `Author Name: ${receipt.fullName}`,
        `Co-Authors: ${receipt.coAuthors}`,
        `Institution / Organisation: ${receipt.affiliation}`,
        `Email: ${receipt.email}`,
        `Phone: ${receipt.phone}`,
        `Participant Category: ${receipt.categoryLabel}`,
        `Applicable Fee: ${receipt.feeDisplay}`,
        `Conference Track: ${receipt.trackLabel}`,
        `Attendance Mode: ${receipt.mode}`,
        `CMT Paper ID: ${receipt.cmtPaperId}`,
        `NEFT Reference / UTR: ${receipt.neftRef}`,
        '',
        'Kindly confirm receipt of registration.',
      ].join('\n')
    );
    return `mailto:${CONFERENCE_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="registration" className="bg-[#F5F7FA] py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header & Currency Region Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#164A91]">
              Registration Charges, Payment &amp; Confirmation
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#092F68]">
              Conference Registration
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Each author, including every co-author, must complete conference registration separately by{' '}
              <strong className="text-[#092F68]">31st January 2027</strong>.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1.5 bg-white border border-slate-200 rounded-xl w-fit shrink-0">
            {(['Indian', 'International'] as const).map((region) => (
              <button
                key={region}
                type="button"
                onClick={() => setRegionTab(region)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  regionTab === region
                    ? 'bg-[#164A91] text-white'
                    : 'text-slate-600 hover:text-[#092F68]'
                }`}
              >
                {region} Delegates
              </button>
            ))}
          </div>
        </div>

        {/* Fee Cards Row */}
        <div className="grid md:grid-cols-2 gap-6">
          {REGISTRATION_FEES.filter((f) => f.region === regionTab).map((fee) => (
            <div
              key={fee.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#164A91]">{fee.region} Participant Category</div>
                <h3 className="text-xl font-bold text-[#092F68]">{fee.participantType}</h3>
                <p className="text-sm text-slate-600">{fee.note}</p>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-4 border-t border-slate-100 pt-5">
                <div>
                  <div className="font-[family-name:var(--font-mono)] text-3xl sm:text-4xl font-bold text-[#092F68] tabular-nums">
                    {fee.fee}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">{fee.unit}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setCategoryId(fee.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                    categoryId === fee.id
                      ? 'bg-[#164A91] text-white'
                      : 'bg-[#F5A900] hover:bg-[#E09A00] text-[#092F68] hover:-translate-y-0.5 hover:shadow-md'
                  }`}
                >
                  {categoryId === fee.id ? 'Selected in Form' : 'Select Category'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Full Comparison Table for Transparency */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-[#EBF2FA]/60 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#092F68]">Complete Fee Schedule</h3>
            <span className="text-xs text-slate-500">All amounts per brochure schedule</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                  <th className="py-3.5 px-6">Delegate Category</th>
                  <th className="py-3.5 px-6">Scope</th>
                  <th className="py-3.5 px-6">Charges</th>
                  <th className="py-3.5 px-6">Basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {REGISTRATION_FEES.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F5F7FA]/70">
                    <td className="py-3.5 px-6 font-semibold text-[#092F68]">{row.participantType}</td>
                    <td className="py-3.5 px-6 text-slate-600">{row.region}</td>
                    <td className="py-3.5 px-6 font-[family-name:var(--font-mono)] font-bold text-[#092F68] tabular-nums">
                      {row.fee}
                    </td>
                    <td className="py-3.5 px-6 text-slate-600">{row.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Split Section: Bank NEFT Details + QR Code | Interactive Registration Slip & Confirmation Helper */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Official NEFT Bank Details & QR Code */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#EBF2FA] text-[#092F68] border border-[#C6DAEF] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-start justify-between gap-3 border-b border-[#C6DAEF] pb-4">
                <div>
                  <p className="text-xs font-semibold text-[#164A91]">NEFT Payment Details of BKBCK</p>
                  <h3 className="text-xl font-bold text-[#092F68] mt-0.5">Bank Transfer Details</h3>
                </div>
                <Landmark className="w-6 h-6 text-[#D99000] shrink-0" />
              </div>

              <dl className="divide-y divide-[#C6DAEF] text-sm">
                {[
                  { key: 'bank', label: 'Bank Name', value: BANK_DETAILS.bankName, copyable: false },
                  { key: 'type', label: 'Account Type', value: BANK_DETAILS.accountType, copyable: false },
                  { key: 'acc', label: 'Account Number', value: BANK_DETAILS.accountNumber, copyable: true },
                  { key: 'ifsc', label: 'IFSC Code', value: BANK_DETAILS.ifscCode, copyable: true },
                  { key: 'branch', label: 'Bank Branch', value: BANK_DETAILS.branch, copyable: false },
                ].map((item) => (
                  <div key={item.key} className="py-3 flex items-center justify-between gap-3">
                    <dt className="text-slate-600">{item.label}</dt>
                    <dd className="flex items-center gap-2 font-[family-name:var(--font-mono)] font-semibold text-[#092F68] tabular-nums">
                      <span>{item.value}</span>
                      {item.copyable && (
                        <button
                          type="button"
                          onClick={() => copyValue(item.key, item.value)}
                          aria-label={`Copy ${item.label}`}
                          className="p-1.5 rounded-lg bg-white hover:bg-[#164A91] text-[#164A91] hover:text-white border border-[#C6DAEF] transition-colors cursor-pointer"
                        >
                          {copiedField === item.key ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="bg-white border border-[#C6DAEF] rounded-xl p-4 text-xs text-slate-700 leading-relaxed flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-[#D99000] shrink-0 mt-0.5" />
                <p>
                  {BANK_DETAILS.confirmationNote}{' '}
                  <button
                    type="button"
                    onClick={() => copyValue('email', CONFERENCE_INFO.email)}
                    className="text-[#164A91] font-semibold underline underline-offset-2 cursor-pointer"
                  >
                    {copiedField === 'email' ? 'Email Copied!' : 'Copy Confirmation Email'}
                  </button>
                </p>
              </div>
            </div>

            {/* Brochure QR Code Card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-5">
              <div className="w-28 h-28 rounded-xl border border-slate-200 p-2 bg-white shrink-0">
                <img
                  src="/assets/registration-qr.png"
                  alt="Official R-Con 2027 Brochure Registration QR Code"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#164A91]">
                  <QrCode className="w-4 h-4" />
                  <span>Brochure Registration QR</span>
                </div>
                <h4 className="text-base font-bold text-[#092F68]">Scan Official Registration Link</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Scan with your mobile device or complete the registration confirmation form alongside to email your
                  NEFT payment slip scan.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Registration & Payment Confirmation Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#164A91]">Delegate Registration &amp; Slip Confirmation</p>
                <h3 className="text-xl font-bold text-[#092F68]">Prepare Registration Confirmation</h3>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-[family-name:var(--font-mono)] font-bold text-[#092F68] bg-[#EBF2FA] border border-[#C6DAEF] px-3 py-1.5 rounded-lg tabular-nums">
                <CreditCard className="w-3.5 h-3.5 text-[#164A91]" />
                <span>{selectedFee.fee}</span>
              </div>
            </div>

            {confirmation ? (
              <div className="space-y-5">
                <div className="bg-[#F5F7FA] border border-slate-200 rounded-xl p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <p className="text-xs font-semibold text-[#164A91]">Registration Summary Generated</p>
                      <h4 className="text-lg font-bold text-[#092F68]">{confirmation.fullName}</h4>
                    </div>
                    <span className="text-xs font-[family-name:var(--font-mono)] text-slate-500">
                      {confirmation.submittedAt}
                    </span>
                  </div>

                  <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-3 text-xs sm:text-sm">
                    <div>
                      <dt className="text-slate-500">Category &amp; Fee</dt>
                      <dd className="font-semibold text-[#092F68]">{confirmation.feeDisplay}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Attendance Mode</dt>
                      <dd className="font-semibold text-[#092F68]">{confirmation.mode}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-slate-500">Selected Track</dt>
                      <dd className="font-semibold text-[#092F68]">{confirmation.trackLabel}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Institution / Organisation</dt>
                      <dd className="font-medium text-slate-800">{confirmation.affiliation}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">CMT Paper ID</dt>
                      <dd className="font-[family-name:var(--font-mono)] text-slate-800">{confirmation.cmtPaperId}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">NEFT / Transaction Ref</dt>
                      <dd className="font-[family-name:var(--font-mono)] text-slate-800">{confirmation.neftRef}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Co-Authors</dt>
                      <dd className="font-medium text-slate-800">{confirmation.coAuthors}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(confirmation)}
                    className="inline-flex items-center gap-2 bg-[#F5A900] hover:bg-[#E09A00] text-[#092F68] font-bold text-sm px-5 py-3 rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Email Slip Confirmation to {CONFERENCE_INFO.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm rounded-xl px-4 py-3"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-category" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                      Participant Category *
                    </label>
                    <select
                      id="reg-category"
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] focus:bg-white"
                    >
                      {REGISTRATION_FEES.map((fee) => (
                        <option key={fee.id} value={fee.id}>
                          {fee.region}: {fee.participantType} ({fee.fee})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="reg-mode" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                      Presentation / Attendance Mode *
                    </label>
                    <select
                      id="reg-mode"
                      value={mode}
                      onChange={(e) =>
                        setMode(e.target.value as 'In-Person (Kalyan Campus)' | 'Online (Hybrid Mode)')
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] focus:bg-white"
                    >
                      <option value="In-Person (Kalyan Campus)">In-Person (Seminar Hall, IT Building)</option>
                      <option value="Online (Hybrid Mode)">Online (Hybrid Mode)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-track" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                    Conference Track *
                  </label>
                  <select
                    id="reg-track"
                    value={trackId}
                    onChange={(e) => setTrackId(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] focus:bg-white"
                  >
                    {CONFERENCE_TRACKS.map((track) => (
                      <option key={track.id} value={track.id}>
                        {track.code}: {track.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-name" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                      Primary Author Full Name *
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Dr. / Ms. / Mr. Full Name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-affiliation" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                      College / Institution / Organisation *
                    </label>
                    <input
                      id="reg-affiliation"
                      type="text"
                      required
                      value={affiliation}
                      onChange={(e) => setAffiliation(e.target.value)}
                      placeholder="e.g., B.K. Birla College, Kalyan"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="author@institution.edu"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-phone" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="reg-cmt" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                      CMT Paper ID (if available)
                    </label>
                    <input
                      id="reg-cmt"
                      type="text"
                      value={cmtPaperId}
                      onChange={(e) => setCmtPaperId(e.target.value)}
                      placeholder="Optional Paper ID"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-neft" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                      NEFT Transaction / UTR Reference
                    </label>
                    <input
                      id="reg-neft"
                      type="text"
                      value={neftRef}
                      onChange={(e) => setNeftRef(e.target.value)}
                      placeholder="Enter UTR after NEFT transfer"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-coauthors" className="block text-xs font-semibold text-[#092F68] mb-1.5">
                    Co-Authors / Team Members (Max. 4 for Student Teams)
                  </label>
                  <input
                    id="reg-coauthors"
                    type="text"
                    value={coAuthors}
                    onChange={(e) => setCoAuthors(e.target.value)}
                    placeholder="Comma-separated co-author names (remember each author registers separately)"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#164A91] focus:bg-white"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Generates a pre-formatted confirmation slip ready to email with your NEFT scan.
                  </p>
                  <button
                    type="submit"
                    className="bg-[#F5A900] hover:bg-[#E09A00] text-[#092F68] font-bold text-sm px-6 py-3 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
                  >
                    Generate Registration Confirmation
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
