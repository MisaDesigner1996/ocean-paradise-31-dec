import React, { useMemo, useState } from 'react';
import { Calendar, Check, ChevronDown, ExternalLink } from 'lucide-react';
import { SPECIAL_OFFERS, buildOfficialBookingUrl } from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Option4SubpageHeader } from './Option4SubpageHeader';
import { Option4NavDrawer } from './Option4NavDrawer';
import { Option4Footer } from './Option4Footer';
import { buildOption2BookingUrl } from './ihotelierBookingConfig';
import {
  OPTION2_OFFERS_SCROLL_BLOCKS,
  OfferScrollBlockItem,
  formatOfferDateRange,
  getLocalTodayIso,
  isOfferActive,
} from './option4OffersScrollData';
import { useLanguage } from '../i18n/LanguageContext';

interface Option4OffersPageProps {
  onNavigateHome: (sectionSelector?: string) => void;
  onNavigateRooms: (roomId?: string | null) => void;
  onOpenMealPlans?: () => void;
  onOpenFaq?: () => void;
  onNavigateContact?: () => void;
  useIhotelierBooking?: boolean;
}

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

interface ResolvedOffer {
  block: OfferScrollBlockItem;
  title: string;
  description: string;
  dateRange: string;
  highlights: string[];
  terms: string[];
  officialUrl: string;
  isFeatured: boolean;
}

export const Option4OffersPage: React.FC<Option4OffersPageProps> = ({
  onNavigateHome,
  onNavigateRooms,
  onOpenMealPlans,
  onOpenFaq,
  onNavigateContact,
  useIhotelierBooking = false,
}) => {
  const { language, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openTerms, setOpenTerms] = useState<Record<string, boolean>>({});

  const isDe = language === 'de';
  const isFr = language === 'fr';

  const copy = useMemo(() => {
    if (isDe) {
      return {
        pageTitle: 'Angebote',
        heroSubtitle: '10 % Direktbucherrabatt · Aktuelle Aktionszeiträume',
        breadcrumbHome: 'Startseite',
        breadcrumbCurrent: 'Angebote',
        introTitle: 'Aktuelle Direktbuchungsangebote',
        introBody:
          'Jedes Angebot zeigt seinen gültigen Buchungs- oder Reisezeitraum (Platzhalterdaten) und wird nach Ablauf automatisch ausgeblendet.',
        featuredLabel: 'Empfohlenes Direktbucherangebot',
        termsToggleShow: 'Angebotsbedingungen anzeigen',
        termsToggleHide: 'Angebotsbedingungen ausblenden',
        bookDirectCta: 'Direkt buchen',
        placeholderDatesNote: 'Platzhalterdaten',
        emptyTitle: 'Derzeit keine aktiven Angebote',
        emptyBody:
          'Alle zeitlich begrenzten Angebote sind aktuell abgelaufen. Schauen Sie sich gerne unsere Zimmer an oder kontaktieren Sie uns direkt.',
        viewRoomsCta: 'Zimmer ansehen',
        contactHeading: 'Fragen zu einem Angebot?',
        contactBody:
          'Unsere Reservierungsabteilung berät Sie gerne zu Verfügbarkeiten, Aufenthaltsdaten und Direktbuchungskonditionen.',
        contactCta: 'Kontakt aufnehmen',
        validLabel: 'Gültig',
      };
    }
    if (isFr) {
      return {
        pageTitle: 'Offres',
        heroSubtitle: '10 % de remise en réservation directe · Dates provisoires',
        breadcrumbHome: 'Accueil',
        breadcrumbCurrent: 'Offres',
        introTitle: 'Offres spéciales en réservation directe',
        introBody:
          'Chaque offre affiche ses dates de validité (dates provisoires) et disparaît automatiquement une fois terminée.',
        featuredLabel: 'Offre directe en vedette',
        termsToggleShow: 'Voir les conditions',
        termsToggleHide: 'Masquer les conditions',
        bookDirectCta: 'Réserver en direct',
        placeholderDatesNote: 'Dates provisoires',
        emptyTitle: 'Aucune offre active pour le moment',
        emptyBody:
          'Toutes les offres temporaires sont actuellement expirées. Découvrez nos chambres ou contactez notre équipe directement.',
        viewRoomsCta: 'Voir les chambres',
        contactHeading: 'Une question sur une offre ?',
        contactBody:
          'Notre service de réservation vous renseigne volontiers sur les disponibilités et conditions en réservation directe.',
        contactCta: 'Nous contacter',
        validLabel: 'Valable',
      };
    }
    return {
      pageTitle: 'Offers',
      heroSubtitle: '10% Direct Booking Offer · Active Promotional Dates',
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Offers',
      introTitle: 'Direct booking offers & seasonal privileges',
      introBody:
        'Every offer displays its valid dates (placeholder dates) and automatically hides once the end date has passed.',
      featuredLabel: 'Featured direct booking offer',
      termsToggleShow: 'View Terms & Conditions',
      termsToggleHide: 'Hide Terms & Conditions',
      bookDirectCta: 'Book Direct',
      placeholderDatesNote: 'Placeholder dates',
      emptyTitle: 'No active offers right now',
      emptyBody:
        'All time-limited offers have currently ended. Feel free to browse our rooms or contact our reservations team directly.',
      viewRoomsCta: 'View Rooms',
      contactHeading: 'Questions about an offer?',
      contactBody:
        'Our reservations team is happy to confirm eligible dates, room availability, and direct booking rates.',
      contactCta: 'Contact Us',
      validLabel: 'Valid',
    };
  }, [isDe, isFr]);

  const activeOffers = useMemo<ResolvedOffer[]>(() => {
    const todayIso = getLocalTodayIso();
    return OPTION2_OFFERS_SCROLL_BLOCKS.filter((block) => isOfferActive(block, todayIso)).map(
      (block) => {
        const baseOffer =
          SPECIAL_OFFERS.find((o) => o.id === block.offerId) ?? SPECIAL_OFFERS[0];
        const localized = t.offers[block.offerId];
        const formattedDates =
          formatOfferDateRange(block.startDate, block.endDate, language) ??
          localized?.validity ??
          baseOffer.validity;

        return {
          block,
          title: localized?.title ?? block.title,
          description: localized?.summary ?? block.description,
          dateRange: formattedDates,
          highlights: localized?.highlights ?? baseOffer.highlights,
          terms: localized?.terms ?? baseOffer.terms,
          officialUrl: block.href || baseOffer.officialUrl,
          isFeatured: block.id === 'direct-booking-discount',
        };
      }
    );
  }, [language, t.offers]);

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

  const toggleTerms = (id: string) => {
    setOpenTerms((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToElement = (selector: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b] font-sans">
      {/* Inner Page Hero Banner */}
      <section
        id="offers-hero"
        className="relative w-full min-h-[380px] lg:min-h-[440px] flex flex-col justify-between overflow-hidden bg-[#132645]"
      >
        <ImageWithFallback
          src="/images/opr/resort-7.jpg"
          alt="Evening lanterns illuminating the tropical gardens at Ocean Paradise Resort & Spa Zanzibar"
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
          onNavigateAccommodation={onNavigateRooms}
          onOpenOffers={() => scrollToElement('#offers-list')}
          onOpenMealPlans={onOpenMealPlans}
          onOpenFaq={onOpenFaq}
          onNavigateContact={onNavigateContact}
          bookingHref={defaultBookingUrl}
          onBookingClick={() => scrollToElement('#offers-list')}
          activeNavId="offers"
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
        {/* Breadcrumb & Intro Strip */}
        <section className="py-10 sm:py-12 bg-[#f7fafb] border-b border-slate-200/70">
          <div className="max-w-[820px] mx-auto px-4 sm:px-8 text-center">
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
          </div>
        </section>

        {/* Active Offers List (auto-hides expired offers based on endDate) */}
        <section id="offers-list" aria-label={copy.pageTitle} className="bg-white">
          <div className="max-w-[1220px] mx-auto px-4 sm:px-8">
            {activeOffers.length === 0 ? (
              <div className="py-20 text-center max-w-xl mx-auto space-y-4">
                <h2 className="font-sans text-2xl font-normal text-[#1f335c]">
                  {copy.emptyTitle}
                </h2>
                <p className="text-sm font-light text-[#475569] leading-[1.75]">
                  {copy.emptyBody}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigateRooms(null)}
                    className="min-h-[44px] px-7 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs cursor-pointer whitespace-nowrap"
                  >
                    {copy.viewRoomsCta}
                  </button>
                  {onNavigateContact && (
                    <button
                      type="button"
                      onClick={onNavigateContact}
                      className="min-h-[44px] px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      {copy.contactCta}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="divide-y divide-slate-200/80">
                {activeOffers.map((offer, index) => {
                  const isReversed = index % 2 === 1;
                  const isTermsOpen = Boolean(openTerms[offer.block.id]);
                  const termsId = `offer-terms-${offer.block.id}`;

                  return (
                    <article
                      key={offer.block.id}
                      id={`offer-${offer.block.id}`}
                      className="scroll-mt-20 py-12 sm:py-16 lg:py-20"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        {/* Offer Image */}
                        <div
                          className={`lg:col-span-6 ${
                            isReversed ? 'lg:order-2' : 'lg:order-1'
                          }`}
                        >
                          <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                            <ImageWithFallback
                              src={offer.block.image}
                              alt={`${offer.title} at Ocean Paradise Resort & Spa Zanzibar`}
                              className="w-full h-full object-cover object-center"
                            />
                          </div>
                        </div>

                        {/* Offer Details */}
                        <div
                          className={`lg:col-span-6 space-y-5 ${
                            isReversed ? 'lg:order-1' : 'lg:order-2'
                          }`}
                        >
                          <div className="space-y-2.5">
                            {offer.isFeatured && (
                              <p className="text-xs font-medium text-[#00afc0] tracking-[0.04em]">
                                {copy.featuredLabel}
                              </p>
                            )}

                            <h2 className="font-sans text-2xl sm:text-[28px] font-normal uppercase tracking-[0.06em] text-[#1f335c] leading-tight text-balance">
                              {offer.title}
                            </h2>

                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] text-[#1f335c] pt-1">
                              <Calendar
                                className="w-4 h-4 text-[#00afc0] shrink-0"
                                aria-hidden="true"
                              />
                              <span className="font-medium tabular-nums">
                                {copy.validLabel}: {offer.dateRange}
                              </span>
                              <span className="text-[#596575]" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-[#596575]">{copy.placeholderDatesNote}</span>
                            </div>
                          </div>

                          <p className="text-[14px] sm:text-[15px] font-light text-[#475569] leading-[1.72]">
                            {offer.description}
                          </p>

                          <ul className="space-y-2 py-4 border-y border-slate-200 text-xs sm:text-[13px] text-[#394554]">
                            {offer.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <Check
                                  className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div>
                            <button
                              type="button"
                              aria-expanded={isTermsOpen}
                              aria-controls={termsId}
                              onClick={() => toggleTerms(offer.block.id)}
                              className="min-h-[36px] inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#1f335c] hover:text-[#00afc0] transition-colors cursor-pointer"
                            >
                              <span>
                                {isTermsOpen ? copy.termsToggleHide : copy.termsToggleShow}
                              </span>
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  isTermsOpen ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>

                            {isTermsOpen && (
                              <ul
                                id={termsId}
                                className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-xs font-light text-[#596575] leading-[1.65]"
                              >
                                {offer.terms.map((term) => (
                                  <li key={term} className="flex items-start gap-2">
                                    <span className="text-[#00afc0] select-none" aria-hidden="true">
                                      ·
                                    </span>
                                    <span>{term}</span>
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
                              {copy.bookDirectCta}
                            </a>

                            <a
                              href={offer.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="min-h-[44px] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#596575] hover:text-[#00afc0] transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>{t.common.officialOfferDetails}</span>
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Quiet Closing CTA Band */}
        <section className="py-12 sm:py-16 bg-[#f7fafb] border-t border-slate-200/70">
          <div className="max-w-[720px] mx-auto px-4 sm:px-8 text-center space-y-4">
            <h2 className="font-sans text-xl sm:text-2xl font-normal text-[#1f335c] text-balance">
              {copy.contactHeading}
            </h2>
            <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.7]">
              {copy.contactBody}
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateRooms(null)}
                className="min-h-[44px] px-7 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.viewRoomsCta}
              </button>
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
        onSelectRoom={(roomId) => onNavigateRooms(roomId)}
        onSelectDining={() => onNavigateHome('#opt4-explore')}
        onNavigateSection={(selector) => onNavigateHome(selector)}
        onOpenAccommodation={() => onNavigateRooms(null)}
        onOpenOffers={() => scrollToElement('#offers-list')}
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
        currentPage="offers"
        onNavigateHome={onNavigateHome}
        onOpenAccommodation={() => onNavigateRooms(null)}
        onOpenOffers={() => scrollToElement('#offers-list')}
        onOpenMealPlans={onOpenMealPlans}
        onOpenFaq={onOpenFaq}
        onOpenContact={onNavigateContact}
        onScrollTo={scrollToElement}
        primaryCtaLabel={copy.bookDirectCta}
        onPrimaryCta={() => scrollToElement('#offers-list')}
      />
    </div>
  );
};
