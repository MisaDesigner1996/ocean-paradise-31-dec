import {
  DINING_VENUES,
  RESORT_CONTACT,
  ROOM_CATEGORIES,
  ROOM_GALLERIES,
  SPECIAL_OFFERS,
  RoomCategory,
  RoomPhotoAsset,
} from '../data/resortData';

export interface Option2RoomItem {
  id: 'standard-garden' | 'deluxe' | 'deluxe-seafront' | 'junior-suite';
  sourceRoomId: string;
  displayName: string;
  displayNameDe: string;
  image: string;
  gallery: RoomPhotoAsset[];
  roomCount: string;
  roomSize: string;
  bedType: string;
  view: string;
  location: string;
  maxOccupancy: string;
  outdoorSpace: string;
  features: string[];
  shortDescription: string;
  shortDescriptionDe: string;
  fullDescription: string;
  fullDescriptionDe: string;
  pricePlaceholder: string;
  pricePlaceholderDe: string;
  officialUrl: string;
}

function findRoom(id: string): RoomCategory {
  return ROOM_CATEGORIES.find((r) => r.id === id) ?? ROOM_CATEGORIES[0];
}

export const OPTION2_ROOMS: Option2RoomItem[] = [
  (() => {
    const src = findRoom('standard-garden');
    return {
      id: 'standard-garden',
      sourceRoomId: src.id,
      displayName: 'Standard Garden',
      displayNameDe: 'Standard Garden',
      image: src.image,
      gallery: ROOM_GALLERIES[src.id] ?? [{ src: src.image, caption: 'Standard Garden' }],
      roomCount: src.roomCount,
      roomSize: src.roomSize,
      bedType: src.bedType,
      view: src.view,
      location: src.location,
      maxOccupancy: src.maxOccupancy,
      outdoorSpace: src.outdoorSpace,
      features: src.features,
      shortDescription: src.shortDescription,
      shortDescriptionDe:
        'Traditionelle afrikanische Rundhauszimmer auf der oberen Terrasse inmitten ruhiger Gärten, nahe der Bahari Bar und der Rezeption.',
      fullDescription: src.fullDescription,
      fullDescriptionDe:
        'Traditionelle afrikanische Rundhauszimmer im Erd- oder Obergeschoss auf der oberen Terrasse, nahe der Bahari Bar, dem Boardroom und der Rezeption. Jedes Zimmer verfügt über einen privaten Balkon mit Sitzgelegenheiten und Blick in den Garten.',
      pricePlaceholder: '[Nightly rate placeholder]',
      pricePlaceholderDe: '[Übernachtungspreis Platzhalter]',
      officialUrl: src.officialUrl,
    };
  })(),
  (() => {
    const src = findRoom('superior-deluxe');
    return {
      id: 'deluxe',
      sourceRoomId: src.id,
      displayName: 'Deluxe',
      displayNameDe: 'Deluxe',
      image: src.image,
      gallery: ROOM_GALLERIES[src.id] ?? [{ src: src.image, caption: 'Deluxe' }],
      roomCount: src.roomCount,
      roomSize: src.roomSize,
      bedType: src.bedType,
      view: src.view,
      location: src.location,
      maxOccupancy: src.maxOccupancy,
      outdoorSpace: src.outdoorSpace,
      features: src.features,
      shortDescription: src.shortDescription,
      shortDescriptionDe:
        'Ebenerdige Chalets auf der unteren Terrasse, nur wenige Schritte vom Lagunenpool, dem Jahazi Restaurant und dem Strand entfernt.',
      fullDescription: src.fullDescription,
      fullDescriptionDe:
        'Ebenerdige traditionelle Rundhaus-Chalets auf der unteren Terrasse in unmittelbarer Nähe zum Strand, dem Lagunenpool, dem Jahazi Restaurant und der Pool Bar. Mit privater Terrasse und Sitzbereich mit Gartenblick.',
      pricePlaceholder: '[Nightly rate placeholder]',
      pricePlaceholderDe: '[Übernachtungspreis Platzhalter]',
      officialUrl: src.officialUrl,
    };
  })(),
  (() => {
    const src = findRoom('superior-deluxe-seafront');
    return {
      id: 'deluxe-seafront',
      sourceRoomId: src.id,
      displayName: 'Deluxe Seafront',
      displayNameDe: 'Deluxe Seafront',
      image: src.image,
      gallery: ROOM_GALLERIES[src.id] ?? [{ src: src.image, caption: 'Deluxe Seafront' }],
      roomCount: src.roomCount,
      roomSize: src.roomSize,
      bedType: src.bedType,
      view: src.view,
      location: src.location,
      maxOccupancy: src.maxOccupancy,
      outdoorSpace: src.outdoorSpace,
      features: src.features,
      shortDescription: src.shortDescription,
      shortDescriptionDe:
        'Rundhaus-Chalets in erster Reihe, nur 5 bis 10 Meter vom privaten weißen Sandstrand und dem Indischen Ozean entfernt.',
      fullDescription: src.fullDescription,
      fullDescriptionDe:
        'Ebenerdige traditionelle Rundhaus-Chalets direkt am privaten Strand auf der unteren Terrasse. Treten Sie von Ihrer privaten Terrasse direkt auf den weißen Sandstrand in nur 5 bis 10 Metern Entfernung.',
      pricePlaceholder: '[Nightly rate placeholder]',
      pricePlaceholderDe: '[Übernachtungspreis Platzhalter]',
      officialUrl: src.officialUrl,
    };
  })(),
  (() => {
    const src = findRoom('junior-suite');
    return {
      id: 'junior-suite',
      sourceRoomId: src.id,
      displayName: 'Junior Suite',
      displayNameDe: 'Junior Suite',
      image: src.image,
      gallery: ROOM_GALLERIES[src.id] ?? [{ src: src.image, caption: 'Junior Suite' }],
      roomCount: src.roomCount,
      roomSize: src.roomSize,
      bedType: src.bedType,
      view: src.view,
      location: src.location,
      maxOccupancy: src.maxOccupancy,
      outdoorSpace: src.outdoorSpace,
      features: src.features,
      shortDescription: src.shortDescription,
      shortDescriptionDe:
        'Großzügige 98 m² Suite aus zwei verbundenen Chalets mit King-Schlafzimmer, separater Lounge, Gästebad und eingeschränktem Meerblick.',
      fullDescription: src.fullDescription,
      fullDescriptionDe:
        'Zwei exklusive 98 m² Suiten aus zwei verbundenen Rundhaus-Chalets auf der unteren Terrasse, etwa 20 bis 40 m vom Strand entfernt. Mit Hauptschlafzimmer (King-Bett), separatem Wohn-Chalet, Gästebad und Terrasse.',
      pricePlaceholder: '[Nightly rate placeholder]',
      pricePlaceholderDe: '[Übernachtungspreis Platzhalter]',
      officialUrl: src.officialUrl,
    };
  })(),
];

export interface Option2OfferItem {
  id: string;
  title: string;
  titleDe: string;
  summary: string;
  summaryDe: string;
  image: string;
  /** ISO date YYYY-MM-DD — offer hides automatically after this date */
  startDate: string;
  /** ISO date YYYY-MM-DD (inclusive) — offer hides automatically once past this date */
  endDate: string;
  displayDates: string;
  displayDatesDe: string;
  priceNote: string;
  priceNoteDe: string;
  highlights: string[];
  highlightsDe: string[];
  terms: string[];
  termsDe: string[];
  officialUrl: string;
  isFeaturedDirectOffer?: boolean;
}

export const OPTION2_OFFERS: Option2OfferItem[] = [
  {
    id: 'direct-booking-discount',
    title: '10% Discount on Direct Website Bookings',
    titleDe: '10 % Rabatt bei direkter Website-Buchung',
    summary: SPECIAL_OFFERS[0].summary,
    summaryDe:
      'Erhalten Sie 10 % Ermäßigung auf den Unterkunftspreis bei direkter Online-Buchung über die offizielle Ocean Paradise Website.',
    image: SPECIAL_OFFERS[0].image,
    startDate: '2026-06-01',
    endDate: '2027-03-31',
    displayDates: '1 Jun 2026 – 15 Jul 2026 · 21 Aug 2026 – 22 Dec 2026 · 10 Jan 2027 – 31 Mar 2027',
    displayDatesDe:
      '1. Juni 2026 – 15. Juli 2026 · 21. Aug. 2026 – 22. Dez. 2026 · 10. Jan. 2027 – 31. März 2027',
    priceNote: '10% off qualifying accommodation rates',
    priceNoteDe: '10 % Rabatt auf qualifizierte Übernachtungsraten',
    highlights: SPECIAL_OFFERS[0].highlights,
    highlightsDe: [
      '10 % Rabatt auf alle verfügbaren Zimmerkategorien',
      'Bestpreisgarantie bei direkter Online-Buchung',
      'Sofortige Bestätigung über das offizielle Buchungsportal',
    ],
    terms: SPECIAL_OFFERS[0].terms,
    termsDe: [
      'Gilt nur für direkte Online-Buchungen über die offizielle Ocean Paradise Website.',
      'Nicht anwendbar auf Verpflegungs-Upgrades oder Feiertagszuschläge.',
      'Vorbehaltlich der Verfügbarkeit zum Buchungszeitpunkt.',
      'Der Rabatt gilt nur für qualifizierte saisonale Aufenthaltsnächte.',
    ],
    officialUrl: SPECIAL_OFFERS[0].officialUrl,
    isFeaturedDirectOffer: true,
  },
  {
    id: 'all-inclusive-offer',
    title: 'All-Inclusive Package Upgrade',
    titleDe: 'All-Inclusive-Upgrade',
    summary: SPECIAL_OFFERS[1].summary,
    summaryDe:
      'Erweitern Sie Ihren Halbpensions-Aufenthalt um das All-Inclusive-Paket mit täglichen Mahlzeiten, ausgewählten Getränken und Nachmittagssnacks.',
    image: SPECIAL_OFFERS[1].image,
    startDate: '2026-01-06',
    endDate: '2028-01-05',
    displayDates: '6 Jan 2026 – 5 Jan 2028',
    displayDatesDe: '6. Jan. 2026 – 5. Jan. 2028',
    priceNote: 'USD 46 adult / night · USD 23 child (3–12) / night',
    priceNoteDe: 'USD 46 Erwachsene / Nacht · USD 23 Kind (3–12) / Nacht',
    highlights: SPECIAL_OFFERS[1].highlights,
    highlightsDe: [
      'Aufpreis Erwachsene: USD 46 pro Person und Nacht',
      'Aufpreis Kinder (3–12 Jahre): USD 23 pro Kind und Nacht',
      'Kleinkinder (0–2 Jahre) übernachten kostenfrei',
    ],
    terms: SPECIAL_OFFERS[1].terms,
    termsDe: [
      'Verfügbar als Aufpreis auf die Halbpensions-Übernachtungsrate.',
      'Gültig für Aufenthalte zwischen 6. Januar 2026 und 5. Januar 2028.',
      'Beinhaltet Frühstück, Mittagessen, Nachmittagstee/-snacks, Abendessen und ausgewählte Getränke.',
    ],
    officialUrl: SPECIAL_OFFERS[1].officialUrl,
  },
  {
    id: 'long-stay-offer',
    title: 'Long Stay Offer — Up to 19% Off',
    titleDe: 'Langzeitangebot — bis zu 19 % Rabatt',
    summary: SPECIAL_OFFERS[2].summary,
    summaryDe:
      'Bleiben Sie 7 Nächte oder länger und sichern Sie sich bis zu 19 % Rabatt bei direkter Online-Buchung in den Aktionszeiträumen.',
    image: SPECIAL_OFFERS[2].image,
    startDate: '2026-06-01',
    endDate: '2027-03-31',
    displayDates: '1 Jun 2026 – 15 Jul 2026 · 21 Aug 2026 – 22 Dec 2026 · 10 Jan 2027 – 31 Mar 2027',
    displayDatesDe:
      '1. Juni 2026 – 15. Juli 2026 · 21. Aug. 2026 – 22. Dez. 2026 · 10. Jan. 2027 – 31. März 2027',
    priceNote: 'Up to 19% off stays of 7+ nights',
    priceNoteDe: 'Bis zu 19 % Rabatt ab 7 Nächten',
    highlights: SPECIAL_OFFERS[2].highlights,
    highlightsDe: [
      'Bis zu 19 % Rabatt bei Buchung ab 7 aufeinanderfolgenden Nächten',
      'Ideal für längere Strandaufenthalte, Tauchurlaub und Flitterwochen',
      'Wird direkt bei der Suche ab 7 Nächten angewendet',
    ],
    terms: SPECIAL_OFFERS[2].terms,
    termsDe: [
      'Gilt nur für direkte Online-Buchungen über unsere offizielle Website.',
      'Mindestaufenthalt 7 Nächte innerhalb der qualifizierten Saisonzeiträume.',
      'Vorbehaltlich der Verfügbarkeit der Zimmerkategorie.',
    ],
    officialUrl: SPECIAL_OFFERS[2].officialUrl,
  },
];

/**
 * Returns only offers that have not yet ended relative to referenceDate (inclusive of endDate).
 * Any offer whose endDate is in the past is hidden automatically.
 */
export function getActiveOffers(
  offers: Option2OfferItem[],
  referenceDate: Date = new Date()
): Option2OfferItem[] {
  const year = referenceDate.getFullYear();
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const day = String(referenceDate.getDate()).padStart(2, '0');
  const todayIso = `${year}-${month}-${day}`;
  return offers.filter((offer) => offer.endDate >= todayIso);
}

export interface Option2MealPlanItem {
  id: 'half-board' | 'full-board' | 'all-inclusive';
  name: string;
  nameDe: string;
  tagline: string;
  taglineDe: string;
  priceNote: string;
  priceNoteDe: string;
  validity: string;
  validityDe: string;
  included: string[];
  includedDe: string[];
  notes: string;
  notesDe: string;
  image: string;
}

export const OPTION2_MEAL_PLANS: Option2MealPlanItem[] = [
  {
    id: 'half-board',
    name: 'Half Board',
    nameDe: 'Halbpension',
    tagline: 'Daily breakfast and evening dinner',
    taglineDe: 'Tägliches Frühstück und Abendessen',
    priceNote: '[Included base rate / supplement placeholder]',
    priceNoteDe: '[Basisrate / Aufpreis Platzhalter]',
    validity: '[Confirm seasonal dates placeholder]',
    validityDe: '[Saisondaten Platzhalter bestätigen]',
    included: [
      'Daily buffet breakfast at Ocean Restaurant (07:00 – 10:00)',
      'Themed dinner buffet at Jahazi Restaurant (19:00 – 22:00)',
      'Afternoon tea, coffee & snacks [confirm inclusion placeholder]',
      'Drinks & lunch charged separately [confirm menu placeholder]',
    ],
    includedDe: [
      'Tägliches Frühstücksbuffet im Ocean Restaurant (07:00 – 10:00)',
      'Themen-Abendbuffet im Jahazi Restaurant (19:00 – 22:00)',
      'Nachmittagstee, Kaffee & Snacks [Inklusivleistung Platzhalter bestätigen]',
      'Getränke & Mittagessen separat [Menüdetails Platzhalter bestätigen]',
    ],
    notes:
      'Mawimbi Restaurant beachfront candlelit dinner is available at a small supplement (advance reservation recommended).',
    notesDe:
      'Romantisches Abendessen im Mawimbi Restaurant am Strand gegen geringen Aufpreis verfügbar (Reservierung empfohlen).',
    image: '/images/opr/dining-ocean.jpg',
  },
  {
    id: 'full-board',
    name: 'Full Board',
    nameDe: 'Vollpension',
    tagline: 'Daily breakfast, lunch, and dinner',
    taglineDe: 'Tägliches Frühstück, Mittag- und Abendessen',
    priceNote: '[Full Board supplement price placeholder]',
    priceNoteDe: '[Vollpension-Aufpreis Platzhalter]',
    validity: '[Confirm seasonal dates placeholder]',
    validityDe: '[Saisondaten Platzhalter bestätigen]',
    included: [
      'Daily buffet breakfast at Ocean Restaurant (07:00 – 10:00)',
      'Poolside lunch at Jahazi Restaurant (12:30 – 15:00)',
      'Themed dinner buffet at Jahazi Restaurant (19:00 – 22:00)',
      'Beverages package details [confirm exclusions placeholder]',
    ],
    includedDe: [
      'Tägliches Frühstücksbuffet im Ocean Restaurant (07:00 – 10:00)',
      'Mittagessen am Pool im Jahazi Restaurant (12:30 – 15:00)',
      'Themen-Abendbuffet im Jahazi Restaurant (19:00 – 22:00)',
      'Getränkeregelung [Ausschlüsse Platzhalter bestätigen]',
    ],
    notes:
      'Direct website discount applies to qualifying accommodation rates only and does not apply to meal plan upgrade supplements.',
    notesDe:
      'Der Direktbucherrabatt gilt nur auf qualifizierte Übernachtungsraten, nicht auf Verpflegungs-Upgrades.',
    image: '/images/opr/dining-jahazi.jpg',
  },
  {
    id: 'all-inclusive',
    name: 'All Inclusive',
    nameDe: 'All Inclusive',
    tagline: 'Meals, afternoon treats, and selected beverages',
    taglineDe: 'Mahlzeiten, Nachmittagssnacks und ausgewählte Getränke',
    priceNote: 'USD 46 adult / night · USD 23 child (3–12) / night · Infants 0–2 complimentary',
    priceNoteDe: 'USD 46 Erwachsene / Nacht · USD 23 Kind (3–12) / Nacht · Kleinkinder 0–2 frei',
    validity: 'Valid 6 Jan 2026 – 5 Jan 2028',
    validityDe: 'Gültig 6. Jan. 2026 – 5. Jan. 2028',
    included: [
      'Daily breakfast at Ocean Restaurant (07:00 – 10:00)',
      'Daily lunch at Jahazi Restaurant (12:30 – 15:00)',
      'Afternoon tea, coffee & snacks',
      'Themed dinner buffet at Jahazi Restaurant (19:00 – 22:00)',
      'Selected beverages [full drink list & cut-off hours placeholder]',
    ],
    includedDe: [
      'Tägliches Frühstück im Ocean Restaurant (07:00 – 10:00)',
      'Tägliches Mittagessen im Jahazi Restaurant (12:30 – 15:00)',
      'Nachmittagstee, Kaffee & Snacks',
      'Themen-Abendbuffet im Jahazi Restaurant (19:00 – 22:00)',
      'Ausgewählte Getränke [Getränkeliste & Ausschankzeiten Platzhalter]',
    ],
    notes:
      'Offered as an additional supplement on top of the Half Board accommodation rate. Final beverage list and premium exclusions to be confirmed prior to launch.',
    notesDe:
      'Verfügbar als Aufpreis auf die Halbpensionsrate. Endgültige Getränkeliste und Ausnahmen vor Launch bestätigen.',
    image: '/images/opr/dining-mawimbi.jpg',
  },
];

export interface Option2ServiceEntry {
  id: string;
  title: string;
  titleDe: string;
  detail: string;
  detailDe: string;
  hours?: string;
}

export const OPTION2_SERVICES_DIRECTORY: Option2ServiceEntry[] = [
  ...DINING_VENUES.map((venue) => ({
    id: venue.id,
    title: venue.name,
    titleDe: venue.name,
    detail: `${venue.tag} · ${venue.location}`,
    detailDe: `${venue.tag} · ${venue.location}`,
    hours: venue.timing,
  })),
  {
    id: 'spa',
    title: 'Spa & Wellness',
    titleDe: 'Spa & Wellness',
    detail: '4 massage rooms, hot & cold plunge Jacuzzis, steam room, sauna & fitness centre.',
    detailDe: '4 Massageräume, Warm- & Kaltwasser-Whirlpools, Dampfbad, Sauna & Fitnessbereich.',
    hours: '[Opening hours placeholder]',
  },
  {
    id: 'diving',
    title: 'Water Sports & PADI Diving',
    titleDe: 'Wassersport & PADI-Tauchen',
    detail: 'One Ocean PADI dive centre, sailing, windsurfing, sea kayaking & beach volleyball.',
    detailDe: 'One Ocean PADI-Tauchbasis, Segeln, Windsurfen, Kajak & Beachvolleyball.',
    hours: '[Opening hours placeholder]',
  },
  {
    id: 'conferences',
    title: 'Conference & Events',
    titleDe: 'Konferenzen & Events',
    detail: '415 m² circular conference hall (up to 145 theatre) & 42 m² executive boardroom (25 seats).',
    detailDe: '415 m² runder Konferenzsaal (bis zu 145 Personen) & 42 m² Boardroom (25 Plätze).',
    hours: 'On request',
  },
];

export const OPTION2_VERIFIED_LINKS = {
  brochureUrl: RESORT_CONTACT.brochureUrl,
  communityUrl: 'https://oceanparadisezanzibar.com/community-project/',
  galleryUrl: 'https://oceanparadisezanzibar.com/photo-gallery/',
  servicesDirectoryPlaceholderNote: '[Dedicated services directory URL placeholder]',
  tripadvisorUrl: RESORT_CONTACT.tripadvisorUrl,
  holidaycheckUrl: RESORT_CONTACT.holidaycheckUrl,
  trustyouUrl:
    'https://api.trustyou.com/hotels/19b88cbb-11cd-4a8f-96ac-286dd2400e26/meta_review.html?key=9bd29c3f-ad50-48d5-8045-bb4224b10ce3&display=full&scale=5',
};
