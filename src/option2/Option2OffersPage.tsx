import React, { useMemo } from 'react';
import { ArrowRight, Calendar, Check, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { OPTION2_OFFERS, getActiveOffers } from './option2Data';
import { Option2BookingBar } from './Option2BookingBar';
import { useLanguage } from '../i18n/LanguageContext';
import { OPTION2_DICTIONARIES, resolveOption2Language } from './option2I18n';

export const Option2OffersPage: React.FC = () => {
  const { language } = useLanguage();
  const langKey = resolveOption2Language(language);
  const copy = OPTION2_DICTIONARIES[langKey].offersPage;

  const activeOffers = useMemo(() => getActiveOffers(OPTION2_OFFERS), []);

  const scrollToBooking = () => {
    const el = document.getElementById('opt2-booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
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

      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-6 mb-10 border-b border-slate-200 text-xs text-[#596575]">
            <span>{copy.autoHideNote}</span>
            <span>{copy.futureOffersPlaceholder}</span>
          </div>

          {activeOffers.length === 0 ? (
            <div className="py-16 text-center border border-slate-200 bg-[#f7fafb] px-6">
              <h2 className="font-display text-2xl text-[#1f335c] mb-2">{copy.emptyTitle}</h2>
              <p className="text-sm text-[#596575] max-w-md mx-auto">{copy.emptyBody}</p>
            </div>
          ) : (
            <div className="space-y-10">
              {activeOffers.map((offer) => {
                const title = langKey === 'de' ? offer.titleDe : offer.title;
                const summary = langKey === 'de' ? offer.summaryDe : offer.summary;
                const dates = langKey === 'de' ? offer.displayDatesDe : offer.displayDates;
                const priceNote = langKey === 'de' ? offer.priceNoteDe : offer.priceNote;
                const highlights = langKey === 'de' ? offer.highlightsDe : offer.highlights;
                const terms = langKey === 'de' ? offer.termsDe : offer.terms;

                return (
                  <article
                    key={offer.id}
                    className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 bg-white items-stretch"
                  >
                    <div className="lg:col-span-5">
                      <div className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[320px] overflow-hidden bg-slate-100">
                        <ImageWithFallback
                          src={offer.image}
                          alt={title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#596575] mb-3 tabular-nums">
                          {offer.isFeaturedDirectOffer && (
                            <>
                              <span className="font-semibold text-[#00afc0]">
                                {copy.featuredLabel}
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span className="inline-flex items-center gap-1.5 text-[#1f335c] font-medium">
                            <Calendar className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
                            {copy.validityLabel}: {dates}
                          </span>
                        </div>

                        <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#1f335c] mb-3">
                          {title}
                        </h2>
                        <p className="text-sm font-medium text-[#00afc0] mb-3 tabular-nums">
                          {priceNote}
                        </p>
                        <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed mb-6">
                          {summary}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7">
                          <div>
                            <h3 className="text-xs font-semibold text-[#1f335c] mb-2.5">
                              {copy.includesLabel}
                            </h3>
                            <ul className="space-y-2">
                              {highlights.map((item) => (
                                <li key={item} className="flex items-start gap-2 text-xs text-[#394554]">
                                  <Check className="w-3.5 h-3.5 text-[#17a84b] shrink-0 mt-0.5" aria-hidden="true" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h3 className="text-xs font-semibold text-[#1f335c] mb-2.5">
                              {copy.termsLabel}
                            </h3>
                            <ul className="space-y-1.5 text-xs text-[#596575]">
                              {terms.map((term) => (
                                <li key={term}>• {term}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200">
                        <button
                          type="button"
                          onClick={scrollToBooking}
                          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors cursor-pointer"
                        >
                          <span>{copy.bookBtn}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <a
                          href={offer.officialUrl}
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
          )}
        </div>
      </section>
    </div>
  );
};
