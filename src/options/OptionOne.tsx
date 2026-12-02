import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Menu,
  MessageCircle,
  X,
} from 'lucide-react';
import {
  CONTACT_NAV_ITEM,
  HERO_SLIDES,
  HOMEPAGE_CONTENT,
  NAV_ITEMS,
  PROCEDURES_DATA,
  RECRUITMENT_DATA,
  RIGHTS_DATA,
  SERVICES_DATA,
} from '../data/dermaplastContent';

export default function OptionOne() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [rightsModalOpen, setRightsModalOpen] = useState(false);
  const [portraitSrc, setPortraitSrc] = useState(HOMEPAGE_CONTENT.portraitSrc);
  const [procedurePage, setProcedurePage] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1024) {
        setCardsPerView(3);
      } else if (window.innerWidth >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const totalProcedurePages = Math.ceil(PROCEDURES_DATA.items.length / cardsPerView);
  const safeProcedurePage = Math.min(procedurePage, Math.max(0, totalProcedurePages - 1));
  const visibleProcedures = PROCEDURES_DATA.items.slice(
    safeProcedurePage * cardsPerView,
    safeProcedurePage * cardsPerView + cardsPerView
  );

  const handlePrevProcedures = () => {
    setProcedurePage((prev) => (prev - 1 + totalProcedurePages) % totalProcedurePages);
  };

  const handleNextProcedures = () => {
    setProcedurePage((prev) => (prev + 1) % totalProcedurePages);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setLightboxIndex(null);
        setRightsModalOpen(false);
      }
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev === null ? 0 : (prev + 1) % HERO_SLIDES.length
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#14252C] overflow-x-hidden">
      {/* Top Navigation Bar — Exact Original Labels & Logo */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#064A61]/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-6">
          <a
            href="#top"
            className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
            aria-label="Dermaplast Home"
          >
            <img
              src={HOMEPAGE_CONTENT.logoDesktopSrc}
              alt="Dermaplast logo"
              referrerPolicy="no-referrer"
              className="hidden sm:block h-12 md:h-14 w-auto object-contain"
            />
            <img
              src={HOMEPAGE_CONTENT.logoMobileSrc}
              alt="Dermaplast logo"
              referrerPolicy="no-referrer"
              className="block sm:hidden h-10 w-auto object-contain"
            />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-6 text-[13px] font-medium tracking-[0.01em] text-[#064A61]/85"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.isExternal ? '_blank' : undefined}
                rel={item.isExternal ? 'noopener noreferrer' : undefined}
                className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:text-[#064A61] hover:border-[#064A61]/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={CONTACT_NAV_ITEM.href}
              className="hidden sm:inline-flex items-center justify-center rounded-full border border-[#064A61] text-[#064A61] hover:bg-[#064A61] hover:text-white px-5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
            >
              {CONTACT_NAV_ITEM.label}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#064A61] hover:bg-[#064A61]/8 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
        >
          <div
            className="fixed inset-0 bg-[#032633]/60 backdrop-blur-xs"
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
                {[...NAV_ITEMS, CONTACT_NAV_ITEM].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.isExternal ? '_blank' : undefined}
                    rel={item.isExternal ? 'noopener noreferrer' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3.5 text-[15px] font-medium text-[#064A61] hover:text-[#043546] flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    {item.isExternal && <ArrowUpRight className="w-4 h-4 opacity-50" />}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 mt-6 border-t border-[#064A61]/12 space-y-2 text-sm text-[#064A61]">
              <p className="font-semibold">{HOMEPAGE_CONTENT.appointments.heading}</p>
              <a
                href="tel:+97317822822"
                className="block tabular-nums text-[#14252C]/80 hover:text-[#064A61]"
              >
                Telephone: +973 17 822822
              </a>
              <a
                href="#appointments"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 mt-2 text-xs font-medium underline underline-offset-4"
              >
                <span>{HOMEPAGE_CONTENT.appointments.website}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* SECTION 1: Full-Bleed Architectural Hero Banner with Right-Side Portrait */}
        <section className="relative bg-[#064A61] flex flex-col justify-between overflow-hidden">
          <div className="absolute inset-0">
            {HERO_SLIDES.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover ${
                  slide.objectPosition ?? 'object-center'
                } transition-opacity duration-700 ${
                  idx === activeSlide ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(100deg, rgba(6, 74, 97, 0.95) 0%, rgba(6, 74, 97, 0.84) 48%, rgba(4, 53, 70, 0.72) 100%)',
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-28"
              style={{
                background:
                  'linear-gradient(to top, rgba(4, 53, 70, 0.85), transparent)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-12 md:pt-16 lg:pt-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-7 pb-6 lg:pb-16 self-center">
                <h1
                  className="font-serif font-light uppercase tracking-[0.04em] text-white text-[clamp(2.35rem,4.5vw,4.15rem)] leading-[1.06]"
                  style={{ textWrap: 'balance' }}
                >
                  {HOMEPAGE_CONTENT.heading}
                </h1>
                <div className="mt-4 w-56 sm:w-72 h-px bg-white/75" />

                <p className="mt-6 text-white/92 text-[15px] sm:text-[17px] leading-[1.65] font-normal max-w-xl">
                  {HOMEPAGE_CONTENT.leadParagraph}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={HOMEPAGE_CONTENT.viewMoreHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/10 backdrop-blur-sm px-6 py-2.5 text-[13px] sm:text-sm font-medium text-white hover:bg-white hover:text-[#064A61] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{HOMEPAGE_CONTENT.viewMoreLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href="#appointments"
                    className="inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/10 backdrop-blur-sm px-6 py-2.5 text-[13px] sm:text-sm font-medium text-white hover:bg-white hover:text-[#064A61] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{HOMEPAGE_CONTENT.appointments.heading}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="mt-10 lg:mt-14 flex items-center justify-between gap-4 max-w-md">
                  <div className="flex items-center gap-2.5" role="tablist" aria-label="Clinic photos">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Show slide ${idx + 1}: ${slide.alt}`}
                        aria-selected={idx === activeSlide}
                        className="py-3 px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <span
                          className={`block h-[2px] transition-all duration-300 ${
                            idx === activeSlide
                              ? 'w-11 bg-white'
                              : 'w-7 bg-white/40 hover:bg-white/70'
                          }`}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Previous slide"
                      className="w-9 h-9 rounded-full border border-white/35 bg-white/10 text-white hover:bg-white hover:text-[#064A61] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Next slide"
                      className="w-9 h-9 rounded-full border border-white/35 bg-white/10 text-white hover:bg-white hover:text-[#064A61] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex items-end justify-center lg:justify-end">
                <div className="relative w-full max-w-[380px] sm:max-w-[430px] lg:max-w-[490px] flex items-end justify-center">
                  <div
                    className="absolute inset-x-8 bottom-0 top-10 rounded-t-full pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.03) 58%, transparent 75%)',
                    }}
                  />
                  <img
                    src={portraitSrc}
                    onError={() => setPortraitSrc(HOMEPAGE_CONTENT.portraitFallbackSrc)}
                    alt={HOMEPAGE_CONTENT.portraitAlt}
                    referrerPolicy="no-referrer"
                    className="relative z-10 w-full h-auto max-h-[430px] sm:max-h-[490px] lg:max-h-[560px] object-contain object-bottom drop-shadow-[0_18px_36px_rgba(3,38,51,0.45)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Dr. Tariq Saeed Biography & Accreditations */}
        <section id="about" className="bg-white py-16 md:py-24">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-7">
                <h2
                  className="font-serif font-light uppercase tracking-[0.03em] text-[#064A61] text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.15]"
                  style={{ textWrap: 'balance' }}
                >
                  {HOMEPAGE_CONTENT.heading}
                </h2>
                <div className="mt-4 w-24 h-px bg-[#064A61]/30" />

                <p className="mt-6 text-[#064A61] text-[17px] sm:text-[18px] leading-[1.65] font-medium max-w-2xl">
                  {HOMEPAGE_CONTENT.leadParagraph}
                </p>

                <p className="mt-4 text-[#2C424B] text-[15px] sm:text-[16px] leading-[1.8] max-w-2xl">
                  {HOMEPAGE_CONTENT.bioParagraph}
                </p>

                <div className="mt-8">
                  <a
                    href={HOMEPAGE_CONTENT.viewMoreHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#064A61]/35 text-[#064A61] hover:bg-[#064A61] hover:text-white px-6 py-2.5 text-[13px] sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
                  >
                    <span>{HOMEPAGE_CONTENT.viewMoreLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="mt-10 pt-8 border-t border-[#064A61]/12 flex flex-wrap items-center gap-8 sm:gap-12">
                  {HOMEPAGE_CONTENT.accreditations.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center opacity-95 hover:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
                      aria-label={item.name}
                    >
                      <img
                        src={item.src}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-16 sm:h-20 w-auto object-contain"
                      />
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <figure className="border border-[#064A61]/12 bg-[#F4F8F9] overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={SERVICES_DATA.buildingImage}
                      alt={SERVICES_DATA.buildingCaption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-5 py-3.5 text-sm font-medium text-[#064A61] border-t border-[#064A61]/10">
                    {SERVICES_DATA.buildingCaption}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Original Clinic Photography Strip */}
        <section aria-label="Dermaplast Clinic Photography" className="bg-[#F4F8F9] border-y border-[#064A61]/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#064A61]/15">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[5/4] overflow-hidden bg-[#043546] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
                aria-label={`View ${slide.alt}`}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    slide.objectPosition ?? 'object-center'
                  } transition-transform duration-500 group-hover:scale-105`}
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300 opacity-35 group-hover:opacity-15"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(6, 74, 97, 0.75) 0%, transparent 55%)',
                  }}
                />
              </button>
            ))}
          </div>
        </section>

        {/* SECTION 4: Services Section */}
        <section id="services" className="bg-[#F4F8F9] py-16 md:py-24 border-b border-[#064A61]/10">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="font-serif font-light uppercase tracking-[0.04em] text-[#064A61] text-[clamp(1.85rem,3.2vw,2.85rem)] leading-[1.15]">
                {SERVICES_DATA.heading}
              </h2>
              <div className="mt-4 mx-auto w-24 h-px bg-[#064A61]/30" />
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
              {SERVICES_DATA.categories.map((category) => (
                <div
                  key={category.id}
                  className="bg-white border border-[#064A61]/12 p-6 sm:p-8"
                >
                  <div className="pb-5 border-b border-[#064A61]/15">
                    <span className="text-xs font-medium tracking-[0.08em] text-[#064A61]/60 tabular-nums">
                      {category.number}
                    </span>
                    <h3 className="mt-2 font-serif font-medium uppercase tracking-[0.03em] text-[#064A61] text-xl leading-snug">
                      {category.titleEn}
                    </h3>
                    <p
                      dir="rtl"
                      className="mt-1 text-base font-medium text-[#064A61]/80"
                    >
                      {category.titleAr}
                    </p>
                  </div>

                  <ul className="mt-4 divide-y divide-[#064A61]/8">
                    {category.items.map((item) => (
                      <li
                        key={item.en}
                        className="py-3 flex items-baseline justify-between gap-4 text-[14px]"
                      >
                        <span className="text-[#14252C] font-medium">
                          {item.en}
                        </span>
                        <span
                          dir="rtl"
                          className="text-[#064A61]/80 text-right shrink-0"
                        >
                          {item.ar}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: Procedures Section (3-Card Carousel) */}
        <section id="procedures" className="bg-white py-16 md:py-24">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            {/* Header Row with Carousel Controls */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <h2 className="font-serif font-light uppercase tracking-[0.04em] text-[#064A61] text-[clamp(1.85rem,3.2vw,2.85rem)] leading-[1.15]">
                  {PROCEDURES_DATA.heading}
                </h2>
                <div className="mt-4 w-24 h-px bg-[#064A61]/30" />
              </div>

              <div className="flex items-center gap-3 self-start sm:self-auto">
                <span className="text-xs font-medium text-[#064A61]/65 tabular-nums mr-1">
                  {String(safeProcedurePage + 1).padStart(2, '0')} /{' '}
                  {String(totalProcedurePages).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={handlePrevProcedures}
                  aria-label="Previous procedures"
                  className="w-11 h-11 rounded-full border border-[#064A61]/30 text-[#064A61] hover:bg-[#064A61] hover:text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextProcedures}
                  aria-label="Next procedures"
                  className="w-11 h-11 rounded-full border border-[#064A61]/30 text-[#064A61] hover:bg-[#064A61] hover:text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 3-Card Carousel Viewport */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              {visibleProcedures.map((proc) => (
                <article
                  key={proc.id}
                  dir={proc.isRtl ? 'rtl' : 'ltr'}
                  className="border border-[#064A61]/15 bg-white flex flex-col justify-between transition-colors hover:border-[#064A61]/35 overflow-hidden"
                >
                  {/* Top Aligned Visual Stage */}
                  <div className="relative h-56 bg-gradient-to-br from-[#F4F8F9] via-[#EAF2F5] to-[#DCE8ED] border-b border-[#064A61]/10 flex items-center justify-center p-5">
                    <span className="absolute top-4 left-4 text-xs font-semibold text-[#064A61]/65 tabular-nums">
                      {proc.number}
                    </span>
                    <div className="bg-white p-1.5 border border-[#064A61]/15 shadow-[0_12px_28px_rgba(6,74,97,0.14)]">
                      <img
                        src={proc.imageSrc}
                        alt={proc.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-40 w-auto object-contain"
                      />
                    </div>
                  </div>

                  {/* Card Body Content */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif font-medium text-[#064A61] text-2xl leading-snug pb-3 border-b border-[#064A61]/12">
                        {proc.title}
                      </h3>

                      <p className="mt-4 text-[#2C424B] text-[14px] leading-[1.72]">
                        {proc.description}
                      </p>

                      {proc.bullets && proc.bullets.length > 0 && (
                        <ul className="mt-3.5 space-y-1.5 text-[#2C424B] text-[13.5px] leading-[1.6] list-disc pl-5">
                          {proc.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#064A61]/10 flex items-center justify-end">
                      <a
                        href={proc.pdfHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#064A61]/35 text-[#064A61] hover:bg-[#064A61] hover:text-white px-5 py-2 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
                      >
                        <span>{PROCEDURES_DATA.viewMoreLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Carousel Pagination Bars */}
            <div className="mt-8 flex items-center justify-center gap-2.5" role="tablist" aria-label="Procedure pages">
              {Array.from({ length: totalProcedurePages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setProcedurePage(idx)}
                  aria-label={`Show procedures page ${idx + 1}`}
                  aria-selected={idx === safeProcedurePage}
                  className="py-2 px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
                >
                  <span
                    className={`block h-[2px] transition-all duration-300 ${
                      idx === safeProcedurePage
                        ? 'w-10 bg-[#064A61]'
                        : 'w-6 bg-[#064A61]/25 hover:bg-[#064A61]/55'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: Recruitment Section */}
        <section id="recruitment" className="bg-[#064A61] text-white">
          <div className="max-w-[1380px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 px-5 sm:px-8 lg:px-12 py-16 md:py-20">
                <h2 className="font-serif font-light uppercase tracking-[0.04em] text-white text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.15]">
                  {RECRUITMENT_DATA.heading}
                </h2>
                <div className="mt-4 w-24 h-px bg-white/40" />

                <p className="mt-7 text-white/90 text-[15px] sm:text-base">
                  {RECRUITMENT_DATA.intro}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {RECRUITMENT_DATA.positions.map((position) => (
                    <li
                      key={position}
                      className="border border-white/20 bg-[#043546]/55 px-4 py-3 text-[15px] font-medium text-white"
                    >
                      {position}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 pt-8 border-t border-white/15">
                  <p className="text-white/90 text-[15px] font-medium">
                    {RECRUITMENT_DATA.submitIntro}
                  </p>
                  <p className="mt-2 text-white/80 text-[15px]">
                    {RECRUITMENT_DATA.address}
                  </p>

                  <dl className="mt-5 space-y-2.5 text-[14px] sm:text-[15px] tabular-nums">
                    <div className="flex flex-wrap gap-x-3">
                      <dt className="text-white/70 w-24 shrink-0">Telephone:</dt>
                      <dd>
                        <a
                          href={`tel:${RECRUITMENT_DATA.telephone.replace(/\s+/g, '')}`}
                          className="text-white hover:underline underline-offset-4"
                        >
                          {RECRUITMENT_DATA.telephone}
                        </a>
                      </dd>
                    </div>
                    <div className="flex flex-wrap gap-x-3">
                      <dt className="text-white/70 w-24 shrink-0">Fax:</dt>
                      <dd className="text-white">{RECRUITMENT_DATA.fax}</dd>
                    </div>
                    <div className="flex flex-wrap gap-x-3">
                      <dt className="text-white/70 w-24 shrink-0">Email:</dt>
                      <dd className="flex flex-wrap gap-x-4 gap-y-1">
                        {RECRUITMENT_DATA.emails.map((email) => (
                          <a
                            key={email}
                            href={`mailto:${email}`}
                            className="text-white hover:underline underline-offset-4"
                          >
                            {email}
                          </a>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="lg:col-span-5 min-h-[300px] lg:min-h-full relative overflow-hidden">
                <img
                  src={RECRUITMENT_DATA.imageSrc}
                  alt={RECRUITMENT_DATA.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to right, rgba(6, 74, 97, 0.35), transparent 35%)',
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: Patient and Family Rights & Responsibilities (3 Key Points + Learn More) */}
        <section id="rights" className="bg-[#F4F8F9] py-16 md:py-24 border-b border-[#064A61]/10">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#064A61]/15">
              <div>
                <h2
                  className="font-serif font-light uppercase tracking-[0.03em] text-[#064A61] text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.15]"
                  style={{ textWrap: 'balance' }}
                >
                  {RIGHTS_DATA.heading}
                </h2>
                <div className="mt-4 w-24 h-px bg-[#064A61]/30" />
              </div>

              <a
                href={RIGHTS_DATA.arabicHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#064A61] text-[#064A61] hover:bg-[#064A61] hover:text-white px-5 py-2 text-base font-medium transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <span>{RIGHTS_DATA.arabicLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* 3 Key Points */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
              <div className="bg-white border border-[#064A61]/12 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#064A61]/60 tabular-nums">
                    01
                  </span>
                  <h3 className="mt-2 font-serif font-medium text-[#064A61] text-2xl leading-snug pb-3 border-b border-[#064A61]/12">
                    Patient Rights
                  </h3>
                  <p className="mt-4 text-[14.5px] leading-[1.75] text-[#2C424B]">
                    {RIGHTS_DATA.rights[1]}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#064A61]/12 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#064A61]/60 tabular-nums">
                    02
                  </span>
                  <h3 className="mt-2 font-serif font-medium text-[#064A61] text-2xl leading-snug pb-3 border-b border-[#064A61]/12">
                    Patient Responsibilities
                  </h3>
                  <p className="mt-4 text-[14.5px] leading-[1.75] text-[#2C424B]">
                    {RIGHTS_DATA.responsibilities[2]}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-[#064A61]/12 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#064A61]/60 tabular-nums">
                    03
                  </span>
                  <h3 className="mt-2 font-serif font-medium text-[#064A61] text-2xl leading-snug pb-3 border-b border-[#064A61]/12">
                    JCI Accreditation
                  </h3>
                  <p className="mt-4 text-[14.5px] leading-[1.75] text-[#2C424B]">
                    {RIGHTS_DATA.jciIntro}
                  </p>
                </div>
              </div>
            </div>

            {/* Learn More Button Below the 3 Points */}
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setRightsModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[#064A61] text-[#064A61] hover:bg-[#064A61] hover:text-white px-7 py-2.5 text-[13px] sm:text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064A61]"
              >
                <span>Learn More</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 8: Appointments & Connect With Us */}
        <section id="appointments" className="bg-[#064A61] text-white py-16 md:py-24">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <h2
                  className="font-serif font-light uppercase tracking-[0.04em] text-white text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.15]"
                  style={{ textWrap: 'balance' }}
                >
                  {HOMEPAGE_CONTENT.appointments.heading}
                </h2>
                <div className="mt-4 w-24 h-px bg-white/40" />

                <p className="mt-6 text-white/85 text-[15px] leading-relaxed">
                  <a
                    href={HOMEPAGE_CONTENT.appointments.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4 decoration-white/40 transition-colors"
                  >
                    {HOMEPAGE_CONTENT.appointments.website}
                  </a>
                </p>

                <div className="mt-10 pt-8 border-t border-white/15">
                  <h3 className="font-serif font-light uppercase tracking-[0.04em] text-white text-2xl">
                    {HOMEPAGE_CONTENT.social.heading}
                  </h3>
                  <div className="mt-5 flex flex-wrap items-center gap-3.5">
                    <a
                      href={HOMEPAGE_CONTENT.social.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-white/8 hover:bg-white hover:text-[#064A61] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={HOMEPAGE_CONTENT.social.instagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-white/8 hover:bg-white hover:text-[#064A61] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#043546]/70 border border-white/15 p-6 sm:p-8 lg:p-10">
                <dl className="divide-y divide-white/12">
                  {HOMEPAGE_CONTENT.appointments.rows.map((row) => (
                    <div
                      key={row.label}
                      className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                    >
                      <dt className="sm:col-span-4 text-sm font-medium text-white/75">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-8 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-1.5 text-[15px] sm:text-base font-medium text-white tabular-nums">
                        {row.values.map((val) => {
                          if (row.type === 'tel') {
                            return (
                              <a
                                key={val}
                                href={`tel:${val.replace(/\s+/g, '')}`}
                                className="hover:text-white/80 underline-offset-4 hover:underline transition-colors"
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
                                className="hover:text-white/80 underline-offset-4 hover:underline transition-colors"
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
                                className="hover:text-white/80 underline-offset-4 hover:underline transition-colors break-all"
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
        </section>
      </main>

      {/* SECTION 9: Architectural Footer */}
      <footer className="bg-[#043546] text-white border-t border-white/12">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-14 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            <div className="lg:col-span-4 space-y-5">
              <a
                href="#top"
                className="inline-block bg-white px-4 py-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <img
                  src={HOMEPAGE_CONTENT.logoDesktopSrc}
                  alt="Dermaplast logo"
                  referrerPolicy="no-referrer"
                  className="h-12 w-auto object-contain"
                />
              </a>

              <div className="flex items-center gap-4 pt-1">
                {HOMEPAGE_CONTENT.accreditations.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/95 px-2.5 py-1.5 rounded-sm inline-flex items-center hover:bg-white transition-colors"
                    aria-label={item.name}
                  >
                    <img
                      src={item.src}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="h-10 w-auto object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <ul className="space-y-2.5 text-[13px] text-white/80">
                {[...NAV_ITEMS, CONTACT_NAV_ITEM].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.isExternal ? '_blank' : undefined}
                      rel={item.isExternal ? 'noopener noreferrer' : undefined}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-2 text-[13px] text-white/80 tabular-nums">
              <p className="text-white font-semibold uppercase tracking-[0.06em] text-xs mb-3">
                {HOMEPAGE_CONTENT.appointments.heading}
              </p>
              <p>
                Telephone:{' '}
                <a href="tel:+97317822822" className="hover:text-white">
                  +973 17 822822
                </a>
              </p>
              <p>
                Laser Centre:{' '}
                <a href="tel:+97317822820" className="hover:text-white">
                  +973 17 822820
                </a>{' '}
                / +973 17 822821
              </p>
              <p>
                Riyadat Branch:{' '}
                <a href="tel:+97317822131" className="hover:text-white">
                  +973 17 822131
                </a>{' '}
                / +973 17 822141
              </p>
              <p>
                SMS:{' '}
                <a href="sms:+97339108828" className="hover:text-white">
                  +973 39108828
                </a>
              </p>
              <p className="pt-1">
                <a href="mailto:tariplas@batelco.com.bh" className="hover:text-white">
                  tariplas@batelco.com.bh
                </a>
              </p>
              <p>
                <a href="mailto:tariplas01@gmail.com" className="hover:text-white">
                  tariplas01@gmail.com
                </a>
              </p>
            </div>

            <div className="lg:col-span-2">
              <p className="text-white font-semibold uppercase tracking-[0.06em] text-xs mb-3">
                {HOMEPAGE_CONTENT.social.heading}
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={HOMEPAGE_CONTENT.social.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 rounded-full border border-white/25 bg-white/8 hover:bg-white hover:text-[#064A61] inline-flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={HOMEPAGE_CONTENT.social.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full border border-white/25 bg-white/8 hover:bg-white hover:text-[#064A61] inline-flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-white/65">
            <p>{HOMEPAGE_CONTENT.footer.copyright}</p>
            <p>{HOMEPAGE_CONTENT.footer.rights}</p>
          </div>
        </div>
      </footer>

      {/* Lightbox Viewer for Clinic Gallery */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#032633]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery preview"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#043546] border border-white/15 p-2 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 px-1">
              <p className="text-xs sm:text-sm text-white/80">
                {HERO_SLIDES[lightboxIndex].alt}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 rounded-full text-white hover:bg-white/15 inline-flex items-center justify-center transition-colors"
                aria-label="Close gallery preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative bg-black/30 flex items-center justify-center overflow-hidden">
              <img
                src={HERO_SLIDES[lightboxIndex].src}
                alt={HERO_SLIDES[lightboxIndex].alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain"
              />
            </div>
            <div className="flex items-center justify-between pt-3 px-1">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/85 hover:text-white py-1.5 px-3 rounded-full border border-white/25 hover:bg-white/10 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <span className="text-xs text-white/60 tabular-nums">
                {lightboxIndex + 1} / {HERO_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % HERO_SLIDES.length)
                }
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-white/85 hover:text-white py-1.5 px-3 rounded-full border border-white/25 hover:bg-white/10 transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Patient & Family Rights & Responsibilities Modal */}
      {rightsModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#032633]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={RIGHTS_DATA.heading}
          onClick={() => setRightsModalOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[88vh] bg-[#F4F8F9] border border-[#064A61]/20 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white px-6 sm:px-8 py-5 border-b border-[#064A61]/15 flex items-center justify-between gap-4 shrink-0">
              <div>
                <h3 className="font-serif font-light uppercase tracking-[0.03em] text-[#064A61] text-xl sm:text-2xl">
                  {RIGHTS_DATA.heading}
                </h3>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={RIGHTS_DATA.arabicHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#064A61] text-[#064A61] hover:bg-[#064A61] hover:text-white px-4 py-1.5 text-sm font-medium transition-colors"
                >
                  <span>{RIGHTS_DATA.arabicLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setRightsModalOpen(false)}
                  className="w-10 h-10 rounded-full text-[#064A61] hover:bg-[#064A61]/10 inline-flex items-center justify-center transition-colors"
                  aria-label="Close Rights & Responsibilities"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <div className="bg-white border border-[#064A61]/12 p-6">
                  <h4 className="font-serif font-medium text-[#064A61] text-xl leading-snug pb-3 border-b border-[#064A61]/12">
                    {RIGHTS_DATA.rightsHeading}
                  </h4>
                  <ol className="mt-3 divide-y divide-[#064A61]/8">
                    {RIGHTS_DATA.rights.map((item, idx) => (
                      <li
                        key={item}
                        className="py-2.5 flex items-baseline gap-3 text-[13.5px] leading-[1.65] text-[#2C424B]"
                      >
                        <span className="text-xs font-semibold text-[#064A61] tabular-nums shrink-0 w-5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-6">
                  <div className="bg-white border border-[#064A61]/12 p-6">
                    <h4 className="font-serif font-medium text-[#064A61] text-xl leading-snug pb-3 border-b border-[#064A61]/12">
                      {RIGHTS_DATA.responsibilitiesHeading}
                    </h4>
                    <ol className="mt-3 divide-y divide-[#064A61]/8">
                      {RIGHTS_DATA.responsibilities.map((item, idx) => (
                        <li
                          key={item}
                          className="py-2.5 flex items-baseline gap-3 text-[13.5px] leading-[1.65] text-[#2C424B]"
                        >
                          <span className="text-xs font-semibold text-[#064A61] tabular-nums shrink-0 w-5">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="bg-white border border-[#064A61]/15 p-6">
                    <h4 className="font-serif font-medium text-[#064A61] text-xl leading-snug pb-3 border-b border-[#064A61]/12">
                      {RIGHTS_DATA.jciHeading}
                    </h4>
                    <p className="mt-3 text-[13.5px] leading-[1.65] text-[#2C424B]">
                      {RIGHTS_DATA.jciIntro}
                    </p>
                    <p className="mt-3 text-[13.5px] leading-[1.65] text-[#064A61] font-medium">
                      To contact JCI, email{' '}
                      <a
                        href={`mailto:${RIGHTS_DATA.jciEmail}`}
                        className="underline underline-offset-4 hover:text-[#043546]"
                      >
                        {RIGHTS_DATA.jciEmail}
                      </a>{' '}
                      with the following information:
                    </p>
                    <ul className="mt-2.5 space-y-1 text-[13.5px] leading-[1.6] text-[#2C424B] list-disc pl-5">
                      {RIGHTS_DATA.jciBullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <p className="mt-3 text-[13.5px] leading-[1.65] text-[#2C424B]">
                      {RIGHTS_DATA.jciClosing}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
