import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { RESORT_LOGO } from '../data/resortData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  OPTION2_DICTIONARIES,
  OPTION2_LANGUAGES,
  Option2Language,
  resolveOption2Language,
} from './option2I18n';

export type Option2PageKey = 'home' | 'rooms' | 'offers' | 'meal-plans' | 'contact';

interface Option2NavbarProps {
  currentPage: Option2PageKey;
  onNavigate: (page: Option2PageKey) => void;
  onBookNow: () => void;
}

export const Option2Navbar: React.FC<Option2NavbarProps> = ({
  currentPage,
  onNavigate,
  onBookNow,
}) => {
  const { language, setLanguage } = useLanguage();
  const langKey = resolveOption2Language(language);
  const copy = OPTION2_DICTIONARIES[langKey].nav;
  const activeLangMeta =
    OPTION2_LANGUAGES.find((item) => item.code === langKey) ?? OPTION2_LANGUAGES[0];

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navItems: Array<{ id: Option2PageKey; label: string }> = [
    { id: 'home', label: copy.home },
    { id: 'rooms', label: copy.rooms },
    { id: 'offers', label: copy.offers },
    { id: 'meal-plans', label: copy.mealPlans },
    { id: 'contact', label: copy.contact },
  ];

  const handleSelectPage = (page: Option2PageKey) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const handleSelectLang = (code: Option2Language) => {
    setLanguage(code);
    setLangMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'bg-white/98 backdrop-blur-md border-slate-200 shadow-xs'
          : 'bg-white border-slate-200/80'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-16 lg:h-[74px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand logo */}
        <button
          type="button"
          onClick={() => handleSelectPage('home')}
          aria-label="Ocean Paradise Resort & Spa Zanzibar Home"
          className="shrink-0 flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00afc0]"
        >
          <img
            src={RESORT_LOGO}
            alt="Ocean Paradise Resort & Spa Zanzibar"
            width={180}
            height={70}
            className="h-9 sm:h-10 lg:h-11 w-auto object-contain"
          />
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Option 2 Navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleSelectPage(item.id)}
                className={`relative py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00afc0] ${
                  active ? 'text-[#00afc0]' : 'text-[#1f335c] hover:text-[#00afc0]'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#00afc0]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language selector (EN / DE, extensible) + Booking button on the right */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={`${copy.languageLabel}: ${activeLangMeta.nativeName}`}
              className="h-10 px-2.5 sm:px-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#1f335c] border border-slate-200 hover:border-[#00afc0] bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00afc0]"
            >
              <Globe className="w-3.5 h-3.5 text-[#00afc0] shrink-0" aria-hidden="true" />
              <span>{activeLangMeta.shortCode}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label={copy.languageLabel}
                className="absolute right-0 top-full mt-2 w-40 bg-white border border-slate-200 shadow-lg py-1 z-[70]"
              >
                {OPTION2_LANGUAGES.map((lang) => {
                  const isSelected = lang.code === langKey;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelectLang(lang.code)}
                      className={`w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#f7fafb] text-[#1f335c] font-semibold'
                          : 'text-[#475569] hover:bg-[#f7fafb] hover:text-[#00afc0]'
                      }`}
                    >
                      <span>{lang.nativeName}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookNow();
            }}
            className="h-10 px-3.5 sm:px-5 inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00afc0]"
          >
            <span>{copy.bookNow}</span>
            <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? copy.closeMenuAria : copy.openMenuAria}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#1f335c] hover:text-[#00afc0] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-5 py-3 space-y-1 shadow-md">
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleSelectPage(item.id)}
                className={`w-full min-h-[44px] flex items-center justify-between text-sm font-medium border-b border-slate-100 last:border-b-0 cursor-pointer ${
                  active ? 'text-[#00afc0]' : 'text-[#1f335c]'
                }`}
              >
                <span>{item.label}</span>
                {active && <ArrowRight className="w-4 h-4 text-[#00afc0]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
