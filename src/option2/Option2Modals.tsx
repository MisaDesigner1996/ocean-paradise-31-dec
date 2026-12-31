import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryItem } from '../data/resortData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { OPTION2_SERVICES_DIRECTORY, OPTION2_VERIFIED_LINKS } from './option2Data';
import { useLanguage } from '../i18n/LanguageContext';
import { OPTION2_DICTIONARIES, resolveOption2Language } from './option2I18n';

export type Option2ModalType = 'services' | 'community' | 'gallery' | null;

interface Option2ModalsProps {
  activeModal: Option2ModalType;
  onClose: () => void;
}

export const Option2Modals: React.FC<Option2ModalsProps> = ({ activeModal, onClose }) => {
  const { language } = useLanguage();
  const langKey = resolveOption2Language(language);
  const copy = OPTION2_DICTIONARIES[langKey].modals;

  const [category, setCategory] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleGallery = useMemo(() => {
    if (category === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
        } else {
          onClose();
        }
      } else if (activeModal === 'gallery' && lightboxIdx !== null && visibleGallery.length > 1) {
        if (e.key === 'ArrowRight') {
          setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % visibleGallery.length));
        } else if (e.key === 'ArrowLeft') {
          setLightboxIdx((prev) =>
            prev === null ? null : (prev - 1 + visibleGallery.length) % visibleGallery.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, lightboxIdx, visibleGallery.length, onClose]);

  if (!activeModal) return null;

  if (activeModal === 'services') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="opt2-services-title"
        className="fixed inset-0 z-50 bg-[#09152b]/75 backdrop-blur-xs flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="bg-white max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl p-6 sm:p-9"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-slate-200">
            <div>
              <h2 id="opt2-services-title" className="font-display text-2xl sm:text-3xl text-[#1f335c]">
                {copy.servicesTitle}
              </h2>
              <p className="text-sm text-[#596575] mt-1">{copy.servicesIntro}</p>
            </div>
            <button
              type="button"
              aria-label={copy.closeAria}
              onClick={onClose}
              className="w-10 h-10 bg-slate-100 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="divide-y divide-slate-200">
            {OPTION2_SERVICES_DIRECTORY.map((service) => (
              <div key={service.id} className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#1f335c]">
                    {langKey === 'de' ? service.titleDe : service.title}
                  </h3>
                  <p className="text-xs text-[#596575] mt-0.5">
                    {langKey === 'de' ? service.detailDe : service.detail}
                  </p>
                </div>
                {service.hours && (
                  <span className="text-xs text-[#00afc0] whitespace-nowrap shrink-0 tabular-nums">
                    {service.hours}
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="mt-5 pt-4 border-t border-slate-200 text-xs text-[#596575]">
            {OPTION2_VERIFIED_LINKS.servicesDirectoryPlaceholderNote}
          </p>
        </div>
      </div>
    );
  }

  if (activeModal === 'community') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="opt2-community-title"
        className="fixed inset-0 z-50 bg-[#09152b]/75 backdrop-blur-xs flex items-center justify-center p-4"
        onClick={onClose}
      >
        <div
          className="bg-white max-w-xl w-full overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative h-52 bg-slate-100">
            <ImageWithFallback
              src="/images/opr/community-1.jpg"
              alt="Pwani Mchangani Community Project"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              aria-label={copy.closeAria}
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-white/95 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 sm:p-8">
            <h2 id="opt2-community-title" className="font-display text-2xl sm:text-3xl text-[#1f335c] mb-3">
              {copy.communityTitle}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-6">{copy.communityBody}</p>
            <a
              href={OPTION2_VERIFIED_LINKS.communityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors"
            >
              <span>{copy.communityOfficialLink}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  const currentPhoto =
    lightboxIdx !== null && visibleGallery[lightboxIdx] ? visibleGallery[lightboxIdx] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="opt2-gallery-title"
      className="fixed inset-0 z-50 bg-[#09152b]/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
        } else {
          onClose();
        }
      }}
    >
      <div
        className="bg-white max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-200">
          <div className="flex items-center gap-4">
            <h2 id="opt2-gallery-title" className="font-display text-2xl sm:text-3xl text-[#1f335c]">
              {copy.galleryTitle}
            </h2>
            <a
              href={OPTION2_VERIFIED_LINKS.galleryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00afc0] hover:text-[#1f335c]"
            >
              <span>{copy.galleryOfficialLink}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            aria-label={copy.closeAria}
            onClick={() => {
              setLightboxIdx(null);
              onClose();
            }}
            className="w-10 h-10 bg-slate-100 hover:bg-[#00afc0] hover:text-white text-[#1f335c] flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setLightboxIdx(null);
            }}
            className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
              category === 'All'
                ? 'bg-[#1f335c] text-white'
                : 'bg-[#f7fafb] text-[#475569] hover:text-[#00afc0]'
            }`}
          >
            {copy.galleryAll}
          </button>
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIdx(null);
              }}
              className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#1f335c] text-white'
                  : 'bg-[#f7fafb] text-[#475569] hover:text-[#00afc0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {visibleGallery.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative aspect-[4/3] overflow-hidden bg-slate-100 cursor-pointer text-left"
            >
              <ImageWithFallback
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {currentPhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[60] bg-[#08101e]/95 flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            aria-label={copy.closeAria}
            onClick={() => setLightboxIdx(null)}
            className="absolute top-5 right-5 w-11 h-11 bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          {visibleGallery.length > 1 && (
            <>
              <button
                type="button"
                aria-label={copy.prevAria}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + visibleGallery.length) % visibleGallery.length);
                }}
                className="absolute left-4 sm:left-8 w-11 h-11 bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                aria-label={copy.nextAria}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % visibleGallery.length);
                }}
                className="absolute right-4 sm:right-8 w-11 h-11 bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
          <div className="max-w-5xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={currentPhoto.image}
              alt={currentPhoto.title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto object-contain"
            />
            <p className="mt-4 text-sm text-white">
              <span className="text-[#6ce6f2]">{currentPhoto.category}</span>
              <span className="mx-2 text-white/50">·</span>
              <span>{currentPhoto.title}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
