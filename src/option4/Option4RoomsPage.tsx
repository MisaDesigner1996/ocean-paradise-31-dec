import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  ROOM_CATEGORIES,
  ROOM_GALLERIES,
  RoomCategory,
  buildOfficialBookingUrl,
} from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Option4SubpageHeader } from './Option4SubpageHeader';
import { Option4NavDrawer } from './Option4NavDrawer';
import { Option4Footer } from './Option4Footer';
import { buildOption2BookingUrl } from './ihotelierBookingConfig';
import { useLanguage } from '../i18n/LanguageContext';

interface Option4RoomsPageProps {
  initialRoomId?: string | null;
  onNavigateHome: (sectionSelector?: string) => void;
  onOpenOffers?: () => void;
  onOpenMealPlans?: () => void;
  onOpenFaq?: () => void;
  onNavigateContact?: () => void;
  useIhotelierBooking?: boolean;
}

const ROOM_PAGE_IDS = [
  'standard-garden',
  'superior-deluxe',
  'superior-deluxe-seafront',
  'junior-suite',
] as const;

function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d + days);
  return formatIsoDate(dt);
}

export const Option4RoomsPage: React.FC<Option4RoomsPageProps> = ({
  initialRoomId,
  onNavigateHome,
  onOpenOffers,
  onOpenMealPlans,
  onOpenFaq,
  onNavigateContact,
  useIhotelierBooking = false,
}) => {
  const { language, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [photoIndexes, setPhotoIndexes] = useState<Record<string, number>>({});
  const [expandedAmenities, setExpandedAmenities] = useState<Record<string, boolean>>({});
  const [lightboxRoom, setLightboxRoom] = useState<RoomCategory | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  const isDe = language === 'de';
  const isFr = language === 'fr';

  const copy = useMemo(() => {
    if (isDe) {
      return {
        pageTitle: 'Zimmer',
        heroSubtitle: 'Standard Garden · Deluxe · Deluxe Seafront · Junior Suite',
        breadcrumbHome: 'Startseite',
        breadcrumbCurrent: 'Zimmer',
        introTitle: 'Vier Zimmerkategorien in traditioneller Roundhouse-Architektur',
        introBody:
          'Wählen Sie zwischen ruhigen Gartenterrassen, strandnahen Chalets und großzügigen Junior Suites unter Makuti-Dächern an der Nordostküste Sansibars.',
        quickNavLabel: 'Direkt zur Zimmerkategorie',
        ctaHeading: 'Haben Sie Fragen zu Ihrem Zimmer?',
        ctaBody:
          'Prüfen Sie live die Verfügbarkeit für Ihre Reisedaten oder wenden Sie sich direkt an unsere Rezeption.',
        contactCta: 'Kontakt aufnehmen',
        names: {
          'standard-garden': 'Standard Garden',
          'superior-deluxe': 'Deluxe',
          'superior-deluxe-seafront': 'Deluxe Seafront',
          'junior-suite': 'Junior Suite',
        } as Record<string, string>,
      };
    }
    if (isFr) {
      return {
        pageTitle: 'Chambres',
        heroSubtitle: 'Standard Garden · Deluxe · Deluxe Seafront · Junior Suite',
        breadcrumbHome: 'Accueil',
        breadcrumbCurrent: 'Chambres',
        introTitle: 'Quatre catégories de chambres à l’architecture traditionnelle',
        introBody:
          'Choisissez entre nos chalets côté jardin, nos bungalows près de la plage ou nos Junior Suites sous toits makuti sur la côte nord-est de Zanzibar.',
        quickNavLabel: 'Accès rapide aux chambres',
        ctaHeading: 'Besoin d’aide pour choisir votre chambre ?',
        ctaBody:
          'Consultez nos disponibilités en direct ou contactez notre équipe pour toute demande particulière.',
        contactCta: 'Nous contacter',
        names: {
          'standard-garden': 'Standard Garden',
          'superior-deluxe': 'Deluxe',
          'superior-deluxe-seafront': 'Deluxe Seafront',
          'junior-suite': 'Junior Suite',
        } as Record<string, string>,
      };
    }
    return {
      pageTitle: 'Rooms',
      heroSubtitle: 'Standard Garden · Deluxe · Deluxe Seafront · Junior Suite',
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Rooms',
      introTitle: 'Four simple room categories surrounded by palms and ocean',
      introBody:
        'Explore our traditional makuti-roofed roundhouse chalets and dual-chalet Junior Suites on Zanzibar’s North East coast.',
      quickNavLabel: 'Jump to room category',
      ctaHeading: 'Need help choosing the right room?',
      ctaBody:
        'Check live availability for your preferred dates or speak directly with our reservations team.',
      contactCta: 'Contact Us',
      names: {
        'standard-garden': 'Standard Garden',
        'superior-deluxe': 'Deluxe',
        'superior-deluxe-seafront': 'Deluxe Seafront',
        'junior-suite': 'Junior Suite',
      } as Record<string, string>,
    };
  }, [isDe, isFr]);

  const rooms = useMemo(
    () =>
      ROOM_PAGE_IDS.map((id) => ROOM_CATEGORIES.find((r) => r.id === id)).filter(
        (r): r is RoomCategory => Boolean(r)
      ),
    []
  );

  const defaultBookingUrl = useMemo(() => {
    const today = formatIsoDate(new Date());
    const checkIn = addDays(today, 14);
    const checkOut = addDays(today, 19);
    if (useIhotelierBooking) {
      return buildOption2BookingUrl({
        checkInDate: checkIn,
        checkOutDate: checkOut,
        adults: 2,
        children: 0,
      });
    }
    return buildOfficialBookingUrl({
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adults: 2,
      children: 0,
      childAges: [],
      rooms: 1,
    });
  }, [useIhotelierBooking]);

  const getRoomName = (room: RoomCategory) =>
    copy.names[room.id] ?? t.rooms[room.id]?.name ?? room.name;

  const getRoomPhotos = (room: RoomCategory) => {
    const localized = t.rooms[room.id];
    const base = ROOM_GALLERIES[room.id] ?? [{ src: room.image, caption: room.name }];
    return base.map((photo, idx) => ({
      src: photo.src,
      caption: localized?.galleryCaptions[idx] ?? photo.caption,
    }));
  };

  useEffect(() => {
    if (!initialRoomId) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(`room-${initialRoomId}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [initialRoomId]);

  useEffect(() => {
    if (!lightboxRoom) return;
    const total = getRoomPhotos(lightboxRoom).length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxRoom(null);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        setLightboxIdx((prev) => (prev - 1 + total) % total);
      } else if (e.key === 'ArrowRight' && total > 1) {
        setLightboxIdx((prev) => (prev + 1) % total);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxRoom]);

  const scrollToElement = (selector: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const stepPhoto = (roomId: string, total: number, dir: -1 | 1) => {
    setPhotoIndexes((prev) => {
      const current = prev[roomId] ?? 0;
      return { ...prev, [roomId]: (current + dir + total) % total };
    });
  };

  const toggleAmenities = (roomId: string) => {
    setExpandedAmenities((prev) => ({ ...prev, [roomId]: !prev[roomId] }));
  };

  const openLightbox = (room: RoomCategory) => {
    setLightboxIdx(photoIndexes[room.id] ?? 0);
    setLightboxRoom(room);
  };

  const handleSelectRoomLink = (roomId: string) => {
    const existsOnPage = ROOM_PAGE_IDS.includes(roomId as (typeof ROOM_PAGE_IDS)[number]);
    if (existsOnPage) {
      scrollToElement(`#room-${roomId}`);
    } else {
      scrollToElement('#rooms-list');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b] font-sans">
      {/* Inner Page Hero Banner */}
      <section
        id="rooms-hero"
        className="relative w-full min-h-[380px] lg:min-h-[440px] flex flex-col justify-between overflow-hidden bg-[#132645]"
      >
        <ImageWithFallback
          src="/images/opr/room-seafront.jpg"
          alt="Traditional makuti-roofed roundhouse chalets at Ocean Paradise Resort & Spa Zanzibar"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#0a162b]/75 via-[#0a162b]/45 to-[#0a162b]/82 pointer-events-none"
          aria-hidden="true"
        />

        <Option4SubpageHeader
          onOpenMenu={() => setMobileMenuOpen(true)}
          mobileMenuOpen={mobileMenuOpen}
          onNavigateHome={onNavigateHome}
          onNavigateAccommodation={(roomId) =>
            roomId ? handleSelectRoomLink(roomId) : scrollToElement('#rooms-list')
          }
          onOpenOffers={onOpenOffers}
          onOpenMealPlans={onOpenMealPlans}
          onOpenFaq={onOpenFaq}
          onNavigateContact={onNavigateContact}
          bookingHref={defaultBookingUrl}
          onBookingClick={() => scrollToElement('#rooms-cta')}
          activeNavId="rooms"
        />

        <div className="relative z-10 max-w-[960px] mx-auto px-4 sm:px-8 pt-6 pb-12 sm:pb-14 text-center space-y-3">
          <h1 className="font-sans text-3xl sm:text-4xl lg:text-[44px] font-normal uppercase tracking-[0.16em] sm:tracking-[0.22em] text-white leading-[1.2] text-balance drop-shadow-sm">
            {copy.pageTitle}
          </h1>
          <p className="text-[11px] sm:text-sm font-light tracking-[0.1em] sm:tracking-[0.12em] uppercase text-white/90">
            {copy.heroSubtitle}
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* Breadcrumb, Intro & Quick Room Jump Strip */}
        <section className="py-10 sm:py-12 bg-[#f7fafb] border-b border-slate-200/70">
          <div className="max-w-[920px] mx-auto px-4 sm:px-8 text-center">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-[11px] font-normal uppercase tracking-[0.16em] text-[#596575] mb-4"
            >
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="hover:text-[#00afc0] transition-colors"
              >
                {copy.breadcrumbHome}
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#1f335c] font-medium">{copy.breadcrumbCurrent}</span>
            </nav>

            <h2 className="font-sans text-xl sm:text-2xl lg:text-[26px] font-normal text-[#1f335c] leading-[1.35] mb-3 text-balance">
              {copy.introTitle}
            </h2>
            <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75] max-w-2xl mx-auto">
              {copy.introBody}
            </p>

            {/* Simple anchor links to the 4 room categories */}
            <nav
              aria-label={copy.quickNavLabel}
              className="mt-7 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
            >
              {rooms.map((room) => (
                <a
                  key={room.id}
                  href={`#room-${room.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToElement(`#room-${room.id}`);
                  }}
                  className="min-h-[36px] inline-flex items-center text-xs font-medium tracking-[0.08em] uppercase text-[#1f335c] hover:text-[#00afc0] transition-colors border-b border-transparent hover:border-[#00afc0] whitespace-nowrap shrink-0"
                >
                  {getRoomName(room)}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Four Room Categories — Alternating 2-Column Editorial Rows */}
        <section id="rooms-list" aria-label={copy.pageTitle} className="bg-white">
          <div className="max-w-[1220px] mx-auto px-4 sm:px-8 divide-y divide-slate-200/80">
            {rooms.map((room, index) => {
              const localized = t.rooms[room.id];
              const roomName = getRoomName(room);
              const photos = getRoomPhotos(room);
              const activeIdx = photoIndexes[room.id] ?? 0;
              const currentPhoto = photos[activeIdx] ?? photos[0];
              const isReversed = index % 2 === 1;
              const amenitiesOpen = Boolean(expandedAmenities[room.id]);

              return (
                <article
                  key={room.id}
                  id={`room-${room.id}`}
                  className="scroll-mt-20 py-12 sm:py-16 lg:py-20"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Room Photo Carousel */}
                    <div
                      className={`lg:col-span-7 space-y-3 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 group">
                        <ImageWithFallback
                          key={currentPhoto.src}
                          src={currentPhoto.src}
                          alt={`${roomName} — ${currentPhoto.caption}`}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                        />

                        {photos.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() => stepPhoto(room.id, photos.length, -1)}
                              aria-label={`Previous photo of ${roomName}`}
                              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-[#00afc0] text-[#1f335c] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => stepPhoto(room.id, photos.length, 1)}
                              aria-label={`Next photo of ${roomName}`}
                              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-[#00afc0] text-[#1f335c] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => openLightbox(room)}
                          aria-label={`View gallery for ${roomName}`}
                          className="absolute top-3 right-3 h-9 px-3 bg-[#09152b]/70 hover:bg-[#00afc0] text-white text-[11px] font-medium uppercase tracking-[0.12em] inline-flex items-center gap-1.5 backdrop-blur-xs transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.accommodationPage.galleryBtn}</span>
                        </button>

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 py-3 flex items-end justify-between gap-4 text-white">
                          <p className="text-xs font-light text-white/95 line-clamp-1">
                            {currentPhoto.caption}
                          </p>
                          <span className="text-[11px] font-medium tabular-nums text-[#6ce6f2] shrink-0">
                            {activeIdx + 1} / {photos.length}
                          </span>
                        </div>
                      </div>

                      {photos.length > 1 && (
                        <div className="grid grid-cols-3 gap-2.5">
                          {photos.map((photo, pIdx) => (
                            <button
                              key={photo.src}
                              type="button"
                              onClick={() =>
                                setPhotoIndexes((prev) => ({ ...prev, [room.id]: pIdx }))
                              }
                              aria-label={`Show photo ${pIdx + 1} of ${roomName}`}
                              className={`aspect-[16/9] overflow-hidden bg-slate-100 border transition-all cursor-pointer ${
                                activeIdx === pIdx
                                  ? 'border-[#00afc0] ring-1 ring-[#00afc0]'
                                  : 'border-slate-200 opacity-75 hover:opacity-100'
                              }`}
                            >
                              <ImageWithFallback
                                src={photo.src}
                                alt={photo.caption}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Room Information Column */}
                    <div
                      className={`lg:col-span-5 space-y-5 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-normal text-[#00afc0] tracking-[0.04em] mb-2 tabular-nums">
                          <span>{localized?.roomSize ?? room.roomSize}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{localized?.view ?? room.view}</span>
                        </p>

                        <h2 className="font-sans text-2xl sm:text-[28px] font-normal uppercase tracking-[0.08em] text-[#1f335c] leading-tight mb-3 text-balance">
                          {roomName}
                        </h2>

                        <p className="text-[14px] sm:text-[15px] font-light text-[#475569] leading-[1.72]">
                          {localized?.fullDescription ?? room.fullDescription}
                        </p>
                      </div>

                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 py-4 border-y border-slate-200 text-xs">
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#596575] mb-0.5">
                            {t.accommodationPage.roomSize}
                          </dt>
                          <dd className="text-[#1f335c] font-medium tabular-nums">
                            {localized?.roomSize ?? room.roomSize}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#596575] mb-0.5">
                            {t.accommodationPage.maxOccupancy}
                          </dt>
                          <dd className="text-[#1f335c] font-medium">
                            {localized?.maxOccupancy ?? room.maxOccupancy}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#596575] mb-0.5">
                            {t.accommodationPage.bedConfig}
                          </dt>
                          <dd className="text-[#475569] leading-relaxed">
                            {localized?.bedType ?? room.bedType}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#596575] mb-0.5">
                            {t.accommodationPage.outdoorSpace}
                          </dt>
                          <dd className="text-[#475569]">
                            {localized?.outdoorSpace ?? room.outdoorSpace}
                          </dd>
                        </div>
                      </dl>

                      <div>
                        <button
                          type="button"
                          onClick={() => toggleAmenities(room.id)}
                          aria-expanded={amenitiesOpen}
                          className="min-h-[36px] inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#1f335c] hover:text-[#00afc0] transition-colors cursor-pointer"
                        >
                          <span>
                            {amenitiesOpen
                              ? t.accommodationPage.hideAmenities
                              : t.accommodationPage.showAmenities}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              amenitiesOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {amenitiesOpen && (
                          <ul className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#475569]">
                            {(localized?.features ?? room.features).map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <Check
                                  className="w-3.5 h-3.5 text-[#00afc0] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="pt-1 flex flex-wrap items-center gap-5">
                        <a
                          href={defaultBookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] px-6 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs whitespace-nowrap shrink-0"
                        >
                          {t.common.checkAvailability}
                        </a>

                        <a
                          href={room.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[44px] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#596575] hover:text-[#00afc0] transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>{t.common.officialRoomPage}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Quiet Closing CTA Band */}
        <section id="rooms-cta" className="py-12 sm:py-16 bg-[#f7fafb] border-t border-slate-200/70">
          <div className="max-w-[720px] mx-auto px-4 sm:px-8 text-center space-y-4">
            <h2 className="font-sans text-xl sm:text-2xl font-normal text-[#1f335c] text-balance">
              {copy.ctaHeading}
            </h2>
            <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.7]">
              {copy.ctaBody}
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <a
                href={defaultBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-7 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs whitespace-nowrap shrink-0"
              >
                {t.common.checkAvailability}
              </a>
              {onNavigateContact && (
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="min-h-[44px] px-6 inline-flex items-center justify-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copy.contactCta}
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      <Option4Footer
        onSelectRoom={handleSelectRoomLink}
        onSelectDining={() => onNavigateHome('#opt4-explore')}
        onNavigateSection={(selector) => onNavigateHome(selector)}
        onOpenAccommodation={() => scrollToElement('#rooms-list')}
        onOpenOffers={onOpenOffers}
        onOpenMealPlans={onOpenMealPlans}
        onOpenFaq={onOpenFaq}
        onOpenContact={onNavigateContact}
        onLogoClick={() => onNavigateHome()}
        includeCommunityLink={useIhotelierBooking}
        showLowerNavStrip={false}
        showResourceLinks={useIhotelierBooking}
      />

      <Option4NavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentPage="rooms"
        onNavigateHome={onNavigateHome}
        onOpenAccommodation={() => scrollToElement('#rooms-list')}
        onOpenOffers={onOpenOffers}
        onOpenMealPlans={onOpenMealPlans}
        onOpenFaq={onOpenFaq}
        onOpenContact={onNavigateContact}
        onScrollTo={scrollToElement}
        primaryCtaLabel={t.common.checkAvailability}
        onPrimaryCta={() => scrollToElement('#rooms-list')}
      />

      {/* Photo Lightbox Modal */}
      {lightboxRoom && (() => {
        const roomName = getRoomName(lightboxRoom);
        const photos = getRoomPhotos(lightboxRoom);
        const safeIdx = lightboxIdx % photos.length;
        const activePhoto = photos[safeIdx] ?? photos[0];

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${roomName} photo gallery`}
            className="fixed inset-0 z-50 bg-[#081523]/88 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setLightboxRoom(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#0e1c36] rounded-sm shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-4 text-white">
                <h3 className="font-sans text-sm sm:text-base font-normal uppercase tracking-[0.1em]">
                  {roomName}
                </h3>
                <button
                  type="button"
                  aria-label={t.common.close}
                  onClick={() => setLightboxRoom(null)}
                  className="w-10 h-10 bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center rounded-xs transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] bg-black">
                <ImageWithFallback
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={`${roomName} — ${activePhoto.caption}`}
                  className="w-full h-full object-contain"
                />
                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((safeIdx - 1 + photos.length) % photos.length)}
                      aria-label="Previous gallery photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/85 hover:bg-[#00afc0] text-[#1f335c] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIdx((safeIdx + 1) % photos.length)}
                      aria-label="Next gallery photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/85 hover:bg-[#00afc0] text-[#1f335c] hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-3 flex items-center justify-between gap-4 text-xs text-white/90 bg-[#09152b]">
                <p className="font-light">{activePhoto.caption}</p>
                <span className="tabular-nums text-[#6ce6f2] shrink-0">
                  {safeIdx + 1} / {photos.length}
                </span>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
