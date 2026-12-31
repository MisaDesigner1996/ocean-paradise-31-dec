import React, { useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Option4HorizontalScrollTemplate } from './Option4HorizontalScrollTemplate';
import {
  OPT4_OFFERS_SCROLL_BLOCKS,
  OPTION2_OFFERS_SCROLL_BLOCKS,
  OfferScrollBlockItem,
  formatOfferDateRange,
  getLocalTodayIso,
  isOfferActive,
} from './option4OffersScrollData';

interface Option4OffersScrollSectionProps {
  offers?: OfferScrollBlockItem[];
  showDatesAndAutoHide?: boolean;
  onSelectOfferBlock: (offer: OfferScrollBlockItem) => void;
  onExploreAllOffers?: () => void;
}

export const Option4OffersScrollSection: React.FC<Option4OffersScrollSectionProps> = ({
  offers,
  showDatesAndAutoHide = false,
  onSelectOfferBlock,
  onExploreAllOffers,
}) => {
  const { language, t } = useLanguage();
  const viewAllOffersLabel =
    language === 'de'
      ? 'ALLE ANGEBOTE ANSEHEN'
      : language === 'fr'
        ? 'VOIR TOUTES LES OFFRES'
        : 'VIEW ALL OFFERS';
  const sourceOffers =
    offers ?? (showDatesAndAutoHide ? OPTION2_OFFERS_SCROLL_BLOCKS : OPT4_OFFERS_SCROLL_BLOCKS);

  const localizedOffers = useMemo(() => {
    const todayIso = getLocalTodayIso();
    const visibleOffers = showDatesAndAutoHide
      ? sourceOffers.filter((offer) => isOfferActive(offer, todayIso))
      : sourceOffers;

    return visibleOffers.map((offer) => {
      const localized = t.offers[offer.offerId];
      const meta = showDatesAndAutoHide
        ? formatOfferDateRange(offer.startDate, offer.endDate, language)
        : undefined;
      return localized
        ? {
            ...offer,
            title: showDatesAndAutoHide ? localized.title : localized.shortTitle,
            description: localized.scrollDescription,
            meta,
          }
        : {
            ...offer,
            meta,
          };
    });
  }, [sourceOffers, showDatesAndAutoHide, language, t.offers]);

  if (showDatesAndAutoHide && localizedOffers.length === 0) {
    return null;
  }

  return (
    <Option4HorizontalScrollTemplate
      sectionId="opt4-offers-scroll"
      heading={t.offersSection.title}
      paragraphs={[t.offersSection.p1, t.offersSection.p2]}
      items={localizedOffers}
      regionLabel="Special offers horizontal showcase"
      prevAriaLabel="Scroll offers left"
      nextAriaLabel="Scroll offers right"
      cardClassName="w-[74vw] sm:w-[310px] lg:w-[calc(39%-10px)]"
      imageAspectClassName="aspect-[3/4] sm:aspect-[4/4.4]"
      actionLabel={onExploreAllOffers ? viewAllOffersLabel : undefined}
      onActionClick={onExploreAllOffers}
      onSelectItem={onSelectOfferBlock}
    />
  );
};
