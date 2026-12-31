import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, ExternalLink, Images, X } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { OPTION2_ROOMS, Option2RoomItem } from './option2Data';
import { Option2BookingBar } from './Option2BookingBar';
import { useLanguage } from '../i18n/LanguageContext';
import { OPTION2_DICTIONARIES, resolveOption2Language } from './option2I18n';

interface Option2RoomsPageProps {
  initialRoomId?: string | null;
}

export const Option2RoomsPage: React.FC<Option2RoomsPageProps> = ({ initialRoomId }) => {
  const { language } = useLanguage();
  const langKey = resolveOption2Language(language);
  const copy = OPTION2_DICTIONARIES[langKey].roomsPage;

  const [galleryRoom, setGalleryRoom] = useState<Option2RoomItem | null>(null);
  const [photoIdx, setPhotoIdx] = useState(0);

  useEffect(() => {
    if (initialRoomId) {
      const target = document.getElementById(`opt2-room-${initialRoomId}`);
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
    }
  }, [initialRoomId]);

  useEffect(() => {
    if (!galleryRoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setGalleryRoom(null);
      } else if (e.key === 'ArrowRight' && galleryRoom.gallery.length > 1) {
        setPhotoIdx((prev) => (prev + 1) % galleryRoom.gallery.length);
      } else if (e.key === 'ArrowLeft' && galleryRoom.gallery.length > 1) {
        setPhotoIdx((prev) => (prev - 1 + galleryRoom.gallery.length) % galleryRoom.gallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [galleryRoom]);

  const scrollToBooking = () => {
    const el = document.getElementById('opt2-booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* Header band */}
      <section className="bg-[#0b1b3a] text-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium tracking-[0.14em] text-[#6ce6f2] mb-3">
            {copy.kicker}
          </p>
          <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.1] text-balance mb-4">
            {copy.title}
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            {copy.subtitle}
          </p>
        </div>
      </section>

      <Option2BookingBar />

      {/* Four simple rooms */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 divide-y divide-slate-200 border-t border-b border-slate-200">
          {OPTION2_ROOMS.map((room, index) => {
            const name = langKey === 'de' ? room.displayNameDe : room.displayName;
            const desc = langKey === 'de' ? room.fullDescriptionDe : room.fullDescription;
            const priceNote = langKey === 'de' ? room.pricePlaceholderDe : room.pricePlaceholder;

            return (
              <article
                key={room.id}
                id={`opt2-room-${room.id}`}
                className="py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch scroll-mt-24"
              >
                <div className="lg:col-span-6 flex flex-col">
                  <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px] overflow-hidden bg-slate-100">
                    <ImageWithFallback
                      src={room.image}
                      alt={`${name} at Ocean Paradise Resort & Spa Zanzibar`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setGalleryRoom(room);
                        setPhotoIdx(0);
                      }}
                      className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-white/95 text-[#1f335c] hover:bg-[#00afc0] hover:text-white transition-colors cursor-pointer"
                    >
                      <Images className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.galleryBtn}</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#596575] mb-3 tabular-nums">
                      <span className="font-semibold text-[#00afc0]">0{index + 1}</span>
                      <span>
                        {room.roomSize} · {room.roomCount}
                      </span>
                    </div>

                    <h2 className="font-display text-3xl sm:text-[34px] font-normal text-[#1f335c] leading-tight mb-4">
                      {name}
                    </h2>

                    <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed mb-6">
                      {desc}
                    </p>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 py-4 border-y border-slate-200 text-xs sm:text-sm mb-6">
                      <div>
                        <dt className="text-[#596575]">{copy.sizeLabel}</dt>
                        <dd className="font-medium text-[#1f335c] tabular-nums">{room.roomSize}</dd>
                      </div>
                      <div>
                        <dt className="text-[#596575]">{copy.viewLabel}</dt>
                        <dd className="font-medium text-[#1f335c]">{room.view}</dd>
                      </div>
                      <div>
                        <dt className="text-[#596575]">{copy.locationLabel}</dt>
                        <dd className="font-medium text-[#1f335c]">{room.location}</dd>
                      </div>
                      <div>
                        <dt className="text-[#596575]">{copy.occupancyLabel}</dt>
                        <dd className="font-medium text-[#1f335c]">{room.maxOccupancy}</dd>
                      </div>
                      <div>
                        <dt className="text-[#596575]">{copy.bedLabel}</dt>
                        <dd className="font-medium text-[#1f335c]">{room.bedType}</dd>
                      </div>
                      <div>
                        <dt className="text-[#596575]">{copy.rateLabel}</dt>
                        <dd className="font-medium text-[#596575]">{priceNote}</dd>
                      </div>
                    </dl>

                    <p className="text-xs font-semibold text-[#1f335c] mb-2.5">
                      {copy.amenitiesHeading}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-7">
                      {room.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-[#475569]">
                          <Check className="w-3.5 h-3.5 text-[#17a84b] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={scrollToBooking}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors cursor-pointer"
                    >
                      <span>{copy.bookBtn}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <a
                      href={room.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-medium text-[#1f335c] border border-slate-200 hover:border-[#00afc0] transition-colors"
                    >
                      <span>{copy.officialLink}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Room gallery lightbox */}
      {galleryRoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={langKey === 'de' ? galleryRoom.displayNameDe : galleryRoom.displayName}
          className="fixed inset-0 z-50 bg-[#08101e]/92 flex items-center justify-center p-4"
          onClick={() => setGalleryRoom(null)}
        >
          <button
            type="button"
            aria-label={copy.closeBtn}
            onClick={() => setGalleryRoom(null)}
            className="absolute top-5 right-5 w-11 h-11 bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {galleryRoom.gallery.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setPhotoIdx((prev) => (prev - 1 + galleryRoom.gallery.length) % galleryRoom.gallery.length);
                }}
                className="absolute left-4 sm:left-8 w-11 h-11 bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setPhotoIdx((prev) => (prev + 1) % galleryRoom.gallery.length);
                }}
                className="absolute right-4 sm:right-8 w-11 h-11 bg-white/10 hover:bg-[#00afc0] text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="max-w-5xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryRoom.gallery[photoIdx].src}
              alt={galleryRoom.gallery[photoIdx].caption}
              referrerPolicy="no-referrer"
              className="max-h-[74vh] w-auto object-contain"
            />
            <p className="mt-4 text-sm text-white text-center">
              <span className="text-[#6ce6f2]">
                {langKey === 'de' ? galleryRoom.displayNameDe : galleryRoom.displayName}
              </span>
              <span className="mx-2 text-white/50">·</span>
              <span>{galleryRoom.gallery[photoIdx].caption}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
