import React, { useEffect, useState } from 'react';
import { ArrowLeft, Mail, MapPin, Menu, Phone } from 'lucide-react';
import { RESORT_CONTACT, RESORT_LOGO } from '../data/resortData';
import { MenuSearchBar } from '../components/MenuSearchBar';
import { LanguageSelector } from '../components/LanguageSelector';
import { useLanguage } from '../i18n/LanguageContext';

interface Option4SubpageHeaderProps {
  onOpenMenu: () => void;
  mobileMenuOpen: boolean;
  onNavigateHome: (sectionSelector?: string) => void;
  onNavigateAccommodation: (roomId?: string | null) => void;
  onOpenOffers?: () => void;
  onOpenMealPlans?: () => void;
  onOpenFaq?: () => void;
  onNavigateContact?: () => void;
  bookingHref?: string;
  onBookingClick: () => void;
  solidHeader?: boolean;
  activeNavId?: 'rooms' | 'offers' | 'accommodation' | 'meal-plans' | 'faq' | 'contact';
}

/**
 * Renders the exact same sticky bar + overlay header + centered desktop nav row
 * as Option 1, for Option 2 subpages (Meal Plans, FAQ, Campaign).
 */
export const Option4SubpageHeader: React.FC<Option4SubpageHeaderProps> = ({
  onOpenMenu,
  mobileMenuOpen,
  onNavigateHome,
  onNavigateAccommodation,
  onOpenOffers,
  onOpenMealPlans,
  onOpenFaq,
  onNavigateContact,
  bookingHref = '#opt4-booking',
  onBookingClick,
  solidHeader = false,
  activeNavId,
}) => {
  const { language, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  const roomsLabel =
    language === 'de' ? 'Zimmer' : language === 'fr' ? 'Chambres' : 'Rooms';
  const offersLabel =
    language === 'de' ? 'Angebote' : language === 'fr' ? 'Offres' : 'Offers';
  const mealPlansLabel =
    language === 'de' ? 'Verpflegung' : language === 'fr' ? 'Formules' : 'Meal Plans';
  const galleryLabel =
    language === 'de' ? 'Galerie' : language === 'fr' ? 'Galerie' : 'Gallery';
  const contactLocationLabel =
    language === 'de'
      ? 'Kontakt & Anfahrt'
      : language === 'fr'
        ? 'Contact & accès'
        : 'Contact & Location';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: t.drawerNav.home, selector: '/option-2' },
    { id: 'rooms', label: roomsLabel, selector: '/option-2/rooms' },
    { id: 'offers', label: offersLabel, selector: '/option-2/offers' },
    ...(onOpenMealPlans
      ? [{ id: 'meal-plans', label: mealPlansLabel, selector: '/option-2/meal-plans' }]
      : []),
    { id: 'gallery', label: galleryLabel, selector: '#opt4-gallery' },
    { id: 'contact', label: contactLocationLabel, selector: '/option-2/contact' },
  ];

  const handleSearchNavigate = (item: { key: string; selector: string }) => {
    if (item.key === 'accommodation') {
      onNavigateAccommodation(null);
    } else if (item.key === 'offers' && onOpenOffers) {
      onOpenOffers();
    } else if (item.key === 'meal-plans' && onOpenMealPlans) {
      onOpenMealPlans();
    } else if (item.key === 'faq' && onOpenFaq) {
      onOpenFaq();
    } else if (item.key === 'location' && onNavigateContact) {
      onNavigateContact();
    } else {
      onNavigateHome(item.selector);
    }
  };

  return (
    <>
      {/* Fixed Sticky Header on Scroll (identical to Option 1) */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 bg-[#1f335c]/96 backdrop-blur-md border-b border-white/10 shadow-md transition-all duration-200 ${
          scrolled ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-3 sm:px-8 h-14 flex items-center justify-between sm:grid sm:grid-cols-[1fr_auto_1fr] gap-1.5 sm:gap-2">
          <div className="justify-self-start flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label={t.common.openMenuAria}
              aria-expanded={mobileMenuOpen}
              className="min-w-[40px] min-h-[44px] inline-flex items-center gap-1.5 text-white hover:text-[#6ce6f2] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-normal tracking-[0.14em] uppercase whitespace-nowrap">
                {t.common.menu}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="hidden md:inline-flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase text-white/80 hover:text-[#6ce6f2] transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.common.home}</span>
            </button>
          </div>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            aria-label="Return to Ocean Paradise Resort & Spa Zanzibar Home"
            className="justify-self-center inline-flex items-center justify-center shrink-0"
          >
            <img
              src={RESORT_LOGO}
              alt="Ocean Paradise Resort & Spa Zanzibar"
              width={130}
              height={48}
              className="h-6 sm:h-9 w-auto max-w-[96px] sm:max-w-none object-contain brightness-0 invert"
            />
          </a>

          <div className="justify-self-end flex items-center gap-1 sm:gap-2.5 shrink-0">
            <MenuSearchBar
              layout="option4"
              variant="dark"
              includeOption2Pages
              onBeforeNavigate={handleSearchNavigate}
            />
            <a
              href={bookingHref}
              onClick={(e) => {
                e.preventDefault();
                onBookingClick();
              }}
              className="min-h-[38px] px-2 sm:px-4 max-w-[100px] sm:max-w-none inline-flex items-center justify-center text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.12em] uppercase text-white bg-[#00afc0] hover:bg-[#008e9c] transition-colors rounded-xs whitespace-nowrap shrink-0 truncate"
            >
              {t.common.bookNow}
            </a>
            <LanguageSelector variant="dark" />
          </div>
        </div>
      </div>

      {/* Overlay Header (identical to Option 1) */}
      <header
        className={`relative z-20 w-full transition-opacity duration-200 ${
          solidHeader ? 'bg-[#132645]' : ''
        } ${scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-4 pb-2 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label={t.common.openMenuAria}
              aria-expanded={mobileMenuOpen}
              className="min-w-[40px] min-h-[44px] inline-flex items-center gap-2 text-white hover:text-[#6ce6f2] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
              <span className="hidden sm:inline text-xs font-normal tracking-wider uppercase whitespace-nowrap">
                {t.common.menu}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="hidden md:inline-flex items-center gap-1.5 min-h-[40px] text-[11px] font-normal tracking-[0.14em] uppercase text-white/85 hover:text-[#6ce6f2] transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.common.home}</span>
            </button>
          </div>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            aria-label="Ocean Paradise Resort & Spa Zanzibar Home"
            className="inline-flex items-center justify-center shrink-0"
          >
            <img
              src={RESORT_LOGO}
              alt="Ocean Paradise Resort & Spa Zanzibar"
              width={150}
              height={54}
              className="h-9 sm:h-12 w-auto object-contain brightness-0 invert"
            />
          </a>

          <div className="flex items-center gap-1 sm:gap-1.5 text-white shrink-0">
            <a
              href={`tel:${RESORT_CONTACT.phone.replace(/\s+/g, '')}`}
              aria-label="Call Resort Reception"
              className="hidden sm:flex w-9 h-10 items-center justify-center hover:text-[#6ce6f2] transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href="#opt4-location"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateContact) {
                  onNavigateContact();
                } else {
                  onNavigateHome('#opt4-location');
                }
              }}
              aria-label="View Resort Location"
              className="hidden sm:flex w-9 h-10 items-center justify-center hover:text-[#6ce6f2] transition-colors"
            >
              <MapPin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${RESORT_CONTACT.email}`}
              aria-label="Email Resort"
              className="hidden sm:flex w-9 h-10 items-center justify-center hover:text-[#6ce6f2] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <div className="lg:hidden">
              <MenuSearchBar
                layout="option4"
                variant="dark"
                includeOption2Pages
                onBeforeNavigate={handleSearchNavigate}
              />
            </div>
            <LanguageSelector variant="dark" className="ml-0.5 sm:ml-1.5" />
          </div>
        </div>

        {/* Centered Uppercase Nav Row (identical to Option 1) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 px-4 py-2.5 text-[10px] xl:text-[11px] font-normal uppercase tracking-[0.12em] xl:tracking-[0.15em] text-white/95"
        >
          {navLinks.map((link) => {
            const isCurrent =
              activeNavId === link.id ||
              (activeNavId === 'accommodation' && link.id === 'rooms');
            return (
              <a
                key={link.id}
                href={link.selector}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  if (link.id === 'home') {
                    onNavigateHome();
                  } else if (link.id === 'rooms') {
                    onNavigateAccommodation(null);
                  } else if (link.id === 'meal-plans' && onOpenMealPlans) {
                    onOpenMealPlans();
                  } else if (link.id === 'offers' && onOpenOffers) {
                    onOpenOffers();
                  } else if (link.id === 'contact' && onNavigateContact) {
                    onNavigateContact();
                  } else {
                    onNavigateHome(link.selector);
                  }
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
                  isCurrent
                    ? 'text-[#6ce6f2] border-b border-[#6ce6f2]'
                    : 'hover:text-[#6ce6f2]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="hidden lg:block shrink-0">
            <MenuSearchBar
              layout="option4"
              variant="dark"
              includeOption2Pages
              onBeforeNavigate={handleSearchNavigate}
            />
          </div>
        </nav>
      </header>
    </>
  );
};
