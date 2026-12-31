import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Pause, Play } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { useLanguage } from '../i18n/LanguageContext';
import { OPTION2_DICTIONARIES, resolveOption2Language } from './option2I18n';
import { OPTION2_OFFERS, OPTION2_ROOMS, getActiveOffers } from './option2Data';
import { Option2Navbar, Option2PageKey } from './Option2Navbar';
import { Option2BookingBar } from './Option2BookingBar';
import { Option2AwardsStrip } from './Option2AwardsStrip';
import { Option2Footer } from './Option2Footer';
import { Option2ModalType, Option2Modals } from './Option2Modals';
import { Option2RoomsPage } from './Option2RoomsPage';
import { Option2OffersPage } from './Option2OffersPage';
import { Option2MealPlansPage } from './Option2MealPlansPage';
import { Option2ContactPage } from './Option2ContactPage';

interface Option2HomePageProps {
  initialPage?: Option2PageKey;
  onPageChange?: (page: Option2PageKey) => void;
}

export const Option2HomePage: React.FC<Option2HomePageProps> = ({
  initialPage = 'home',
  onPageChange,
}) => {
  const { language } = useLanguage();
  const langKey = resolveOption2Language(language);
  const dict = OPTION2_DICTIONARIES[langKey];

  const [currentPage, setCurrentPage] = useState<Option2PageKey>(initialPage);
  const [selectedRoomAnchor, setSelectedRoomAnchor] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<Option2ModalType>(null);
  const [videoPaused, setVideoPaused] = useState(false);

  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const roomsTrackRef = useRef<HTMLDivElement>(null);
  const offersTrackRef = useRef<HTMLDivElement>(null);

  const activeOffers = useMemo(() => getActiveOffers(OPTION2_OFFERS), []);

  useEffect(() => {
    setCurrentPage(initialPage);
  }, [initialPage]);

  useEffect(() => {
    if (currentPage !== 'home') return;
    const vid = heroVideoRef.current;
    if (!vid) return;
    vid.muted = true;
    const p = vid.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => setVideoPaused(true));
    }
  }, [currentPage]);

  const toggleHeroVideo = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setVideoPaused(false);
    } else {
      vid.pause();
      setVideoPaused(true);
    }
  };

  const navigateTo = (page: Option2PageKey, roomId: string | null = null) => {
    setSelectedRoomAnchor(roomId);
    setCurrentPage(page);
    onPageChange?.(page);
    if (!roomId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleBookNow = () => {
    const bookingEl = document.getElementById('opt2-booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigateTo('home');
      window.setTimeout(() => {
        document.getElementById('opt2-booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    }
  };

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, dir: 'prev' | 'next') => {
    const el = ref.current;
    if (!el) return;
    const step = el.clientWidth > 768 ? 440 : 310;
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b]">
      {/* Requirement 1: Menu visible on every page while scrolling, booking button on the right */}
      <Option2Navbar
        currentPage={currentPage}
        onNavigate={(page) => navigateTo(page)}
        onBookNow={handleBookNow}
      />

      <main className="flex-1">
        {currentPage === 'rooms' ? (
          <Option2RoomsPage initialRoomId={selectedRoomAnchor} />
        ) : currentPage === 'offers' ? (
          <Option2OffersPage />
        ) : currentPage === 'meal-plans' ? (
          <Option2MealPlansPage />
        ) : currentPage === 'contact' ? (
          <Option2ContactPage />
        ) : (
          <>
            {/* Requirement 2: Short silent video on desktop, photo on mobile */}
            <section className="relative w-full h-[68vh] min-h-[460px] max-h-[720px] overflow-hidden bg-[#0b1b3a]">
              {/* Desktop silent video */}
              <video
                ref={heroVideoRef}
                className="hidden md:block absolute inset-0 w-full h-full object-cover object-center"
                src="/videos/opr-hero.mp4"
                poster="/images/opr/hero-aerial-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Ocean Paradise Resort & Spa Zanzibar coastal video"
              />

              {/* Mobile photo */}
              <ImageWithFallback
                src="/images/opr/hero-2.jpg"
                alt="White sandy beach with palm trees at Ocean Paradise Resort & Spa Zanzibar"
                loading="eager"
                className="md:hidden absolute inset-0 w-full h-full object-cover object-center"
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-[#09152b]/88 via-[#09152b]/42 to-[#09152b]/22 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 max-w-[1400px] mx-auto h-full px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 flex flex-col justify-end">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
                  <div className="lg:col-span-7">
                    <p className="text-xs font-medium tracking-[0.14em] text-[#6ce6f2] mb-3">
                      {dict.hero.eyebrow}
                    </p>
                    <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal text-white leading-[1.08] tracking-[-0.01em] text-balance max-w-2xl">
                      {dict.hero.headline}
                    </h1>
                  </div>

                  <div className="lg:col-span-5 flex flex-col items-start gap-4 lg:pb-1">
                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={handleBookNow}
                        className="inline-flex items-center gap-3 px-6 py-3.5 text-sm font-medium text-white border border-white/80 hover:bg-[#00afc0] hover:border-[#00afc0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{dict.hero.primaryCta}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('rooms')}
                        className="text-sm font-medium text-white/90 hover:text-[#6ce6f2] transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {dict.hero.secondaryCta}
                      </button>
                    </div>
                    <p className="text-sm sm:text-[15px] text-white/88 leading-relaxed max-w-md">
                      {dict.hero.subline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Desktop video pause/play control */}
              <button
                type="button"
                onClick={toggleHeroVideo}
                aria-label={videoPaused ? dict.hero.playVideoAria : dict.hero.pauseVideoAria}
                className="hidden md:flex absolute top-5 right-5 z-20 w-10 h-10 bg-[#0b1b3a]/65 hover:bg-[#00afc0] text-white border border-white/25 items-center justify-center transition-colors cursor-pointer"
              >
                {videoPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
            </section>

            {/* Requirement 2: Booking bar */}
            <Option2BookingBar />

            {/* Requirement 6: Awards & reviews close to the booking bar */}
            <Option2AwardsStrip />

            {/* Requirement 2: Side-scrolling block 1 — ROOMS ONLY */}
            <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
              <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#00afc0] mb-2">
                      {dict.homeSections.roomsKicker}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#1f335c] leading-[1.14]">
                      {dict.homeSections.roomsTitle}
                    </h2>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      aria-label={dict.homeSections.scrollPrevAria}
                      onClick={() => scrollTrack(roomsTrackRef, 'prev')}
                      className="w-10 h-10 border border-slate-200 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={dict.homeSections.scrollNextAria}
                      onClick={() => scrollTrack(roomsTrackRef, 'next')}
                      className="w-10 h-10 border border-slate-200 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('rooms')}
                      className="ml-2 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1f335c] hover:text-[#00afc0] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{dict.homeSections.roomsViewAll}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div
                  ref={roomsTrackRef}
                  className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-2 no-scrollbar"
                >
                  {OPTION2_ROOMS.map((room, index) => {
                    const name = langKey === 'de' ? room.displayNameDe : room.displayName;
                    const desc = langKey === 'de' ? room.shortDescriptionDe : room.shortDescription;
                    const priceNote =
                      langKey === 'de' ? room.pricePlaceholderDe : room.pricePlaceholder;

                    return (
                      <article
                        key={room.id}
                        className="snap-start shrink-0 w-[85%] sm:w-[400px] lg:w-[420px] border border-slate-200 bg-white flex flex-col justify-between"
                      >
                        <div>
                          <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                            <ImageWithFallback
                              src={room.image}
                              alt={`${name} at Ocean Paradise Resort & Spa Zanzibar`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-6">
                            <p className="text-xs text-[#596575] mb-2 tabular-nums">
                              <span className="font-semibold text-[#00afc0]">0{index + 1}</span>
                              <span className="mx-2">·</span>
                              <span>{room.roomSize}</span>
                              <span className="mx-2">·</span>
                              <span>{room.view}</span>
                            </p>
                            <h3 className="font-display text-2xl font-normal text-[#1f335c] mb-2.5">
                              {name}
                            </h3>
                            <p className="text-sm text-[#475569] leading-relaxed line-clamp-3">
                              {desc}
                            </p>
                          </div>
                        </div>

                        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3">
                          <span className="text-xs text-[#596575] truncate">{priceNote}</span>
                          <button
                            type="button"
                            onClick={() => navigateTo('rooms', room.id)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1f335c] hover:text-[#00afc0] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{langKey === 'de' ? 'Zimmer ansehen' : 'View Room'}</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Requirement 2: Side-scrolling block 2 — OFFERS ONLY (auto-filtered by end date) */}
            <section className="py-16 lg:py-20 bg-[#f7fafb]">
              <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#00afc0] mb-2">
                      {dict.homeSections.offersKicker}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#1f335c] leading-[1.14]">
                      {dict.homeSections.offersTitle}
                    </h2>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      aria-label={dict.homeSections.scrollPrevAria}
                      onClick={() => scrollTrack(offersTrackRef, 'prev')}
                      className="w-10 h-10 border border-slate-200 bg-white hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={dict.homeSections.scrollNextAria}
                      onClick={() => scrollTrack(offersTrackRef, 'next')}
                      className="w-10 h-10 border border-slate-200 bg-white hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo('offers')}
                      className="ml-2 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1f335c] hover:text-[#00afc0] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{dict.homeSections.offersViewAll}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {activeOffers.length === 0 ? (
                  <p className="text-sm text-[#596575] py-8 border border-slate-200 bg-white px-6">
                    {dict.homeSections.noActiveOffers}
                  </p>
                ) : (
                  <div
                    ref={offersTrackRef}
                    className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-2 no-scrollbar"
                  >
                    {activeOffers.map((offer) => {
                      const title = langKey === 'de' ? offer.titleDe : offer.title;
                      const summary = langKey === 'de' ? offer.summaryDe : offer.summary;
                      const dates = langKey === 'de' ? offer.displayDatesDe : offer.displayDates;
                      const priceNote = langKey === 'de' ? offer.priceNoteDe : offer.priceNote;

                      return (
                        <article
                          key={offer.id}
                          className="snap-start shrink-0 w-[85%] sm:w-[420px] lg:w-[440px] border border-slate-200 bg-white flex flex-col justify-between"
                        >
                          <div>
                            <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                              <ImageWithFallback
                                src={offer.image}
                                alt={title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="p-6">
                              <p className="flex flex-wrap items-center gap-2 text-xs text-[#596575] mb-2 tabular-nums">
                                {offer.isFeaturedDirectOffer && (
                                  <>
                                    <span className="font-semibold text-[#00afc0]">
                                      {dict.homeSections.featuredDirectBadge}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                <span className="inline-flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
                                  {dict.homeSections.offerEndsPrefix} {offer.endDate}
                                </span>
                              </p>
                              <h3 className="font-display text-2xl font-normal text-[#1f335c] mb-2">
                                {title}
                              </h3>
                              <p className="text-xs font-medium text-[#00afc0] mb-2.5 tabular-nums">
                                {priceNote}
                              </p>
                              <p className="text-sm text-[#475569] leading-relaxed mb-3 line-clamp-2">
                                {summary}
                              </p>
                              <p className="text-[11px] text-[#596575] tabular-nums">
                                {dict.homeSections.offerValidPrefix} {dates}
                              </p>
                            </div>
                          </div>

                          <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => navigateTo('offers')}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1f335c] hover:text-[#00afc0] cursor-pointer"
                            >
                              <span>{dict.homeSections.offersViewAll}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={handleBookNow}
                              className="px-4 py-2 text-xs font-semibold text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors cursor-pointer"
                            >
                              {dict.nav.bookNow}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>

      <Option2Footer
        onNavigate={(page) => navigateTo(page)}
        onOpenModal={(modal) => setActiveModal(modal)}
      />

      <Option2Modals activeModal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
};
