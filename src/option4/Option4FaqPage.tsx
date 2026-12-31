import React, { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { Option4SubpageHeader } from './Option4SubpageHeader';
import { Option4NavDrawer } from './Option4NavDrawer';
import { Option4Footer } from './Option4Footer';
import { useLanguage } from '../i18n/LanguageContext';

interface Option4FaqPageProps {
  onNavigateHome: (sectionSelector?: string) => void;
  onNavigateAccommodation: (roomId?: string | null) => void;
  onOpenOffers?: () => void;
  onOpenMealPlans: () => void;
  onNavigateContact?: () => void;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const Option4FaqPage: React.FC<Option4FaqPageProps> = ({
  onNavigateHome,
  onNavigateAccommodation,
  onOpenOffers,
  onOpenMealPlans,
  onNavigateContact,
}) => {
  const { language, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDe = language === 'de';
  const isFr = language === 'fr';

  const copy = useMemo(() => {
    if (isDe) {
      return {
        pageTitle: 'Häufige Fragen (FAQ)',
        heroSubtitle: 'Vier-Sterne-Strandresort · Pwani Mchangani, Sansibar',
        breadcrumbHome: 'Startseite',
        breadcrumbCurrent: 'FAQ',
        introTitle: 'Antworten rund um Ihren Aufenthalt',
        introBody:
          'Alle Fragen und Antworten unten sind Platzhalter für die finale Abstimmung vor dem Launch. Es kann jeweils nur eine Frage gleichzeitig geöffnet sein.',
        contactHeading: 'Noch eine Frage?',
        contactBody: 'Unser Team hilft Ihnen bei Buchungen, Zimmern und Verpflegung gerne weiter.',
        contactBtn: 'Kontakt & Anfahrt',
        items: [
          {
            id: 'faq-1',
            question: '[Platzhalter-Frage 1: Wie lauten die Check-in- und Check-out-Zeiten?]',
            answer:
              '[Platzhalter-Antwort 1: Bitte tragen Sie hier die bestätigten Check-in- und Check-out-Zeiten sowie Regelungen für frühe Anreise oder späte Abreise ein.]',
          },
          {
            id: 'faq-2',
            question: '[Platzhalter-Frage 2: Welche Verpflegungsoptionen sind buchbar?]',
            answer:
              '[Platzhalter-Antwort 2: Bitte bestätigen Sie hier die Details zu Halbpension, Vollpension und All Inclusive inklusive eventueller Aufpreise und Gültigkeitsdaten.]',
          },
          {
            id: 'faq-3',
            question: '[Platzhalter-Frage 3: Wird ein Flughafentransfer von Sansibar (ZNZ) angeboten?]',
            answer:
              '[Platzhalter-Antwort 3: Bitte ergänzen Sie hier Informationen zur Verfügbarkeit, Fahrzeit, Buchung und zu den Kosten des Transfers.]',
          },
          {
            id: 'faq-4',
            question: '[Platzhalter-Frage 4: Welche Zimmerkategorien gibt es für Familien oder Paare?]',
            answer:
              '[Platzhalter-Antwort 4: Bitte beschreiben Sie hier Standard Garden, Deluxe, Deluxe Seafront und Junior Suite sowie Optionen für Zustellbetten oder Verbindungstüren.]',
          },
          {
            id: 'faq-5',
            question: '[Platzhalter-Frage 5: Wie funktioniert der 10-%-Direktbuchungsrabatt?]',
            answer:
              '[Platzhalter-Antwort 5: Bitte nennen Sie hier den gültigen Reisezeitraum, qualifizierte Zimmerkategorien und eventuelle Ausschlüsse.]',
          },
          {
            id: 'faq-6',
            question: '[Platzhalter-Frage 6: Wie lauten die Stornierungs- und Zahlungsbedingungen?]',
            answer:
              '[Platzhalter-Antwort 6: Bitte ergänzen Sie hier die offiziellen Anzahlungs-, Zahlungs- und Stornierungsbedingungen für Direktbuchungen.]',
          },
        ] as FaqItem[],
      };
    }

    if (isFr) {
      return {
        pageTitle: 'Questions fréquentes (FAQ)',
        heroSubtitle: 'Resort quatre étoiles en bord de mer · Pwani Mchangani, Zanzibar',
        breadcrumbHome: 'Accueil',
        breadcrumbCurrent: 'FAQ',
        introTitle: 'Informations pratiques pour votre séjour',
        introBody:
          'Toutes les questions et réponses ci-dessous sont des textes de remplacement à confirmer avant la mise en ligne. Une seule question reste ouverte à la fois.',
        contactHeading: 'Une autre question ?',
        contactBody:
          'Notre équipe vous accompagne volontiers pour vos réservations, chambres et formules de restauration.',
        contactBtn: 'Contact & accès',
        items: [
          {
            id: 'faq-1',
            question: '[Question à renseigner 1 : Quels sont les horaires d’arrivée et de départ ?]',
            answer:
              '[Réponse à renseigner 1 : Indiquez ici les horaires confirmés de check-in et de check-out ainsi que les conditions d’arrivée anticipée ou de départ tardif.]',
          },
          {
            id: 'faq-2',
            question: '[Question à renseigner 2 : Quelles formules de restauration proposez-vous ?]',
            answer:
              '[Réponse à renseigner 2 : Confirmez ici les détails de la demi-pension, pension complète et formule All Inclusive ainsi que les tarifs éventuels.]',
          },
          {
            id: 'faq-3',
            question: '[Question à renseigner 3 : Proposez-vous un transfert depuis l’aéroport de Zanzibar (ZNZ) ?]',
            answer:
              '[Réponse à renseigner 3 : Ajoutez ici les informations sur la disponibilité, la durée du trajet, la réservation et les tarifs du transfert.]',
          },
          {
            id: 'faq-4',
            question: '[Question à renseigner 4 : Quelles chambres conviennent aux familles ou aux couples ?]',
            answer:
              '[Réponse à renseigner 4 : Présentez ici Standard Garden, Deluxe, Deluxe Front de Mer et Junior Suite ainsi que les options de lits d’appoint ou chambres communicantes.]',
          },
          {
            id: 'faq-5',
            question: '[Question à renseigner 5 : Comment bénéficier de la remise de 10 % en réservation directe ?]',
            answer:
              '[Réponse à renseigner 5 : Précisez ici les dates de séjour valides, les catégories éligibles et les éventuelles exclusions.]',
          },
          {
            id: 'faq-6',
            question: '[Question à renseigner 6 : Quelles sont les conditions de paiement et d’annulation ?]',
            answer:
              '[Réponse à renseigner 6 : Renseignez ici les modalités officielles d’acompte, de paiement et d’annulation pour les réservations directes.]',
          },
        ] as FaqItem[],
      };
    }

    return {
      pageTitle: 'Frequently Asked Questions',
      heroSubtitle: 'Four-Star Beachfront Resort · Pwani Mchangani, Zanzibar',
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'FAQ',
      introTitle: 'Helpful answers about your stay',
      introBody:
        'All questions and answers below are placeholders to be confirmed before launch. Only one question opens at a time.',
      contactHeading: 'Still have a question?',
      contactBody: 'Our team is happy to help with rooms, offers, meal plans, and arrivals.',
      contactBtn: 'Contact & Location',
      items: [
        {
          id: 'faq-1',
          question: '[Placeholder Question 1: What are the check-in and check-out times?]',
          answer:
            '[Placeholder Answer 1: Add the confirmed check-in and check-out times here, along with early arrival or late departure arrangements.]',
        },
        {
          id: 'faq-2',
          question: '[Placeholder Question 2: Which meal plans are available during my stay?]',
          answer:
            '[Placeholder Answer 2: Confirm the details for Half Board, Full Board, and All Inclusive here, including any supplement rates and validity dates.]',
        },
        {
          id: 'faq-3',
          question: '[Placeholder Question 3: Do you arrange airport transfers from Zanzibar (ZNZ)?]',
          answer:
            '[Placeholder Answer 3: Add confirmed transfer availability, estimated travel time, booking steps, and pricing details here.]',
        },
        {
          id: 'faq-4',
          question: '[Placeholder Question 4: Which room types suit couples or families?]',
          answer:
            '[Placeholder Answer 4: Confirm occupancy, extra bed, and interconnecting options for Standard Garden, Deluxe, Deluxe Seafront, and Junior Suite.]',
        },
        {
          id: 'faq-5',
          question: '[Placeholder Question 5: How does the 10% direct booking offer work?]',
          answer:
            '[Placeholder Answer 5: Add the confirmed eligible stay dates, qualifying room categories, and any exclusions here.]',
        },
        {
          id: 'faq-6',
          question: '[Placeholder Question 6: What are the payment and cancellation terms?]',
          answer:
            '[Placeholder Answer 6: Add the official deposit, payment, and cancellation policy details for direct website bookings here.]',
        },
      ] as FaqItem[],
    };
  }, [isDe, isFr]);

  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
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
      {/* Hero Banner with Option 1 identical header & navigation */}
      <section
        id="faq-hero"
        className="relative w-full min-h-[380px] lg:min-h-[440px] flex flex-col justify-between overflow-hidden bg-[#132645]"
      >
        <ImageWithFallback
          src="/images/opr/resort-1.jpg"
          alt="Makuti arrival gardens at Ocean Paradise Resort & Spa Zanzibar"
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
          onOpenFaq={() => scrollToElement('#faq-hero')}
          onNavigateContact={onNavigateContact}
          onBookingClick={() => onNavigateHome('#opt4-booking')}
        />

        <div className="relative z-10 max-w-[960px] mx-auto px-4 sm:px-8 pt-6 pb-12 sm:pb-14 text-center space-y-3">
          <h1 className="font-sans text-2xl sm:text-4xl lg:text-[42px] font-normal uppercase tracking-[0.14em] sm:tracking-[0.2em] text-white leading-[1.25] text-balance drop-shadow-sm">
            {copy.pageTitle}
          </h1>
          <p className="text-[11px] sm:text-sm font-light tracking-[0.12em] uppercase text-white/90">
            {copy.heroSubtitle}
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

        {/* Single-Open FAQ Accordion */}
        <section id="faq-list" aria-label={copy.pageTitle} className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-[860px] mx-auto px-4 sm:px-8">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {copy.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <div key={item.id}>
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00afc0]"
                      >
                        <span
                          className={`text-sm sm:text-base font-medium leading-snug transition-colors ${
                            isOpen
                              ? 'text-[#00afc0]'
                              : 'text-[#1f335c] group-hover:text-[#00afc0]'
                          }`}
                        >
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 text-[#00afc0] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pr-8 text-[13px] sm:text-sm font-light text-[#475569] leading-[1.75]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Subtle Contact Callout */}
            {onNavigateContact && (
              <div className="mt-12 p-6 sm:p-8 bg-[#f7fafb] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-sans text-base font-normal uppercase tracking-[0.08em] text-[#1f335c]">
                    {copy.contactHeading}
                  </h3>
                  <p className="text-xs sm:text-sm font-light text-[#475569]">
                    {copy.contactBody}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onNavigateContact}
                  className="min-h-[44px] px-6 inline-flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors rounded-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copy.contactBtn}
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Option4Footer
        onSelectRoom={(roomId) => onNavigateAccommodation(roomId)}
        onSelectDining={() => onNavigateHome('#opt4-explore')}
        onNavigateSection={(selector) => onNavigateHome(selector)}
        onOpenAccommodation={() => onNavigateAccommodation(null)}
        onOpenOffers={onOpenOffers}
        onOpenMealPlans={onOpenMealPlans}
        onOpenFaq={() => scrollToElement('#faq-hero')}
        onOpenContact={onNavigateContact}
        onLogoClick={() => onNavigateHome()}
        includeCommunityLink={true}
        showLowerNavStrip={true}
        showResourceLinks={true}
      />

      <Option4NavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        currentPage="faq"
        onNavigateHome={onNavigateHome}
        onOpenAccommodation={() => onNavigateAccommodation(null)}
        onOpenOffers={onOpenOffers}
        onOpenContact={onNavigateContact}
        onScrollTo={scrollToElement}
        primaryCtaLabel={t.common.bookYourStay}
        onPrimaryCta={() => onNavigateHome('#opt4-booking')}
      />
    </div>
  );
};
