import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';
import { RESORT_CONTACT, RESORT_LOGO } from '../data/resortData';
import { FooterSocialLinks } from '../components/SocialLinksBar';
import { useLanguage } from '../i18n/LanguageContext';
import { OPTION2_DICTIONARIES, resolveOption2Language } from './option2I18n';
import { OPTION2_VERIFIED_LINKS } from './option2Data';
import { Option2PageKey } from './Option2Navbar';
import { Option2ModalType } from './Option2Modals';
import { Option2AwardsStrip } from './Option2AwardsStrip';

interface Option2FooterProps {
  onNavigate: (page: Option2PageKey) => void;
  onOpenModal: (modal: Option2ModalType) => void;
}

export const Option2Footer: React.FC<Option2FooterProps> = ({ onNavigate, onOpenModal }) => {
  const { language } = useLanguage();
  const dict = OPTION2_DICTIONARIES[resolveOption2Language(language)];
  const copy = dict.footer;

  return (
    <footer className="bg-white border-t border-slate-200 text-[#394554]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top brand + back to top */}
        <div className="py-8 border-b border-slate-200 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="cursor-pointer"
            aria-label="Ocean Paradise Resort & Spa Zanzibar Home"
          >
            <img
              src={RESORT_LOGO}
              alt="Ocean Paradise Resort & Spa Zanzibar"
              width={180}
              height={70}
              className="h-11 w-auto object-contain"
            />
          </button>
          <button
            type="button"
            aria-label={copy.backToTopAria}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 border border-slate-200 hover:border-[#00afc0] hover:text-[#00afc0] text-[#1f335c] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Middle directory */}
        <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-display text-2xl sm:text-[26px] text-[#1f335c] leading-snug max-w-md">
              {copy.tagline}
            </p>
            <div className="text-xs sm:text-sm text-[#596575] space-y-1">
              <p>{RESORT_CONTACT.address}</p>
              <p className="tabular-nums">{RESORT_CONTACT.phone}</p>
              <p>{RESORT_CONTACT.email}</p>
            </div>
            <Option2AwardsStrip compact />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="text-xs font-semibold text-[#1f335c] mb-3.5">{copy.exploreHeading}</h3>
              <ul className="space-y-2 text-[#596575]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="hover:text-[#00afc0] transition-colors cursor-pointer"
                  >
                    {dict.nav.home}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('rooms')}
                    className="hover:text-[#00afc0] transition-colors cursor-pointer"
                  >
                    {dict.nav.rooms}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('offers')}
                    className="hover:text-[#00afc0] transition-colors cursor-pointer"
                  >
                    {dict.nav.offers}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('meal-plans')}
                    className="hover:text-[#00afc0] transition-colors cursor-pointer"
                  >
                    {dict.nav.mealPlans}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="hover:text-[#00afc0] transition-colors cursor-pointer"
                  >
                    {dict.nav.contact}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#1f335c] mb-3.5">{copy.linksHeading}</h3>
              <ul className="space-y-2 text-[#596575]">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('services')}
                    className="hover:text-[#00afc0] transition-colors cursor-pointer"
                  >
                    {copy.servicesDirectory}
                  </button>
                </li>
                <li>
                  <a
                    href={OPTION2_VERIFIED_LINKS.brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#00afc0] transition-colors"
                  >
                    <span>{copy.brochure}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('community')}
                    className="hover:text-[#00afc0] transition-colors cursor-pointer"
                  >
                    {copy.communityProject}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('gallery')}
                    className="hover:text-[#00afc0] transition-colors cursor-pointer"
                  >
                    {copy.gallery}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#1f335c] mb-3.5">{copy.socialHeading}</h3>
              <FooterSocialLinks variant="editorial-list" />
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#596575]">
          <p>{copy.rights}</p>
          <p>{copy.region}</p>
        </div>
      </div>
    </footer>
  );
};
