import React, { useMemo, useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { OPTION2_MEAL_PLANS } from '../option2/option2Data';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Option4SubpageHeader } from './Option4SubpageHeader';
import { Option4NavDrawer } from './Option4NavDrawer';
import { Option4Footer } from './Option4Footer';
import { useLanguage } from '../i18n/LanguageContext';

interface Option4MealPlansPageProps {
  onNavigateHome: (sectionSelector?: string) => void;
  onNavigateAccommodation: (roomId?: string | null) => void;
  onOpenOffers?: () => void;
  onOpenFaq?: () => void;
  onNavigateContact?: () => void;
  isOption2?: boolean;
}

const FR_MEAL_PLAN_COPY: Record<
  string,
  {
    name: string;
    tagline: string;
    priceNote: string;
    validity: string;
    included: string[];
    notes: string;
  }
> = {
  'half-board': {
    name: 'Demi-pension',
    tagline: 'Petit-déjeuner et dîner quotidiens',
    priceNote: '[Tarif de base inclus / supplément à confirmer]',
    validity: '[Dates saisonnières à confirmer]',
    included: [
      'Petit-déjeuner buffet quotidien à l’Ocean Restaurant (07h00 – 10h00)',
      'Dîner buffet à thème au Jahazi Restaurant (19h00 – 22h00)',
      'Thé, café et collations de l’après-midi [à confirmer]',
      'Boissons et déjeuner facturés séparément [menu à confirmer]',
    ],
    notes:
      'Le dîner en bord de mer au Mawimbi Restaurant est proposé avec un léger supplément (réservation recommandée).',
  },
  'full-board': {
    name: 'Pension complète',
    tagline: 'Petit-déjeuner, déjeuner et dîner quotidiens',
    priceNote: '[Prix du supplément pension complète à confirmer]',
    validity: '[Dates saisonnières à confirmer]',
    included: [
      'Petit-déjeuner buffet quotidien à l’Ocean Restaurant (07h00 – 10h00)',
      'Déjeuner au bord de la piscine au Jahazi Restaurant (12h30 – 15h00)',
      'Dîner buffet à thème au Jahazi Restaurant (19h00 – 22h00)',
      'Conditions relatives aux boissons [exclusions à confirmer]',
    ],
    notes:
      'La remise de réservation directe s’applique uniquement aux tarifs d’hébergement éligibles, hors suppléments de restauration.',
  },
  'all-inclusive': {
    name: 'All Inclusive',
    tagline: 'Repas, collations et boissons sélectionnées',
    priceNote: '46 USD adulte / nuit · 23 USD enfant (3–12 ans) / nuit · Bébés 0–2 ans gratuits',
    validity: 'Valable du 6 janv. 2026 au 5 janv. 2028',
    included: [
      'Petit-déjeuner quotidien à l’Ocean Restaurant (07h00 – 10h00)',
      'Déjeuner quotidien au Jahazi Restaurant (12h30 – 15h00)',
      'Thé, café et collations de l’après-midi',
      'Dîner buffet à thème au Jahazi Restaurant (19h00 – 22h00)',
      'Boissons sélectionnées [liste complète et horaires à confirmer]',
    ],
    notes:
      'Proposé en supplément du tarif en demi-pension. Liste finale des boissons et exclusions à confirmer.',
  },
};

export const Option4MealPlansPage: React.FC<Option4MealPlansPageProps> = ({
  onNavigateHome,
  onNavigateAccommodation,
  onOpenOffers,
  onOpenFaq,
  onNavigateContact,
  isOption2 = false,
}) => {
  const { language, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDe = language === 'de';
  const isFr = language === 'fr';

  const labels = useMemo(() => {
    if (isDe) {
      return {
        pageTitle: 'Verpflegung',
        heroSubtitle: 'Halbpension · Vollpension · All Inclusive',
        breadcrumbHome: 'Startseite',
        introTitle: 'Klare Verpflegungsoptionen für Ihren Aufenthalt',
        introBody:
          'Vergleichen Sie unsere drei Verpflegungsarten auf einen Blick und wählen Sie die Option für Ihren Vier-Sterne-Aufenthalt auf Sansibar.',
        compareTitle: 'Überblick im Vergleich',
        featureCol: 'Leistung',
        rows: [
          { label: 'Frühstücksbuffet (Ocean Restaurant)', values: [true, true, true] },
          { label: 'Mittagessen (Jahazi Restaurant)', values: [false, true, true] },
          { label: 'Nachmittagstee, Kaffee & Snacks', values: [false, false, true] },
          { label: 'Abendbuffet (Jahazi Restaurant)', values: [true, true, true] },
          { label: 'Ausgewählte Getränke', values: [false, false, true] },
        ],
        includedLabel: 'Enthalten',
        bookCta: 'Verfügbarkeit prüfen',
        viewRoomsCta: 'Zimmer ansehen',
        noteLabel: 'Hinweis',
      };
    }
    if (isFr) {
      return {
        pageTitle: 'Formules de restauration',
        heroSubtitle: 'Demi-pension · Pension complète · All Inclusive',
        breadcrumbHome: 'Accueil',
        introTitle: 'Des formules claires pour votre séjour',
        introBody:
          'Comparez nos trois formules de restauration en un coup d’œil pour votre séjour quatre étoiles à Zanzibar.',
        compareTitle: 'Comparatif rapide',
        featureCol: 'Prestation',
        rows: [
          { label: 'Petit-déjeuner buffet (Ocean Restaurant)', values: [true, true, true] },
          { label: 'Déjeuner (Jahazi Restaurant)', values: [false, true, true] },
          { label: 'Thé, café et collations de l’après-midi', values: [false, false, true] },
          { label: 'Dîner buffet (Jahazi Restaurant)', values: [true, true, true] },
          { label: 'Boissons sélectionnées', values: [false, false, true] },
        ],
        includedLabel: 'Inclus',
        bookCta: 'Vérifier les disponibilités',
        viewRoomsCta: 'Voir les chambres',
        noteLabel: 'Remarque',
      };
    }
    return {
      pageTitle: 'Meal Plans',
      heroSubtitle: 'Half Board · Full Board · All Inclusive',
      breadcrumbHome: 'Home',
      introTitle: 'Clear board options for your stay',
      introBody:
        'Compare our three meal plans side by side and choose the option for your four-star stay in Zanzibar.',
      compareTitle: 'At-a-glance comparison',
      featureCol: 'Included',
      rows: [
        { label: 'Buffet breakfast (Ocean Restaurant)', values: [true, true, true] },
        { label: 'Lunch (Jahazi Restaurant)', values: [false, true, true] },
        { label: 'Afternoon tea, coffee & snacks', values: [false, false, true] },
        { label: 'Themed dinner buffet (Jahazi Restaurant)', values: [true, true, true] },
        { label: 'Selected beverages', values: [false, false, true] },
      ],
      includedLabel: 'What’s included',
      bookCta: 'Check Availability',
      viewRoomsCta: 'View Rooms',
      noteLabel: 'Please note',
    };
  }, [isDe, isFr]);

  const plans = useMemo(
    () =>
      OPTION2_MEAL_PLANS.map((plan) => {
        if (isDe) {
          return {
            id: plan.id,
            name: plan.nameDe,
            tagline: plan.taglineDe,
            priceNote: plan.priceNoteDe,
            validity: plan.validityDe,
            included: plan.includedDe,
            notes: plan.notesDe,
            image: plan.image,
          };
        }
        if (isFr) {
          const fr = FR_MEAL_PLAN_COPY[plan.id];
          return {
            id: plan.id,
            name: fr?.name ?? plan.name,
            tagline: fr?.tagline ?? plan.tagline,
            priceNote: fr?.priceNote ?? plan.priceNote,
            validity: fr?.validity ?? plan.validity,
            included: fr?.included ?? plan.included,
            notes: fr?.notes ?? plan.notes,
            image: plan.image,
          };
        }
        return {
          id: plan.id,
          name: plan.name,
          tagline: plan.tagline,
          priceNote: plan.priceNote,
          validity: plan.validity,
          included: plan.included,
          notes: plan.notes,
          image: plan.image,
        };
      }),
    [isDe, isFr]
  );

  const scrollToElement = (selector: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b] font-sans">
      {/* Hero Banner with Option 1 identical header & navigation */}
      <section
        id="meal-plans-hero"
        className="relative w-full min-h-[380px] lg:min-h-[440px] flex flex-col justify-between overflow-hidden bg-[#132645]"
      >
        <ImageWithFallback
          src="/images/opr/dining-jahazi.jpg"
          alt="Poolside dining at Jahazi Restaurant, Ocean Paradise Resort & Spa Zanzibar"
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
          onOpenMealPlans={() => scrollToElement('#meal-plans-hero')}
          onOpenFaq={onOpenFaq}
          onNavigateContact={onNavigateContact}
          onBookingClick={() => onNavigateHome('#opt4-booking')}
          activeNavId="meal-plans"
        />

        <div className="relative z-10 max-w-[960px] mx-auto px-4 sm:px-8 pt-6 pb-12 sm:pb-14 text-center space-y-3">
          <h1 className="font-sans text-2xl sm:text-4xl lg:text-[42px] font-normal uppercase tracking-[0.14em] sm:tracking-[0.22em] text-white leading-[1.25] text-balance drop-shadow-sm">
            {labels.pageTitle}
          </h1>
          <p className="text-[11px] sm:text-sm font-light tracking-[0.12em] uppercase text-white/90">
            {labels.heroSubtitle}
          </p>
        </div>
      </section>

      <main className="flex-1">
        {/* Intro Strip */}
        <section className="py-10 sm:py-14 bg-[#f7fafb] text-center px-4 border-b border-slate-200/70">
          <div className="max-w-3xl mx-auto">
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
                {labels.breadcrumbHome}
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#1f335c] font-medium">{labels.pageTitle}</span>
            </nav>

            <h2 className="font-sans text-xl sm:text-2xl lg:text-[26px] font-normal text-[#1f335c] leading-[1.35] mb-3 text-balance">
              {labels.introTitle}
            </h2>
            <p className="text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75] max-w-2xl mx-auto">
              {labels.introBody}
            </p>
          </div>
        </section>

        {/* Quick Comparison Table */}
        <section
          id="meal-plans-compare"
          className="py-12 sm:py-16 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-[1160px] mx-auto px-4 sm:px-8">
            <h2 className="font-sans text-lg sm:text-2xl font-normal uppercase tracking-[0.1em] text-[#1f335c] mb-6 text-center sm:text-left">
              {labels.compareTitle}
            </h2>

            <div className="overflow-x-auto border border-slate-200">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-[#f7fafb] border-b border-slate-200 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1f335c]">
                    <th className="py-3.5 px-4">{labels.featureCol}</th>
                    {plans.map((plan) => (
                      <th key={plan.id} className="py-3.5 px-4 text-center whitespace-nowrap">
                        <a
                          href={`#plan-${plan.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToElement(`#plan-${plan.id}`);
                          }}
                          className="hover:text-[#00afc0] transition-colors"
                        >
                          {plan.name}
                        </a>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-[13px] text-[#475569]">
                  {labels.rows.map((row) => (
                    <tr key={row.label} className="hover:bg-[#f7fafb]/70 transition-colors">
                      <td className="py-3.5 px-4 text-[#1f335c] font-normal">{row.label}</td>
                      {row.values.map((included, colIdx) => (
                        <td key={colIdx} className="py-3.5 px-4 text-center">
                          {included ? (
                            <span className="inline-flex items-center justify-center text-[#00afc0]">
                              <Check className="w-4 h-4 stroke-[2.2]" aria-label="Included" />
                            </span>
                          ) : (
                            <span className="inline-flex items-center justify-center text-slate-300">
                              <Minus className="w-4 h-4" aria-label="Not included" />
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Detailed Meal Plan Rows */}
        <section aria-label="Detailed meal plans" className="bg-white">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-8 divide-y divide-slate-200/80">
            {plans.map((plan, index) => {
              const isReversed = index % 2 === 1;
              return (
                <article
                  key={plan.id}
                  id={`plan-${plan.id}`}
                  className="scroll-mt-20 py-12 sm:py-16 lg:py-20"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    <div
                      className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                        <ImageWithFallback
                          src={plan.image}
                          alt={`${plan.name} dining experience at Ocean Paradise Resort & Spa Zanzibar`}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 space-y-4 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-medium text-[#00afc0] tabular-nums mb-1.5">
                          {plan.validity}
                        </p>
                        <h2 className="font-sans text-2xl sm:text-[28px] font-normal uppercase tracking-[0.08em] text-[#1f335c] mb-1.5">
                          {plan.name}
                        </h2>
                        <p className="text-sm font-light text-[#475569]">{plan.tagline}</p>
                      </div>

                      <p className="text-xs font-medium text-[#1f335c] tabular-nums py-3 border-y border-slate-200">
                        {plan.priceNote}
                      </p>

                      <div>
                        <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#596575] mb-2.5">
                          {labels.includedLabel}
                        </h3>
                        <ul className="space-y-2 text-[13px] sm:text-sm font-light text-[#394554]">
                          {plan.included.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <Check
                                className="w-4 h-4 text-[#00afc0] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="text-xs font-light text-[#596575] leading-relaxed">
                        <strong className="font-medium text-[#1f335c]">{labels.noteLabel}:</strong>{' '}
                        {plan.notes}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => onNavigateHome('#opt4-booking')}
                          className="min-h-[44px] px-6 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs whitespace-nowrap cursor-pointer"
                        >
                          {labels.bookCta}
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigateAccommodation(null)}
                          className="min-h-[44px] text-[11px] font-medium uppercase tracking-[0.14em] text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                        >
                          {labels.viewRoomsCta}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <Option4Footer
        onSelectRoom={(roomId) => onNavigateAccommodation(roomId)}
        onSelectDining={() => onNavigateHome('#opt4-explore')}
        onNavigateSection={(selector) => onNavigateHome(selector)}
        onOpenAccommodation={() => onNavigateAccommodation(null)}
        onOpenOffers={onOpenOffers}
        onOpenMealPlans={() => scrollToElement('#meal-plans-hero')}
        onOpenFaq={onOpenFaq}
        onOpenContact={onNavigateContact}
        onLogoClick={() => onNavigateHome()}
        includeCommunityLink={true}
        showLowerNavStrip={isOption2}
        showResourceLinks={isOption2}
      />

      <Option4NavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentPage="meal-plans"
        onNavigateHome={onNavigateHome}
        onOpenAccommodation={() => onNavigateAccommodation(null)}
        onOpenOffers={onOpenOffers}
        onOpenMealPlans={() => scrollToElement('#meal-plans-hero')}
        onOpenFaq={onOpenFaq}
        onOpenContact={onNavigateContact}
        onScrollTo={scrollToElement}
        primaryCtaLabel={t.common.bookYourStay}
        onPrimaryCta={() => onNavigateHome('#opt4-booking')}
      />
    </div>
  );
};
