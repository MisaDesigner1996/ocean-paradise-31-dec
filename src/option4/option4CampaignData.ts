export interface LocalizedCampaignContent {
  badge: string;
  headline: string;
  subtitle: string;
  dateRange: string;
  introHeading: string;
  introBody: string;
  highlightsHeading: string;
  highlights: Array<{
    title: string;
    detail: string;
  }>;
  termsHeading: string;
  terms: string[];
  ctaLabel: string;
  secondaryCtaLabel: string;
}

export interface CampaignPageConfig {
  slug: string;
  heroImage: string;
  heroAlt: string;
  promoCodePlaceholder: string;
  locales: {
    'en-GB': LocalizedCampaignContent;
    de: LocalizedCampaignContent;
    fr: LocalizedCampaignContent;
  };
}

export const DEFAULT_CAMPAIGN_SLUG = 'sample-campaign';

/**
 * Direct-link campaign pages for Option 2.
 * Add new campaigns here to publish them at /option-2/campaign/<slug>.
 * Campaigns are intentionally NOT linked from the menu, footer, search bar, or other pages.
 */
export const CAMPAIGN_PAGES: Record<string, CampaignPageConfig> = {
  'sample-campaign': {
    slug: 'sample-campaign',
    heroImage: '/images/opr/hero-2.jpg',
    heroAlt: 'White sandy beach and palm trees at Ocean Paradise Resort & Spa Zanzibar',
    promoCodePlaceholder: '[CAMPAIGN-CODE]',
    locales: {
      'en-GB': {
        badge: 'Direct-Link Campaign Template',
        headline: '[Placeholder Campaign Headline]',
        subtitle:
          'Four-Star Beachfront Resort · Pwani Mchangani, Zanzibar',
        dateRange: '[Valid: Start Date – End Date placeholder]',
        introHeading: '[Placeholder Campaign Introduction]',
        introBody:
          'This unlisted landing page template is reached only by its own direct link and does not appear in the menu, footer, or other pages. Replace these placeholders with approved campaign copy, dates, and booking conditions before sharing.',
        highlightsHeading: '[Placeholder Campaign Highlights]',
        highlights: [
          {
            title: '[Highlight 1 — Room / Board]',
            detail:
              '[Placeholder description of eligible room categories such as Standard Garden, Deluxe, Deluxe Seafront, or Junior Suite, plus meal plan details.]',
          },
          {
            title: '[Highlight 2 — Offer Detail]',
            detail:
              '[Placeholder summary of the confirmed campaign benefit, stay length, or seasonal inclusion. Do not publish until approved.]',
          },
          {
            title: '[Highlight 3 — Booking Window]',
            detail:
              '[Placeholder booking dates, travel period, and any blackout dates confirmed by the reservations team.]',
          },
          {
            title: '[Highlight 4 — Direct Booking Note]',
            detail:
              '[Placeholder note explaining how the campaign code or direct booking link applies to this four-star beachfront stay.]',
          },
        ],
        termsHeading: '[Placeholder Terms & Conditions]',
        terms: [
          '[Term 1: Confirm eligible travel dates and booking deadline before publishing.]',
          '[Term 2: Confirm applicable room categories and board basis (Half Board, Full Board, or All Inclusive).]',
          '[Term 3: Confirm deposit, cancellation, and amendment policy.]',
          '[Term 4: Confirm whether this campaign can be combined with other direct booking offers.]',
        ],
        ctaLabel: 'Check Availability',
        secondaryCtaLabel: 'Contact Reservations',
      },
      de: {
        badge: 'Direktlink-Kampagnenvorlage',
        headline: '[Platzhalter-Kampagnenüberschrift]',
        subtitle:
          'Vier-Sterne-Strandresort · Pwani Mchangani, Sansibar',
        dateRange: '[Gültig: Platzhalter Startdatum – Enddatum]',
        introHeading: '[Platzhalter-Kampagneneinführung]',
        introBody:
          'Diese nicht gelistete Landingpage-Vorlage ist nur über ihren eigenen Direktlink erreichbar und erscheint weder im Menü noch im Footer oder auf anderen Seiten. Ersetzen Sie diese Platzhalter vor dem Teilen durch freigegebene Kampagnentexte, Daten und Buchungsbedingungen.',
        highlightsHeading: '[Platzhalter-Kampagnen-Highlights]',
        highlights: [
          {
            title: '[Highlight 1 — Zimmer / Verpflegung]',
            detail:
              '[Platzhalter-Beschreibung der teilnehmenden Zimmerkategorien wie Standard Garden, Deluxe, Deluxe Seafront oder Junior Suite sowie der Verpflegung.]',
          },
          {
            title: '[Highlight 2 — Angebotsdetail]',
            detail:
              '[Platzhalter-Zusammenfassung des bestätigten Kampagnenvorteils, der Aufenthaltsdauer oder saisonaler Inklusivleistungen.]',
          },
          {
            title: '[Highlight 3 — Buchungszeitraum]',
            detail:
              '[Platzhalter für Buchungsdaten, Reisezeitraum und eventuelle Sperrdaten gemäß Reservierungsteam.]',
          },
          {
            title: '[Highlight 4 — Direktbuchungshinweis]',
            detail:
              '[Platzhalter-Hinweis dazu, wie der Kampagnencode oder Direktbuchungslink für diesen Vier-Sterne-Strandaufenthalt gilt.]',
          },
        ],
        termsHeading: '[Platzhalter-Geschäftsbedingungen]',
        terms: [
          '[Bedingung 1: Reisezeitraum und Buchungsfrist vor Veröffentlichung bestätigen.]',
          '[Bedingung 2: Gültige Zimmerkategorien und Verpflegung (Halbpension, Vollpension oder All Inclusive) bestätigen.]',
          '[Bedingung 3: Anzahlungs-, Stornierungs- und Umbuchungsbedingungen bestätigen.]',
          '[Bedingung 4: Kombinierbarkeit mit anderen Direktbuchungsangeboten bestätigen.]',
        ],
        ctaLabel: 'Verfügbarkeit prüfen',
        secondaryCtaLabel: 'Reservierung kontaktieren',
      },
      fr: {
        badge: 'Modèle de campagne à lien direct',
        headline: '[Titre de campagne provisoire]',
        subtitle:
          'Resort quatre étoiles en bord de mer · Pwani Mchangani, Zanzibar',
        dateRange: '[Valable : date de début – date de fin provisoires]',
        introHeading: '[Introduction de campagne provisoire]',
        introBody:
          'Ce modèle de page de campagne non répertorié est accessible uniquement via son propre lien direct et n’apparaît ni dans le menu, ni dans le pied de page, ni sur les autres pages. Remplacez ces textes provisoires par les informations, dates et conditions validées avant diffusion.',
        highlightsHeading: '[Points forts de la campagne provisoires]',
        highlights: [
          {
            title: '[Point fort 1 — Chambre / Formule]',
            detail:
              '[Description provisoire des catégories éligibles telles que Standard Garden, Deluxe, Deluxe Seafront ou Junior Suite, ainsi que la formule de restauration.]',
          },
          {
            title: '[Point fort 2 — Détail de l’offre]',
            detail:
              '[Résumé provisoire de l’avantage confirmé, de la durée de séjour ou des prestations saisonnières incluses.]',
          },
          {
            title: '[Point fort 3 — Période de réservation]',
            detail:
              '[Dates provisoires de réservation, période de séjour et éventuelles dates d’exclusion confirmées par l’équipe de réservation.]',
          },
          {
            title: '[Point fort 4 — Réservation directe]',
            detail:
              '[Note provisoire précisant comment le code de campagne ou le lien de réservation directe s’applique à ce séjour quatre étoiles.]',
          },
        ],
        termsHeading: '[Conditions générales provisoires]',
        terms: [
          '[Condition 1 : confirmer les dates de séjour éligibles et la date limite de réservation avant publication.]',
          '[Condition 2 : confirmer les catégories de chambres et la formule (Demi-pension, Pension complète ou All Inclusive).]',
          '[Condition 3 : confirmer la politique d’acompte, d’annulation et de modification.]',
          '[Condition 4 : confirmer le cumul éventuel avec d’autres offres de réservation directe.]',
        ],
        ctaLabel: 'Vérifier les disponibilités',
        secondaryCtaLabel: 'Contacter la réservation',
      },
    },
  },
};

export function resolveCampaignSlug(rawSlug: string | null | undefined): string {
  const cleaned = (rawSlug ?? '').trim().toLowerCase();
  if (!cleaned) return DEFAULT_CAMPAIGN_SLUG;
  return cleaned;
}

export function getCampaignBySlug(slug: string): CampaignPageConfig | null {
  return CAMPAIGN_PAGES[slug] ?? null;
}
