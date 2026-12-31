import React, { useMemo, useState } from 'react';
import { Calendar, Check } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Option4SubpageHeader } from './Option4SubpageHeader';
import { Option4NavDrawer } from './Option4NavDrawer';
import { Option4Footer } from './Option4Footer';
import { buildOption2BookingUrl } from './ihotelierBookingConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { getCampaignBySlug } from './option4CampaignData';

interface Option4CampaignPageProps {
  campaignSlug: string;
  onNavigateHome: (sectionSelector?: string) => void;
  onNavigateAccommodation: (roomId?: string | null) => void;
  onOpenOffers?: () => void;
  onOpenMealPlans: () => void;
  onOpenFaq: () => void;
  onNavigateContact: () => void;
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

export const Option4CampaignPage: React.FC<Option4CampaignPageProps> = ({
  campaignSlug,
  onNavigateHome,
  onNavigateAccommodation,
  onOpenOffers,
  onOpenMealPlans,
  onOpenFaq,
  onNavigateContact,
}) => {
  const { language, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const campaign = useMemo(() => getCampaignBySlug(campaignSlug), [campaignSlug]);
  const copy = useMemo(() => {
    if (!campaign) return null;
    if (language === 'de') return campaign.locales.de;
    if (language === 'fr') return campaign.locales.fr;
    return campaign.locales['en-GB'];
  }, [campaign, language]);

  const notFoundCopy = useMemo(() => {
    if (language === 'de') {
      return {
        title: 'Kampagne nicht gefunden',
        body: 'Dieser Direktlink ist nicht aktiv oder ungültig. Kehren Sie zur Startseite zurück, um unsere aktuellen Zimmer und Angebote anzusehen.',
        cta: 'Zur Startseite',
      };
    }
    if (language === 'fr') {
      return {
        title: 'Campagne introuvable',
        body: 'Ce lien direct n’est pas actif ou n’est pas valide. Revenez à l’accueil pour découvrir nos chambres et offres actuelles.',
        cta: 'Retour à l’accueil',
      };
    }
    return {
      title: 'Campaign not found',
      body: 'This direct campaign link is not active or does not exist. Return to the homepage to explore our rooms and current offers.',
      cta: 'Back to Home',
    };
  }, [language]);

  const referenceLabel =
    language === 'de'
      ? 'Kampagnencode-Platzhalter'
      : language === 'fr'
        ? 'Code campagne provisoire'
        : 'Campaign code placeholder';

  const todayIso = useMemo(() => formatIsoDate(new Date()), []);
  const [checkIn, setCheckIn] = useState(() => addDays(todayIso, 14));
  const [checkOut, setCheckOut] = useState(() => addDays(todayIso, 19));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const nights = useMemo(() => {
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Number.isFinite(diff) && diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const bookingUrl = useMemo(() => {
    if (!checkIn || !checkOut || nights <= 0) return '#campaign-booking';
    return buildOption2BookingUrl({
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adults,
      children,
    });
  }, [checkIn, checkOut, nights, adults, children]);

  const scrollToElement = (selector: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b] font-sans">
      {!campaign || !copy ? (
        <>
          <Option4SubpageHeader
            solidHeader
            onOpenMenu={() => setMobileMenuOpen(true)}
            mobileMenuOpen={mobileMenuOpen}
            onNavigateHome={onNavigateHome}
            onNavigateAccommodation={onNavigateAccommodation}
            onOpenOffers={onOpenOffers}
            onOpenMealPlans={onOpenMealPlans}
            onOpenFaq={onOpenFaq}
            onNavigateContact={onNavigateContact}
            onBookingClick={() => onNavigateHome('#opt4-booking')}
          />
          <main className="flex-1 py-20 px-4 flex items-center justify-center bg-[#f7fafb]">
            <div className="max-w-lg w-full bg-white border border-slate-200 p-8 sm:p-10 text-center space-y-5">
              <h1 className="font-sans text-2xl font-normal uppercase tracking-[0.1em] text-[#1f335c]">
                {notFoundCopy.title}
              </h1>
              <p className="text-sm font-light text-[#475569] leading-[1.75]">
                {notFoundCopy.body}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateHome()}
                  className="min-h-[44px] px-6 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs cursor-pointer"
                >
                  {notFoundCopy.cta}
                </button>
              </div>
            </div>
          </main>
        </>
      ) : (
        <>
          {/* Campaign Hero Banner with Option 1 identical header & navigation */}
          <section
            id="campaign-hero"
            className="relative w-full min-h-[500px] lg:min-h-[560px] flex flex-col justify-between overflow-hidden bg-[#132645]"
          >
            <ImageWithFallback
              src={campaign.heroImage}
              alt={campaign.heroAlt}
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
              onNavigateAccommodation={onNavigateAccommodation}
              onOpenOffers={onOpenOffers}
              onOpenMealPlans={onOpenMealPlans}
              onOpenFaq={onOpenFaq}
              onNavigateContact={onNavigateContact}
              bookingHref="#campaign-booking"
              onBookingClick={() => scrollToElement('#campaign-booking')}
            />

            <div className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-[960px] mx-auto px-4 sm:px-8 py-10 text-center space-y-3.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#6ce6f2]">
                {copy.badge}
              </p>
              <h1 className="font-sans text-2xl sm:text-4xl lg:text-[42px] font-normal uppercase tracking-[0.12em] sm:tracking-[0.2em] text-white leading-[1.25] text-balance drop-shadow-sm">
                {copy.headline}
              </h1>
              <p className="text-[11px] sm:text-sm font-light tracking-[0.12em] uppercase text-white/90">
                {copy.subtitle}
              </p>
              <p className="inline-flex items-center gap-2 pt-1 text-xs sm:text-[13px] font-normal text-white/95 tabular-nums">
                <Calendar className="w-4 h-4 text-[#6ce6f2] shrink-0" aria-hidden="true" />
                <span>{copy.dateRange}</span>
              </p>
            </div>

            {/* Inline Booking Bar */}
            <div id="campaign-booking" className="relative z-20 px-4 sm:px-8 pb-6 sm:pb-8 scroll-mt-20">
              <div className="max-w-[840px] mx-auto bg-white rounded-sm shadow-xl px-3.5 py-3 sm:px-5 sm:py-3">
                <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_auto_auto_auto] gap-2.5 md:gap-3 items-center">
                  <div className="col-span-1 border-b md:border-b-0 md:border-r border-slate-200 pb-1.5 md:pb-0 md:pr-2">
                    <label
                      htmlFor="campaign-checkin"
                      className="block px-1 text-[10px] uppercase tracking-[0.1em] text-[#596575]"
                    >
                      {t.common.checkIn}
                    </label>
                    <input
                      id="campaign-checkin"
                      type="date"
                      min={todayIso}
                      value={checkIn}
                      onChange={(e) => {
                        setBookingError(null);
                        setCheckIn(e.target.value);
                        if (e.target.value && checkOut && e.target.value >= checkOut) {
                          setCheckOut(addDays(e.target.value, 1));
                        }
                      }}
                      className="w-full min-h-[38px] px-1 text-xs sm:text-sm text-[#1f335c] font-medium bg-transparent tabular-nums focus:outline-none"
                    />
                  </div>

                  <div className="col-span-1 border-b md:border-b-0 md:border-r border-slate-200 pb-1.5 md:pb-0 md:pr-2">
                    <label
                      htmlFor="campaign-checkout"
                      className="block px-1 text-[10px] uppercase tracking-[0.1em] text-[#596575]"
                    >
                      {t.common.checkOut}
                    </label>
                    <input
                      id="campaign-checkout"
                      type="date"
                      min={addDays(checkIn || todayIso, 1)}
                      value={checkOut}
                      onChange={(e) => {
                        setBookingError(null);
                        setCheckOut(e.target.value);
                      }}
                      className="w-full min-h-[38px] px-1 text-xs sm:text-sm text-[#1f335c] font-medium bg-transparent tabular-nums focus:outline-none"
                    />
                  </div>

                  <div className="col-span-1 flex items-center justify-between gap-2 px-1 md:px-2.5 md:border-r border-slate-200 min-h-[44px]">
                    <label htmlFor="campaign-adults" className="text-xs text-[#596575]">
                      {t.common.adults}
                    </label>
                    <select
                      id="campaign-adults"
                      value={adults}
                      onChange={(e) => setAdults(Number(e.target.value))}
                      className="h-10 px-1 text-xs sm:text-sm font-semibold text-[#1f335c] bg-transparent tabular-nums focus:outline-none"
                    >
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-1 flex items-center justify-between gap-2 px-1 md:px-2.5 min-h-[44px]">
                    <label htmlFor="campaign-children" className="text-xs text-[#596575]">
                      {t.common.children}
                    </label>
                    <select
                      id="campaign-children"
                      value={children}
                      onChange={(e) => setChildren(Number(e.target.value))}
                      className="h-10 px-1 text-xs sm:text-sm font-semibold text-[#1f335c] bg-transparent tabular-nums focus:outline-none"
                    >
                      {[0, 1, 2, 3].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-2 md:col-span-1">
                    <a
                      href={bookingUrl}
                      target={nights > 0 ? '_blank' : undefined}
                      rel={nights > 0 ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (!checkIn || !checkOut || nights <= 0) {
                          e.preventDefault();
                          setBookingError(t.common.bookingDateError);
                        }
                      }}
                      className="w-full min-h-[44px] px-5 inline-flex items-center justify-center text-center text-[11px] font-semibold tracking-wider uppercase text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs whitespace-nowrap"
                    >
                      {copy.ctaLabel}
                    </a>
                  </div>
                </div>
                {bookingError && (
                  <p role="alert" className="mt-1.5 text-xs text-[#a92c3c] text-center">
                    {bookingError}
                  </p>
                )}
              </div>
            </div>
          </section>

          <main className="flex-1">
            {/* Campaign Intro */}
            <section className="py-12 sm:py-16 bg-[#f7fafb] border-b border-slate-200/70">
              <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center space-y-4">
                <h2 className="font-sans text-xl sm:text-2xl lg:text-[26px] font-normal text-[#1f335c] leading-[1.35] text-balance">
                  {copy.introHeading}
                </h2>
                <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75]">
                  {copy.introBody}
                </p>
                <p className="pt-1 text-xs text-[#596575]">
                  <span className="uppercase tracking-[0.14em]">{referenceLabel}:</span>{' '}
                  <span className="font-medium text-[#1f335c] tabular-nums">
                    {campaign.promoCodePlaceholder}
                  </span>
                </p>
              </div>
            </section>

            {/* Campaign Highlights */}
            <section className="py-12 sm:py-16 lg:py-20 bg-white">
              <div className="max-w-[1060px] mx-auto px-4 sm:px-8">
                <h2 className="font-sans text-lg sm:text-2xl font-normal uppercase tracking-[0.1em] text-[#1f335c] mb-8 text-center">
                  {copy.highlightsHeading}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {copy.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="p-6 bg-[#f7fafb] border border-slate-200/80 space-y-2"
                    >
                      <h3 className="font-sans text-sm font-medium uppercase tracking-[0.08em] text-[#1f335c]">
                        {item.title}
                      </h3>
                      <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.7]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Terms & Conditions Placeholder */}
                <div className="mt-12 pt-10 border-t border-slate-200">
                  <h2 className="font-sans text-base sm:text-lg font-normal uppercase tracking-[0.08em] text-[#1f335c] mb-4">
                    {copy.termsHeading}
                  </h2>
                  <ul className="space-y-2.5 text-[13px] sm:text-sm font-light text-[#475569]">
                    {copy.terms.map((term) => (
                      <li key={term} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Action Row */}
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToElement('#campaign-booking')}
                    className="min-h-[44px] px-7 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs cursor-pointer"
                  >
                    {copy.ctaLabel}
                  </button>
                  <button
                    type="button"
                    onClick={onNavigateContact}
                    className="min-h-[44px] px-7 inline-flex items-center justify-center text-[11px] font-medium uppercase tracking-[0.14em] text-[#1f335c] border border-slate-300 hover:border-[#00afc0] hover:text-[#00afc0] transition-colors rounded-xs cursor-pointer"
                  >
                    {copy.secondaryCtaLabel}
                  </button>
                </div>
              </div>
            </section>
          </main>
        </>
      )}

      {/* Standard Option 2 Footer (no campaign links) */}
      <Option4Footer
        onSelectRoom={(roomId) => onNavigateAccommodation(roomId)}
        onSelectDining={() => onNavigateHome('#opt4-explore')}
        onNavigateSection={(selector) => onNavigateHome(selector)}
        onOpenAccommodation={() => onNavigateAccommodation(null)}
        onOpenOffers={onOpenOffers}
        onOpenMealPlans={onOpenMealPlans}
        onOpenFaq={onOpenFaq}
        onOpenContact={onNavigateContact}
        onLogoClick={() => onNavigateHome()}
        includeCommunityLink={true}
        showLowerNavStrip={true}
        showResourceLinks={true}
      />

      {/* Standard Option 2 Navigation Drawer (no campaign links) */}
      <Option4NavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentPage="home"
        onNavigateHome={onNavigateHome}
        onOpenAccommodation={() => onNavigateAccommodation(null)}
        onOpenOffers={onOpenOffers}
        onOpenContact={onNavigateContact}
        onScrollTo={scrollToElement}
        primaryCtaLabel={t.common.bookYourStay}
        onPrimaryCta={() =>
          campaign ? scrollToElement('#campaign-booking') : onNavigateHome('#opt4-booking')
        }
      />
    </div>
  );
};
