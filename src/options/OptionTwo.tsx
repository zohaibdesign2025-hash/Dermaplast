import { FormEvent, useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  FileText,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ScanFace,
  Sparkles,
  Stethoscope,
  UserCheck,
  Video,
  X,
} from 'lucide-react';
import {
  ABOUT_PILLARS,
  DTH_CONSULTATION_DATA,
  HERO_STRIP_ITEMS,
  HOMEPAGE_CONTENT,
  MISSION_VISION_HIGHLIGHTS,
  OPTION_TWO_NAV_ITEMS,
  PROCEDURES_DATA,
  RECRUITMENT_DATA,
  RIGHTS_DATA,
  SERVICES_DATA,
} from '../data/dermaplastContent';

const PROCEDURE_ICONS = {
  'breast-augmentation': Sparkles,
  'cosmetic-eyelid-surgery': Eye,
  'gynaecomastia-en': UserCheck,
  'gynaecomastia-ar': FileText,
  liposuction: Activity,
  rhinoplasty: ScanFace,
} as const;

export default function OptionTwo() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [serviceDetailsOpen, setServiceDetailsOpen] = useState(false);
  const [activeProcedureIdx, setActiveProcedureIdx] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const [portraitSrc, setPortraitSrc] = useState(HOMEPAGE_CONTENT.portraitSrc);

  const [dthDepartment, setDthDepartment] = useState('');
  const [dthFirstName, setDthFirstName] = useState('');
  const [dthLastName, setDthLastName] = useState('');
  const [dthPhone, setDthPhone] = useState('');
  const [dthCpr, setDthCpr] = useState('');
  const [dthEmail, setDthEmail] = useState('');
  const [dthDate, setDthDate] = useState('');
  const [dthTime, setDthTime] = useState('');
  const [dthAgreeTerms, setDthAgreeTerms] = useState(false);
  const [dthAgreeSms, setDthAgreeSms] = useState(false);
  const [dthError, setDthError] = useState('');
  const [dthSubmitted, setDthSubmitted] = useState(false);

  const activeService = SERVICES_DATA.categories[activeServiceIdx];
  const activeProcedure = PROCEDURES_DATA.items[activeProcedureIdx];
  const ActiveProcedureIcon =
    PROCEDURE_ICONS[activeProcedure.id as keyof typeof PROCEDURE_ICONS] ?? Stethoscope;

  const handleSelectService = (idx: number) => {
    setActiveServiceIdx(idx);
    setServiceDetailsOpen(false);
  };

  const toggleAccordion = (idx: number) => {
    setOpenAccordion((prev) => (prev === idx ? null : idx));
  };

  const handleDthSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !dthDepartment ||
      !dthFirstName.trim() ||
      !dthLastName.trim() ||
      !dthPhone.trim() ||
      !dthCpr.trim() ||
      !dthEmail.trim() ||
      !dthDate ||
      !dthTime
    ) {
      setDthError('Please complete all required consultation fields.');
      return;
    }
    if (!dthAgreeTerms || !dthAgreeSms) {
      setDthError('Please agree to both the Terms & Conditions and healthcare communication consent.');
      return;
    }
    setDthError('');
    setDthSubmitted(true);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#14252C] overflow-x-hidden">
      {/* Top Dark Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#042C3A]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 h-16 md:h-20 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Dermaplast Home"
          >
            <img
              src="/assets/dermaplast/logo_white.png"
              alt="Dermaplast logo"
              referrerPolicy="no-referrer"
              className="h-9 md:h-11 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-6 text-[12.5px] 2xl:text-[13px] font-medium text-white/80"
          >
            {OPTION_TWO_NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                className="whitespace-nowrap shrink-0 py-1 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#dth-consultation"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white text-[#042C3A] hover:bg-white/90 px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Video className="w-4 h-4 text-[#064A61] shrink-0" />
              <span>DTH Online Consultation</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
        >
          <div
            className="fixed inset-0 bg-[#032633]/65 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#064A61]/12">
                <img
                  src={HOMEPAGE_CONTENT.logoMobileSrc}
                  alt="Dermaplast logo"
                  referrerPolicy="no-referrer"
                  className="h-10 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-11 h-11 inline-flex items-center justify-center rounded-md text-[#064A61] hover:bg-[#064A61]/8"
                  aria-label="Close navigation"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col divide-y divide-[#064A61]/10">
                {OPTION_TWO_NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.isExternal ? '_blank' : undefined}
                    rel={item.isExternal ? 'noopener noreferrer' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 text-[15px] font-medium text-[#064A61] hover:text-[#042C3A] flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    {item.isExternal && <ArrowUpRight className="w-4 h-4 opacity-50" />}
                  </a>
                ))}
              </nav>

              <a
                href="#dth-consultation"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#064A61] text-white hover:bg-[#042C3A] px-5 py-3 text-sm font-medium transition-colors"
              >
                <Video className="w-4 h-4" />
                <span>DTH Online Consultation</span>
              </a>
            </div>

            <div className="pt-6 mt-6 border-t border-[#064A61]/12 space-y-2 text-sm text-[#064A61]">
              <p className="font-semibold">{HOMEPAGE_CONTENT.appointments.heading}</p>
              <a
                href="tel:+97317822822"
                className="block tabular-nums text-[#14252C]/80 hover:text-[#064A61]"
              >
                Telephone: +973 17 822822
              </a>
              <p className="text-xs text-[#14252C]/65">{HOMEPAGE_CONTENT.appointments.website}</p>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* HERO SECTION */}
        <section
          className="relative overflow-hidden pt-10 md:pt-14 lg:pt-16"
          style={{
            background:
              'radial-gradient(ellipse 75% 85% at 72% 45%, #16728C 0%, #064A61 48%, #042C3A 100%)',
          }}
        >
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-[-8%] top-[-6%] w-[640px] h-[640px] md:w-[760px] md:h-[760px] text-white/[0.06]"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle cx="300" cy="300" r="140" stroke="currentColor" strokeWidth="1" />
            <circle cx="300" cy="300" r="215" stroke="currentColor" strokeWidth="1" />
            <circle cx="300" cy="300" r="290" stroke="currentColor" strokeWidth="1" />
          </svg>

          <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-6 pb-12 lg:pb-24 self-center">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white/90">
                  Dr. Tariq Hospital · Kingdom of Bahrain
                </p>

                <h1
                  className="mt-6 text-white text-[clamp(2.5rem,4.8vw,4.35rem)] leading-[1.03] tracking-[-0.03em] font-medium"
                  style={{ textWrap: 'balance' }}
                >
                  Welcome to{' '}
                  <span className="font-serif italic font-normal tracking-[-0.01em]">
                    Dermaplast.
                  </span>
                </h1>

                <p className="mt-5 text-white/80 text-[15px] sm:text-[17px] leading-[1.6] max-w-md">
                  {HOMEPAGE_CONTENT.leadParagraph}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={HOMEPAGE_CONTENT.viewMoreHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-full bg-white text-[#042C3A] hover:bg-white/95 pl-5 pr-2 py-2 text-[13px] sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{HOMEPAGE_CONTENT.viewMoreLabel}</span>
                    <span className="w-7 h-7 rounded-full bg-[#042C3A] text-white inline-flex items-center justify-center">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </a>

                  <a
                    href="#services"
                    className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 text-[13px] sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {SERVICES_DATA.heading}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 relative flex items-end justify-center lg:justify-end">
                <div className="hidden md:block absolute left-0 xl:left-4 bottom-36 z-20 w-[235px] rounded-2xl bg-[#042C3A]/65 backdrop-blur-md border border-white/15 p-4 text-white shadow-xl">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-white/65">
                    <span>DR. TARIQ SAEED</span>
                    <span className="tabular-nums">1983</span>
                  </div>
                  <p className="mt-1.5 text-[13px] font-medium leading-snug text-white">
                    Plastic, Aesthetic and Laser surgeon.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] text-white/90">
                      Plastic Surgery
                    </span>
                    <span className="rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] text-white/90">
                      Laser Centre
                    </span>
                    <span className="rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[10px] text-white/90">
                      Dermatology
                    </span>
                  </div>
                </div>

                <div className="relative z-10 w-full max-w-[390px] sm:max-w-[440px] lg:max-w-[490px] flex items-end justify-center">
                  <img
                    src={portraitSrc}
                    onError={() => setPortraitSrc(HOMEPAGE_CONTENT.portraitFallbackSrc)}
                    alt={HOMEPAGE_CONTENT.portraitAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[430px] sm:max-h-[480px] lg:max-h-[540px] object-contain object-bottom"
                  />
                </div>

                <a
                  href="#appointments"
                  className="hidden sm:flex flex-col gap-0.5 absolute right-2 md:right-4 bottom-12 z-20 rounded-xl bg-white/95 backdrop-blur-md px-4 py-3 shadow-lg border border-white/60 text-[#042C3A] hover:bg-white transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#064A61]/70">
                    <MapPin className="w-3 h-3" />
                    MANAMA · RIYADAT BRANCH
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#042C3A]">
                    <span>+973 17 822822</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-10"
            style={{
              background:
                'linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0.65) 45%, rgba(255,255,255,0) 100%)',
            }}
          />
        </section>

        {/* SUB-HERO 5-ITEM HORIZONTAL INDEX STRIP */}
        <section aria-label="Quick Navigation" className="bg-white border-b border-[#064A61]/10">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#064A61]/10">
              {HERO_STRIP_ITEMS.map((item) => (
                <a
                  key={item.num}
                  href={item.href}
                  onClick={() => {
                    if (item.serviceIndex !== null) {
                      handleSelectService(item.serviceIndex);
                    }
                  }}
                  className="py-5 px-4 first:pl-0 flex items-baseline gap-2.5 text-[13px] text-[#14252C] hover:text-[#064A61] transition-colors group"
                >
                  <span className="text-[11px] font-medium text-[#064A61]/50 tabular-nums">
                    {item.num}
                  </span>
                  <span className="font-medium group-hover:underline underline-offset-4">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: ABOUT DR. TARIQ SAEED */}
        <section id="about" className="bg-white py-20 md:py-28">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden bg-[#EEF3F5] aspect-[4/4.3]">
                  <img
                    src="/assets/dermaplast/drtariq-61.jpg"
                    alt="Dermaplast Patient Care"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#064A61]/75">
                  DR. TARIQ SAEED
                </p>

                <h2
                  className="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] tracking-[-0.03em] font-medium text-[#14252C]"
                  style={{ textWrap: 'balance' }}
                >
                  Plastic surgery{' '}
                  <span className="font-serif italic font-normal text-[#064A61]">
                    at its best.
                  </span>
                </h2>

                <p className="mt-6 text-[#384D55] text-[15px] sm:text-[16px] leading-[1.7] max-w-2xl">
                  {HOMEPAGE_CONTENT.bioParagraph}
                </p>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {ABOUT_PILLARS.map((pillar) => (
                    <div key={pillar.title} className="pt-4 border-t border-[#064A61]/20">
                      <p className="text-[11px] font-medium text-[#064A61]/60">
                        {pillar.kicker}
                      </p>
                      <h3 className="mt-1 text-[15px] font-semibold text-[#14252C]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[1.6] text-[#4C626B]">
                        {pillar.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 pt-7 border-t border-[#064A61]/10 flex flex-wrap items-center justify-between gap-6">
                  <div className="flex flex-wrap items-center gap-8">
                    {HOMEPAGE_CONTENT.accreditations.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center opacity-95 hover:opacity-100 transition-opacity"
                        aria-label={item.name}
                      >
                        <img
                          src={item.src}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-14 sm:h-16 w-auto object-contain"
                        />
                      </a>
                    ))}
                  </div>

                  <a
                    href={HOMEPAGE_CONTENT.viewMoreHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#064A61]/25 text-[#064A61] hover:bg-[#064A61] hover:text-white px-5 py-2 text-[13px] font-medium transition-colors"
                  >
                    <span>{HOMEPAGE_CONTENT.viewMoreLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: SERVICES */}
        <section id="services" className="bg-white py-20 md:py-28 border-t border-[#064A61]/10">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#064A61]/75">
                  SERVICES
                </p>
                <h2
                  className="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] tracking-[-0.03em] font-medium text-[#14252C]"
                  style={{ textWrap: 'balance' }}
                >
                  Three areas of care, designed to work{' '}
                  <span className="font-serif italic font-normal text-[#064A61]">
                    together.
                  </span>
                </h2>
              </div>

              <p className="text-[14px] leading-[1.6] text-[#4C626B] max-w-xs">
                {SERVICES_DATA.buildingCaption}. Select a department and click View More to explore available procedures.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-6">
                <div className="divide-y divide-[#064A61]/12 border-y border-[#064A61]/12">
                  {SERVICES_DATA.categories.map((cat, idx) => {
                    const isActive = idx === activeServiceIdx;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectService(idx)}
                        className="w-full py-6 text-left flex items-center justify-between gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
                      >
                        <div className="flex items-baseline gap-5">
                          <span className="text-xs font-medium text-[#064A61]/50 tabular-nums shrink-0">
                            {cat.number}
                          </span>
                          <div>
                            <h3
                              className={`text-xl sm:text-2xl font-medium tracking-[-0.02em] transition-colors ${
                                isActive
                                  ? 'text-[#064A61]'
                                  : 'text-[#14252C] group-hover:text-[#064A61]'
                              }`}
                            >
                              {cat.titleEn}
                            </h3>
                            <p className="mt-1 text-[13px] text-[#4C626B]">
                              {cat.summary}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? 'bg-[#064A61] text-white'
                              : 'border border-[#064A61]/20 text-[#064A61] group-hover:border-[#064A61]'
                          }`}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 rounded-2xl bg-[#EEF3F5] p-6 sm:p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="text-sm font-semibold uppercase tracking-[0.06em] text-[#064A61]">
                      {activeService.number} · {activeService.titleEn}
                    </h4>
                  </div>

                  <p className="mt-3 text-[14px] leading-[1.65] text-[#384D55]">
                    {activeService.detailSummary}
                  </p>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setServiceDetailsOpen((prev) => !prev)}
                      aria-expanded={serviceDetailsOpen}
                      className="inline-flex items-center gap-2 rounded-full bg-[#064A61] text-white hover:bg-[#042C3A] px-5 py-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
                    >
                      <span>{serviceDetailsOpen ? 'Show Less' : 'View More'}</span>
                      {serviceDetailsOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {serviceDetailsOpen && (
                    <ul className="mt-6 pt-5 border-t border-[#064A61]/12 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {activeService.items.map((srv) => (
                        <li
                          key={srv.en}
                          className="flex items-center gap-2 text-[13.5px] font-medium text-[#14252C]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#064A61] shrink-0" />
                          <span>{srv.en}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden bg-[#EEF3F5]">
                  <div className="relative aspect-[4/3.4] overflow-hidden">
                    <img
                      src={activeService.image}
                      alt={activeService.titleEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute top-5 left-5 rounded-full bg-[#042C3A]/80 backdrop-blur-md text-white px-3.5 py-1.5 text-xs font-medium tabular-nums">
                      {activeService.number} — {activeService.titleEn}
                    </span>
                  </div>

                  <div className="p-6 bg-white border border-t-0 border-[#064A61]/12 rounded-b-3xl flex items-center justify-between gap-4">
                    <p className="text-[13px] sm:text-sm text-[#4C626B]">
                      {SERVICES_DATA.buildingCaption} · {activeService.titleEn}
                    </p>
                    <a
                      href="#appointments"
                      className="inline-flex items-center gap-2 rounded-full border border-[#064A61]/25 px-4 py-1.5 text-xs font-medium text-[#064A61] hover:bg-[#064A61] hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Appointments</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: MISSION & VISION ROUNDED MIST CONTAINER */}
        <section className="py-8 md:py-12">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="rounded-3xl bg-[#EDF2F4] p-8 sm:p-12 lg:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#064A61]/75">
                    ABOUT US
                  </p>
                  <h2
                    className="mt-3 text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.1] tracking-[-0.03em] font-medium text-[#14252C]"
                    style={{ textWrap: 'balance' }}
                  >
                    What it means to choose{' '}
                    <span className="font-serif italic font-normal text-[#064A61]">
                      Dermaplast.
                    </span>
                  </h2>
                  <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.65] text-[#4C626B]">
                    {HOMEPAGE_CONTENT.leadParagraph}
                  </p>

                  <div className="mt-7 relative rounded-2xl overflow-hidden border border-[#064A61]/10 bg-[#042C3A] aspect-[2/1]">
                    <img
                      src={SERVICES_DATA.buildingImage}
                      alt={SERVICES_DATA.buildingCaption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(4, 44, 58, 0.88) 0%, rgba(4, 44, 58, 0.4) 55%, transparent 100%)',
                      }}
                    />
                    <p className="absolute inset-x-0 bottom-0 px-4 py-3 text-xs font-medium text-white">
                      {SERVICES_DATA.buildingCaption}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 divide-y divide-[#064A61]/12 border-t border-b border-[#064A61]/12">
                  {MISSION_VISION_HIGHLIGHTS.map((row) => (
                    <div
                      key={row.num}
                      className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-baseline"
                    >
                      <span className="sm:col-span-1 text-xs font-medium text-[#064A61]/55 tabular-nums">
                        {row.num}
                      </span>
                      <h3 className="sm:col-span-4 text-[15px] font-semibold text-[#14252C]">
                        {row.title}
                      </h3>
                      <p className="sm:col-span-7 text-[13.5px] leading-[1.65] text-[#4C626B]">
                        {row.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: PROCEDURES */}
        <section id="procedures" className="bg-white py-20 md:py-28">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#064A61]/75">
                {PROCEDURES_DATA.heading.toUpperCase()}
              </p>
              <h2
                className="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] tracking-[-0.03em] font-medium text-[#14252C]"
                style={{ textWrap: 'balance' }}
              >
                One place for aesthetic and{' '}
                <span className="font-serif italic font-normal text-[#064A61]">
                  specialized
                </span>{' '}
                procedures.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              <div className="lg:col-span-6 relative rounded-3xl overflow-hidden min-h-[440px] bg-[#042C3A] flex items-end">
                <img
                  src="/assets/dermaplast/drtariq-7.jpg"
                  alt="Dr. Tariq Saeed performing surgical procedure"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(4, 44, 58, 0.92) 0%, rgba(6, 74, 97, 0.35) 60%, transparent 100%)',
                  }}
                />

                <div className="relative z-10 m-5 sm:m-6 w-full rounded-2xl bg-[#042C3A]/75 backdrop-blur-md border border-white/15 p-5 sm:p-6 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-white/12 border border-white/15 inline-flex items-center justify-center text-white shrink-0">
                        <ActiveProcedureIcon className="w-4 h-4" />
                      </span>
                      <h3 className="text-lg sm:text-xl font-medium">
                        {activeProcedure.titleEn ?? activeProcedure.title}
                      </h3>
                    </div>
                    <span className="text-xs text-white/60 tabular-nums">
                      {activeProcedure.number}
                    </span>
                  </div>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-white/85">
                    {activeProcedure.descriptionEn ?? activeProcedure.description}
                  </p>
                  {activeProcedure.bullets && (
                    <ul className="mt-3 space-y-1 text-[12.5px] leading-[1.55] text-white/80 list-disc pl-5">
                      {activeProcedure.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-4">
                    <a
                      href={activeProcedure.pdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#042C3A] hover:bg-white/90 px-4 py-1.5 text-xs font-medium transition-colors"
                    >
                      <span>{PROCEDURES_DATA.viewMoreLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="rounded-2xl bg-[#064A61] text-white p-6 sm:p-7">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.08em] text-white/70">
                    <span>SELECTED PROCEDURE</span>
                    <span className="tabular-nums">{activeProcedure.number}</span>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-white/12 border border-white/15 inline-flex items-center justify-center text-white shrink-0">
                      <ActiveProcedureIcon className="w-5 h-5" />
                    </span>
                    <h3 className="text-2xl font-medium tracking-[-0.02em]">
                      {activeProcedure.titleEn ?? activeProcedure.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                    {activeProcedure.shortDescEn ?? activeProcedure.shortDesc}
                  </p>
                </div>

                <div className="flex items-center justify-center py-1 text-xs text-[#064A61]/70 gap-1.5">
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>All Dermaplast Procedures</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
                  {PROCEDURES_DATA.items.map((proc, idx) => {
                    const isSelected = idx === activeProcedureIdx;
                    const ProcIcon =
                      PROCEDURE_ICONS[proc.id as keyof typeof PROCEDURE_ICONS] ?? Stethoscope;
                    const displayTitle = proc.titleEn ?? proc.title;
                    const displayShortDesc = proc.shortDescEn ?? proc.shortDesc;

                    return (
                      <div
                        key={proc.id}
                        onClick={() => setActiveProcedureIdx(idx)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveProcedureIdx(idx);
                          }
                        }}
                        className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between cursor-pointer transition-colors ${
                          isSelected
                            ? 'border-[#064A61] bg-[#EDF2F4]'
                            : 'border-[#064A61]/12 bg-white hover:border-[#064A61]/40'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors ${
                                isSelected
                                  ? 'bg-[#064A61] text-white'
                                  : 'bg-[#EDF2F4] text-[#064A61]'
                              }`}
                            >
                              <ProcIcon className="w-4 h-4" />
                            </span>
                            <span className="text-[11px] font-medium text-[#064A61]/55 tabular-nums">
                              {proc.number}
                            </span>
                          </div>
                          <h4 className="mt-3 text-[15px] font-semibold text-[#14252C]">
                            {displayTitle}
                          </h4>
                          <p className="mt-1 text-[12.5px] leading-[1.55] text-[#4C626B]">
                            {displayShortDesc}
                          </p>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-[#064A61]/10 flex justify-end">
                          <a
                            href={proc.pdfHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#064A61] hover:underline underline-offset-4"
                          >
                            <span>{PROCEDURES_DATA.viewMoreLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: RECRUITMENT & RIGHTS & RESPONSIBILITIES ACCORDION */}
        <section
          id="rights"
          className="bg-white py-20 md:py-24 border-t border-[#064A61]/10"
        >
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#064A61]/75">
                  RIGHTS & RECRUITMENT
                </p>
                <h2
                  className="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] tracking-[-0.03em] font-medium text-[#14252C]"
                  style={{ textWrap: 'balance' }}
                >
                  Policies & careers,{' '}
                  <span className="font-serif italic font-normal text-[#064A61]">
                    answered.
                  </span>
                </h2>

                <p className="mt-4 text-[14px] leading-[1.65] text-[#4C626B] max-w-sm">
                  {RIGHTS_DATA.heading}.{' '}
                  <a
                    href={RIGHTS_DATA.arabicHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#064A61] underline underline-offset-4"
                  >
                    {RIGHTS_DATA.arabicLabel}
                  </a>
                </p>

                <div
                  id="recruitment"
                  className="mt-8 rounded-2xl bg-[#EDF2F4] p-6 border border-[#064A61]/10"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#064A61]">
                    {RECRUITMENT_DATA.heading}
                  </p>
                  <p className="mt-2 text-[13.5px] text-[#384D55]">
                    {RECRUITMENT_DATA.intro}
                  </p>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[13px] font-medium text-[#14252C]">
                    {RECRUITMENT_DATA.positions.map((pos) => (
                      <li key={pos}>{pos}</li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-4 border-t border-[#064A61]/12 text-[12.5px] text-[#4C626B] space-y-1">
                    <p className="font-medium text-[#14252C]">{RECRUITMENT_DATA.submitIntro}</p>
                    <p>{RECRUITMENT_DATA.address}</p>
                    <p className="tabular-nums">
                      Telephone:{' '}
                      <a
                        href={`tel:${RECRUITMENT_DATA.telephone.replace(/\s+/g, '')}`}
                        className="text-[#064A61] font-medium hover:underline"
                      >
                        {RECRUITMENT_DATA.telephone}
                      </a>{' '}
                      · Fax: {RECRUITMENT_DATA.fax}
                    </p>
                    <p>
                      {RECRUITMENT_DATA.emails.map((email, i) => (
                        <span key={email}>
                          <a
                            href={`mailto:${email}`}
                            className="text-[#064A61] font-medium hover:underline"
                          >
                            {email}
                          </a>
                          {i === 0 ? ' · ' : ''}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3">
                <div className="rounded-2xl border border-[#064A61]/12 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(0)}
                    aria-expanded={openAccordion === 0}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-[#14252C]">
                      {RIGHTS_DATA.rightsHeading}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
                        openAccordion === 0
                          ? 'bg-[#064A61] text-white'
                          : 'bg-[#EDF2F4] text-[#064A61]'
                      }`}
                    >
                      {openAccordion === 0 ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {openAccordion === 0 && (
                    <div className="px-6 pb-6 border-t border-[#064A61]/8 pt-4">
                      <ol className="space-y-2.5 text-[13.5px] leading-[1.65] text-[#4C626B]">
                        {RIGHTS_DATA.rights.map((right, i) => (
                          <li key={right} className="flex gap-3">
                            <span className="text-xs font-semibold text-[#064A61] tabular-nums shrink-0 pt-0.5">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span>{right}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-[#064A61]/12 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(1)}
                    aria-expanded={openAccordion === 1}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-[#14252C]">
                      {RIGHTS_DATA.responsibilitiesHeading}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
                        openAccordion === 1
                          ? 'bg-[#064A61] text-white'
                          : 'bg-[#EDF2F4] text-[#064A61]'
                      }`}
                    >
                      {openAccordion === 1 ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {openAccordion === 1 && (
                    <div className="px-6 pb-6 border-t border-[#064A61]/8 pt-4">
                      <ol className="space-y-2.5 text-[13.5px] leading-[1.65] text-[#4C626B]">
                        {RIGHTS_DATA.responsibilities.map((resp, i) => (
                          <li key={resp} className="flex gap-3">
                            <span className="text-xs font-semibold text-[#064A61] tabular-nums shrink-0 pt-0.5">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-[#064A61]/12 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(2)}
                    aria-expanded={openAccordion === 2}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-[#14252C]">
                      {RIGHTS_DATA.jciHeading}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
                        openAccordion === 2
                          ? 'bg-[#064A61] text-white'
                          : 'bg-[#EDF2F4] text-[#064A61]'
                      }`}
                    >
                      {openAccordion === 2 ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {openAccordion === 2 && (
                    <div className="px-6 pb-6 border-t border-[#064A61]/8 pt-4 space-y-3 text-[13.5px] leading-[1.65] text-[#4C626B]">
                      <p>{RIGHTS_DATA.jciIntro}</p>
                      <p className="font-medium text-[#064A61]">
                        To contact JCI, email{' '}
                        <a
                          href={`mailto:${RIGHTS_DATA.jciEmail}`}
                          className="underline underline-offset-4"
                        >
                          {RIGHTS_DATA.jciEmail}
                        </a>{' '}
                        with the following information:
                      </p>
                      <ul className="list-disc pl-5 space-y-1">
                        {RIGHTS_DATA.jciBullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                      <p>{RIGHTS_DATA.jciClosing}</p>
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-[#064A61]/12 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleAccordion(3)}
                    aria-expanded={openAccordion === 3}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-[#14252C]">
                      Hospital Accreditations — Joint Commission International (JCI) & NHRA Bahrain
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
                        openAccordion === 3
                          ? 'bg-[#064A61] text-white'
                          : 'bg-[#EDF2F4] text-[#064A61]'
                      }`}
                    >
                      {openAccordion === 3 ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  {openAccordion === 3 && (
                    <div className="px-6 pb-6 border-t border-[#064A61]/8 pt-5 flex flex-wrap items-center gap-8">
                      {HOMEPAGE_CONTENT.accreditations.map((acc) => (
                        <a
                          key={acc.name}
                          href={acc.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-3 hover:opacity-85 transition-opacity"
                        >
                          <img
                            src={acc.src}
                            alt={acc.name}
                            referrerPolicy="no-referrer"
                            className="h-14 w-auto object-contain"
                          />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6B: DTH ONLINE CONSULTATION */}
        <section id="dth-consultation" className="pb-16 md:pb-20">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="rounded-3xl bg-[#EDF2F4] border border-[#064A61]/10 p-7 sm:p-10 lg:p-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#064A61]/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#064A61]">
                    <Video className="w-3.5 h-3.5" />
                    <span>VIDEO CONSULTATION</span>
                  </div>

                  <h2
                    className="mt-4 text-[clamp(1.9rem,3.3vw,2.85rem)] leading-[1.08] tracking-[-0.03em] font-medium text-[#14252C]"
                    style={{ textWrap: 'balance' }}
                  >
                    DTH Online{' '}
                    <span className="font-serif italic font-normal text-[#064A61]">
                      Consultation.
                    </span>
                  </h2>

                  <p className="mt-4 text-[14.5px] leading-[1.65] text-[#4C626B] max-w-md">
                    {DTH_CONSULTATION_DATA.description}
                  </p>

                  <div className="mt-8 space-y-4">
                    <div className="rounded-2xl bg-white p-4 border border-[#064A61]/10 flex items-start gap-3.5">
                      <span className="w-9 h-9 rounded-xl bg-[#EDF2F4] text-[#064A61] inline-flex items-center justify-center shrink-0">
                        <Stethoscope className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[13.5px] font-semibold text-[#14252C]">
                          Select Department
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-[#4C626B]">
                          Available for Plastic Surgery and Dermatology consultations.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-[#064A61]/10 flex items-start gap-3.5">
                      <span className="w-9 h-9 rounded-xl bg-[#EDF2F4] text-[#064A61] inline-flex items-center justify-center shrink-0">
                        <Calendar className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[13.5px] font-semibold text-[#14252C]">
                          Choose Preferred Date &amp; Time
                        </p>
                        <p className="mt-0.5 text-[12.5px] text-[#4C626B]">
                          Schedule your video appointment and proceed directly to online payment.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7">
                    <a
                      href={DTH_CONSULTATION_DATA.externalHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-[#064A61] hover:underline underline-offset-4"
                    >
                      <span>Open Official DTH Online Consultation Page</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-2xl bg-white border border-[#064A61]/12 p-6 sm:p-8 shadow-xs">
                    {dthSubmitted ? (
                      <div className="py-6 space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#EDF2F4] text-[#064A61] inline-flex items-center justify-center">
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-[#14252C]">
                          Consultation Details Prepared
                        </h3>
                        <p className="text-sm leading-[1.65] text-[#4C626B]">
                          Thank you, {dthFirstName} {dthLastName}. Your{' '}
                          <span className="font-medium text-[#14252C]">{dthDepartment}</span>{' '}
                          video consultation request for{' '}
                          <span className="font-medium text-[#14252C]">
                            {dthDate} at {dthTime}
                          </span>{' '}
                          is ready. Please complete payment on the official Dr. Tariq Hospital portal.
                        </p>
                        <div className="pt-2 flex flex-wrap items-center gap-3">
                          <a
                            href={DTH_CONSULTATION_DATA.externalHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#064A61] text-white hover:bg-[#042C3A] px-5 py-2.5 text-xs font-medium transition-colors"
                          >
                            <span>Proceed to DTH Payment Portal</span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                          <button
                            type="button"
                            onClick={() => setDthSubmitted(false)}
                            className="inline-flex items-center justify-center rounded-full border border-[#064A61]/25 text-[#064A61] hover:bg-[#EDF2F4] px-4 py-2.5 text-xs font-medium transition-colors"
                          >
                            Edit Details
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleDthSubmit} className="space-y-4" noValidate>
                        <div>
                          <label
                            htmlFor="dth-department"
                            className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#064A61] mb-1.5"
                          >
                            Select Service
                          </label>
                          <select
                            id="dth-department"
                            value={dthDepartment}
                            onChange={(e) => setDthDepartment(e.target.value)}
                            className="w-full h-11 rounded-xl border border-[#064A61]/20 bg-[#F8FAFB] px-3.5 text-sm text-[#14252C] focus:outline-none focus:border-[#064A61] focus:bg-white"
                          >
                            <option value="">Select Department</option>
                            {DTH_CONSULTATION_DATA.departments.map((dept) => (
                              <option key={dept} value={dept}>
                                {dept}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="dth-first-name"
                              className="block text-xs font-medium text-[#384D55] mb-1.5"
                            >
                              First Name
                            </label>
                            <input
                              id="dth-first-name"
                              type="text"
                              placeholder="First Name"
                              value={dthFirstName}
                              onChange={(e) => setDthFirstName(e.target.value)}
                              className="w-full h-11 rounded-xl border border-[#064A61]/20 bg-[#F8FAFB] px-3.5 text-sm text-[#14252C] placeholder:text-[#4C626B]/55 focus:outline-none focus:border-[#064A61] focus:bg-white"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="dth-last-name"
                              className="block text-xs font-medium text-[#384D55] mb-1.5"
                            >
                              Last Name
                            </label>
                            <input
                              id="dth-last-name"
                              type="text"
                              placeholder="Last Name"
                              value={dthLastName}
                              onChange={(e) => setDthLastName(e.target.value)}
                              className="w-full h-11 rounded-xl border border-[#064A61]/20 bg-[#F8FAFB] px-3.5 text-sm text-[#14252C] placeholder:text-[#4C626B]/55 focus:outline-none focus:border-[#064A61] focus:bg-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="dth-phone"
                              className="block text-xs font-medium text-[#384D55] mb-1.5"
                            >
                              Phone
                            </label>
                            <input
                              id="dth-phone"
                              type="tel"
                              placeholder="Phone"
                              value={dthPhone}
                              onChange={(e) => setDthPhone(e.target.value)}
                              className="w-full h-11 rounded-xl border border-[#064A61]/20 bg-[#F8FAFB] px-3.5 text-sm text-[#14252C] placeholder:text-[#4C626B]/55 focus:outline-none focus:border-[#064A61] focus:bg-white"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="dth-cpr"
                              className="block text-xs font-medium text-[#384D55] mb-1.5"
                            >
                              CPR number
                            </label>
                            <input
                              id="dth-cpr"
                              type="text"
                              placeholder="CPR number"
                              value={dthCpr}
                              onChange={(e) => setDthCpr(e.target.value)}
                              className="w-full h-11 rounded-xl border border-[#064A61]/20 bg-[#F8FAFB] px-3.5 text-sm text-[#14252C] placeholder:text-[#4C626B]/55 focus:outline-none focus:border-[#064A61] focus:bg-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="dth-email"
                            className="block text-xs font-medium text-[#384D55] mb-1.5"
                          >
                            Email
                          </label>
                          <input
                            id="dth-email"
                            type="email"
                            placeholder="Email"
                            value={dthEmail}
                            onChange={(e) => setDthEmail(e.target.value)}
                            className="w-full h-11 rounded-xl border border-[#064A61]/20 bg-[#F8FAFB] px-3.5 text-sm text-[#14252C] placeholder:text-[#4C626B]/55 focus:outline-none focus:border-[#064A61] focus:bg-white"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="dth-date"
                              className="block text-xs font-medium text-[#384D55] mb-1.5"
                            >
                              Preferred Date
                            </label>
                            <div className="relative">
                              <input
                                id="dth-date"
                                type="date"
                                value={dthDate}
                                onChange={(e) => setDthDate(e.target.value)}
                                className="w-full h-11 rounded-xl border border-[#064A61]/20 bg-[#F8FAFB] px-3.5 text-sm text-[#14252C] focus:outline-none focus:border-[#064A61] focus:bg-white"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="dth-time"
                              className="block text-xs font-medium text-[#384D55] mb-1.5"
                            >
                              Preferred Time
                            </label>
                            <div className="relative">
                              <Clock className="pointer-events-none w-4 h-4 text-[#064A61]/50 absolute right-3.5 top-1/2 -translate-y-1/2" />
                              <input
                                id="dth-time"
                                type="time"
                                value={dthTime}
                                onChange={(e) => setDthTime(e.target.value)}
                                className="w-full h-11 rounded-xl border border-[#064A61]/20 bg-[#F8FAFB] pl-3.5 pr-10 text-sm text-[#14252C] focus:outline-none focus:border-[#064A61] focus:bg-white"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="pt-2 space-y-2.5 text-[12.5px] leading-[1.55] text-[#4C626B]">
                          <label className="flex items-start gap-2.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={dthAgreeTerms}
                              onChange={(e) => setDthAgreeTerms(e.target.checked)}
                              className="mt-1 w-4 h-4 rounded border-[#064A61]/30 accent-[#064A61] shrink-0"
                            />
                            <span>
                              I Agree to the{' '}
                              <a
                                href={DTH_CONSULTATION_DATA.termsHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium text-[#064A61] underline underline-offset-2"
                              >
                                Terms &amp; Conditions
                              </a>{' '}
                              for Video Online Consultation service offered by Derma Plast
                            </span>
                          </label>

                          <label className="flex items-start gap-2.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={dthAgreeSms}
                              onChange={(e) => setDthAgreeSms(e.target.checked)}
                              className="mt-1 w-4 h-4 rounded border-[#064A61]/30 accent-[#064A61] shrink-0"
                            />
                            <span>{DTH_CONSULTATION_DATA.smsConsentLabel}</span>
                          </label>
                        </div>

                        {dthError && (
                          <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                            {dthError}
                          </p>
                        )}

                        <div className="pt-2">
                          <button
                            type="submit"
                            className="inline-flex items-center gap-2.5 rounded-full bg-[#064A61] text-white hover:bg-[#042C3A] px-6 py-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
                          >
                            <Video className="w-4 h-4" />
                            <span>{DTH_CONSULTATION_DATA.submitLabel}</span>
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: APPOINTMENTS DARK TEAL CTA BANNER */}
        <section id="appointments" className="pb-20 md:pb-24">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
            <div
              className="rounded-3xl text-white p-8 sm:p-12 lg:p-16 overflow-hidden relative"
              style={{
                background:
                  'radial-gradient(ellipse 80% 90% at 85% 25%, #16728C 0%, #064A61 52%, #042C3A 100%)',
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/70">
                    {HOMEPAGE_CONTENT.appointments.heading.toUpperCase()}
                  </p>
                  <h2
                    className="mt-3 text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.06] tracking-[-0.03em] font-medium text-white"
                    style={{ textWrap: 'balance' }}
                  >
                    Ready when{' '}
                    <span className="font-serif italic font-normal">
                      you are.
                    </span>
                  </h2>
                  <p className="mt-4 text-white/80 text-[15px] leading-[1.65] max-w-md">
                    {HOMEPAGE_CONTENT.leadParagraph}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a
                      href="tel:+97317822822"
                      className="inline-flex items-center gap-3 rounded-full bg-white text-[#042C3A] hover:bg-white/95 pl-5 pr-2 py-2 text-[13px] sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                    >
                      <span className="tabular-nums">+973 17 822822</span>
                      <span className="w-7 h-7 rounded-full bg-[#042C3A] text-white inline-flex items-center justify-center">
                        <Phone className="w-3.5 h-3.5" />
                      </span>
                    </a>

                    <a
                      href={HOMEPAGE_CONTENT.social.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 text-[13px] sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={HOMEPAGE_CONTENT.social.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 text-[13px] sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-6 rounded-2xl bg-[#042C3A]/55 backdrop-blur-md border border-white/15 p-6 sm:p-7">
                  <dl className="divide-y divide-white/12">
                    {HOMEPAGE_CONTENT.appointments.rows.map((row) => (
                      <div
                        key={row.label}
                        className="py-3 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                      >
                        <dt className="sm:col-span-4 text-[13px] text-white/65">
                          {row.label}
                        </dt>
                        <dd className="sm:col-span-8 flex flex-wrap gap-x-5 gap-y-1 text-[14px] font-medium text-white tabular-nums">
                          {row.values.map((val) => {
                            if (row.type === 'tel') {
                              return (
                                <a
                                  key={val}
                                  href={`tel:${val.replace(/\s+/g, '')}`}
                                  className="hover:underline underline-offset-4"
                                >
                                  {val}
                                </a>
                              );
                            }
                            if (row.type === 'sms') {
                              return (
                                <a
                                  key={val}
                                  href={`sms:${val.replace(/\s+/g, '')}`}
                                  className="hover:underline underline-offset-4"
                                >
                                  {val}
                                </a>
                              );
                            }
                            if (row.type === 'email') {
                              return (
                                <a
                                  key={val}
                                  href={`mailto:${val}`}
                                  className="hover:underline underline-offset-4 break-all"
                                >
                                  {val}
                                </a>
                              );
                            }
                            return <span key={val}>{val}</span>;
                          })}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 8: MINIMALIST WHITE FOOTER */}
      <footer className="bg-white border-t border-[#064A61]/10 pt-14 pb-10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <a href="#top" className="inline-block">
                <img
                  src={HOMEPAGE_CONTENT.logoDesktopSrc}
                  alt="Dermaplast logo"
                  referrerPolicy="no-referrer"
                  className="h-14 w-auto object-contain"
                />
              </a>
              <p className="text-[13px] leading-[1.6] text-[#4C626B] max-w-xs">
                {HOMEPAGE_CONTENT.leadParagraph}
              </p>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#064A61]/60 mb-3.5">
                DERMAPLAST
              </p>
              <ul className="space-y-2.5 text-[13px] text-[#384D55]">
                <li>
                  <a href="#top" className="hover:text-[#064A61] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#064A61] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#064A61] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#procedures" className="hover:text-[#064A61] transition-colors">
                    Procedures
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#064A61]/60 mb-3.5">
                PATIENT CARE
              </p>
              <ul className="space-y-2.5 text-[13px] text-[#384D55]">
                <li>
                  <a
                    href="#dth-consultation"
                    className="hover:text-[#064A61] transition-colors"
                  >
                    DTH Online Consultation
                  </a>
                </li>
                <li>
                  <a href="#recruitment" className="hover:text-[#064A61] transition-colors">
                    Recruitment
                  </a>
                </li>
                <li>
                  <a href="#rights" className="hover:text-[#064A61] transition-colors">
                    Rights &amp; Responsibilities
                  </a>
                </li>
                <li>
                  <a href="#appointments" className="hover:text-[#064A61] transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#064A61]/60 mb-3.5">
                {HOMEPAGE_CONTENT.appointments.heading.toUpperCase()}
              </p>
              <ul className="space-y-2 text-[13px] text-[#384D55] tabular-nums">
                <li>
                  Telephone:{' '}
                  <a href="tel:+97317822822" className="hover:text-[#064A61]">
                    +973 17 822822
                  </a>
                </li>
                <li>
                  Laser Centre:{' '}
                  <a href="tel:+97317822820" className="hover:text-[#064A61]">
                    +973 17 822820
                  </a>
                </li>
                <li>
                  Riyadat Branch:{' '}
                  <a href="tel:+97317822131" className="hover:text-[#064A61]">
                    +973 17 822131
                  </a>
                </li>
                <li>
                  SMS:{' '}
                  <a href="sms:+97339108828" className="hover:text-[#064A61]">
                    +973 39108828
                  </a>
                </li>
                <li>
                  <a href="mailto:tariplas@batelco.com.bh" className="hover:text-[#064A61]">
                    tariplas@batelco.com.bh
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#064A61]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#4C626B]">
            <p>
              {HOMEPAGE_CONTENT.footer.copyright}. {HOMEPAGE_CONTENT.footer.rights}
            </p>
            <div className="flex items-center gap-5">
              <a
                href={HOMEPAGE_CONTENT.social.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#064A61]"
              >
                WhatsApp
              </a>
              <a
                href={HOMEPAGE_CONTENT.social.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#064A61]"
              >
                Instagram
              </a>
              <a
                href={HOMEPAGE_CONTENT.appointments.websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#064A61]"
              >
                {HOMEPAGE_CONTENT.appointments.website}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
