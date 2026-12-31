import { SiteLanguage } from '../i18n/types';

export type Option2Language = 'en-GB' | 'de';

export interface Option2LanguageMeta {
  code: Option2Language;
  shortCode: string;
  nativeName: string;
}

/**
 * Scalable Option 2 language registry.
 * English and German are active at launch. To add another language later
 * (e.g. 'fr', 'it', 'es'), extend Option2Language, append its metadata here,
 * and add its dictionary entry to OPTION2_DICTIONARIES below.
 */
export const OPTION2_LANGUAGES: Option2LanguageMeta[] = [
  { code: 'en-GB', shortCode: 'EN', nativeName: 'English' },
  { code: 'de', shortCode: 'DE', nativeName: 'Deutsch' },
];

export function resolveOption2Language(siteLang: SiteLanguage): Option2Language {
  return siteLang === 'de' ? 'de' : 'en-GB';
}

export interface Option2Dictionary {
  nav: {
    home: string;
    rooms: string;
    offers: string;
    mealPlans: string;
    contact: string;
    bookNow: string;
    languageLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    pauseVideoAria: string;
    playVideoAria: string;
  };
  bookingBar: {
    title: string;
    bestRateNote: string;
    nightSingle: string;
    nightPlural: string;
    selectDates: string;
    checkIn: string;
    checkOut: string;
    adults: string;
    children: string;
    rooms: string;
    childAgesLabel: string;
    childLabel: string;
    checkAvailability: string;
    dateError: string;
  };
  awards: {
    heading: string;
    subtext: string;
    tripadvisorFallback: string;
    holidaycheckFallback: string;
    trustyouFallback: string;
    ratingPlaceholder: string;
  };
  homeSections: {
    roomsKicker: string;
    roomsTitle: string;
    roomsViewAll: string;
    offersKicker: string;
    offersTitle: string;
    offersViewAll: string;
    noActiveOffers: string;
    offerValidPrefix: string;
    offerEndsPrefix: string;
    scrollPrevAria: string;
    scrollNextAria: string;
    featuredDirectBadge: string;
  };
  roomsPage: {
    kicker: string;
    title: string;
    subtitle: string;
    sizeLabel: string;
    viewLabel: string;
    locationLabel: string;
    occupancyLabel: string;
    bedLabel: string;
    outdoorLabel: string;
    rateLabel: string;
    amenitiesHeading: string;
    bookBtn: string;
    galleryBtn: string;
    officialLink: string;
    closeBtn: string;
  };
  offersPage: {
    kicker: string;
    title: string;
    subtitle: string;
    validityLabel: string;
    autoHideNote: string;
    featuredLabel: string;
    includesLabel: string;
    termsLabel: string;
    bookBtn: string;
    officialLink: string;
    emptyTitle: string;
    emptyBody: string;
    futureOffersPlaceholder: string;
  };
  mealPlansPage: {
    kicker: string;
    title: string;
    subtitle: string;
    rateLabel: string;
    validityLabel: string;
    inclusionsHeading: string;
    compareHeading: string;
    comparePlanCol: string;
    compareBreakfast: string;
    compareLunch: string;
    compareDinner: string;
    compareAfternoonTea: string;
    compareBeverages: string;
    included: string;
    notIncludedPlaceholder: string;
    selectedBeveragesPlaceholder: string;
    bookWithPlanCta: string;
  };
  contactPage: {
    kicker: string;
    title: string;
    subtitle: string;
    detailsHeading: string;
    addressLabel: string;
    gpsLabel: string;
    copyGps: string;
    gpsCopied: string;
    receptionLabel: string;
    reservationsLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    getDirections: string;
    mapHeading: string;
    mapNote: string;
    formHeading: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    validationError: string;
    successTitle: string;
    successBody: string;
    openEmailLink: string;
    resetBtn: string;
  };
  footer: {
    tagline: string;
    exploreHeading: string;
    linksHeading: string;
    socialHeading: string;
    servicesDirectory: string;
    brochure: string;
    communityProject: string;
    gallery: string;
    region: string;
    rights: string;
    backToTopAria: string;
  };
  modals: {
    servicesTitle: string;
    servicesIntro: string;
    communityTitle: string;
    communityBody: string;
    communityOfficialLink: string;
    galleryTitle: string;
    galleryAll: string;
    galleryOfficialLink: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
  };
}

export const OPTION2_DICTIONARIES: Record<Option2Language, Option2Dictionary> = {
  'en-GB': {
    nav: {
      home: 'Home',
      rooms: 'Rooms',
      offers: 'Offers',
      mealPlans: 'Meal Plans',
      contact: 'Contact',
      bookNow: 'Book Now',
      languageLabel: 'Language',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Four-Star Beachfront Resort · Pwani Mchangani, Zanzibar',
      headline: 'A tranquil four-star retreat beside the Indian Ocean.',
      subline:
        'Traditional makuti roundhouse chalets across 6.5 hectares of palm-shaded gardens on Zanzibar’s North East coast.',
      primaryCta: 'Book Your Stay',
      secondaryCta: 'Explore Rooms',
      pauseVideoAria: 'Pause background video',
      playVideoAria: 'Play background video',
    },
    bookingBar: {
      title: 'Direct Resort Reservations',
      bestRateNote: '10% direct booking offer on qualifying stays',
      nightSingle: 'Night',
      nightPlural: 'Nights',
      selectDates: 'Select stay dates',
      checkIn: 'Check-in',
      checkOut: 'Check-out',
      adults: 'Adults',
      children: 'Children',
      rooms: 'Rooms',
      childAgesLabel: 'Child ages at check-in:',
      childLabel: 'Child',
      checkAvailability: 'Check Availability',
      dateError: 'Please choose a check-out date after check-in.',
    },
    awards: {
      heading: 'Awards & Guest Reviews',
      subtext: 'Independent recognition from TripAdvisor, HolidayCheck and TrustYou.',
      tripadvisorFallback: 'TripAdvisor',
      holidaycheckFallback: 'HolidayCheck',
      trustyouFallback: 'TrustYou',
      ratingPlaceholder: '[Rating placeholder]',
    },
    homeSections: {
      roomsKicker: 'Accommodation',
      roomsTitle: 'Four-star roundhouse rooms & suites',
      roomsViewAll: 'View All Rooms',
      offersKicker: 'Special Offers',
      offersTitle: 'Current direct booking offers',
      offersViewAll: 'View All Offers',
      noActiveOffers: 'No seasonal offers are currently active. Please check back soon or contact reservations.',
      offerValidPrefix: 'Dates:',
      offerEndsPrefix: 'Ends',
      scrollPrevAria: 'Scroll left',
      scrollNextAria: 'Scroll right',
      featuredDirectBadge: 'Direct Offer',
    },
    roomsPage: {
      kicker: 'Accommodation',
      title: 'Rooms & Suites',
      subtitle:
        'Four distinct four-star accommodation categories set across our landscaped coastal gardens and white sandy beachfront.',
      sizeLabel: 'Size',
      viewLabel: 'View',
      locationLabel: 'Location',
      occupancyLabel: 'Occupancy',
      bedLabel: 'Beds',
      outdoorLabel: 'Outdoor Space',
      rateLabel: 'Indicative Rate',
      amenitiesHeading: 'Included in every room',
      bookBtn: 'Book Now',
      galleryBtn: 'View Photos',
      officialLink: 'Official Room Details',
      closeBtn: 'Close',
    },
    offersPage: {
      kicker: 'Special Offers',
      title: 'Current Offers',
      subtitle:
        'Featured four-star direct booking savings and seasonal packages. Every offer displays its valid dates and hides automatically when it ends.',
      validityLabel: 'Valid Dates',
      autoHideNote: 'Offers expire and hide automatically after their end date.',
      featuredLabel: 'Featured Direct Offer',
      includesLabel: 'Highlights',
      termsLabel: 'Terms & Conditions',
      bookBtn: 'Check Availability',
      officialLink: 'Official Offer Page',
      emptyTitle: 'No active offers right now',
      emptyBody: 'All listed seasonal offers have concluded. Contact reservations directly for current availability.',
      futureOffersPlaceholder: '[Additional seasonal offers & rates placeholder]',
    },
    mealPlansPage: {
      kicker: 'Dining & Board Options',
      title: 'Meal Plans',
      subtitle:
        'Clear board options for your four-star stay in Zanzibar: Half Board, Full Board, and All Inclusive.',
      rateLabel: 'Supplement / Rate',
      validityLabel: 'Validity',
      inclusionsHeading: 'Plan Overview',
      compareHeading: 'Side-by-side comparison',
      comparePlanCol: 'Meal Plan',
      compareBreakfast: 'Breakfast',
      compareLunch: 'Lunch',
      compareDinner: 'Dinner',
      compareAfternoonTea: 'Afternoon Tea & Snacks',
      compareBeverages: 'Selected Beverages',
      included: 'Included',
      notIncludedPlaceholder: '[Confirm placeholder]',
      selectedBeveragesPlaceholder: '[Full drink list placeholder]',
      bookWithPlanCta: 'Check Availability & Rates',
    },
    contactPage: {
      kicker: 'Contact & Location',
      title: 'Find Ocean Paradise',
      subtitle:
        'Reach our four-star resort team in Pwani Mchangani on Zanzibar’s North East coast or plan your arrival with Google Maps.',
      detailsHeading: 'Direct Contact',
      addressLabel: 'Address',
      gpsLabel: 'GPS Coordinates',
      copyGps: 'Copy GPS',
      gpsCopied: 'Copied',
      receptionLabel: 'Reception',
      reservationsLabel: 'Reservations',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      getDirections: 'Open in Google Maps',
      mapHeading: 'Resort Location Map',
      mapNote: 'Kiwengwa Road, Pwani Mchangani, North East Coast, Zanzibar.',
      formHeading: 'Send an Enquiry',
      formSubtitle: 'Questions about rooms, meal plans, offers, or transfers? Prepare your message below.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      emailFieldLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'Topic',
      topics: ['Room Reservation', 'Special Offers', 'Meal Plans', 'Airport Transfer', 'General Enquiry'],
      messageLabel: 'Message',
      messagePlaceholder: 'Preferred dates, number of guests, or questions...',
      submitBtn: 'Prepare Email Enquiry',
      validationError: 'Please enter your name and a valid email address.',
      successTitle: 'Enquiry ready to send',
      successBody: 'Your message is prepared below. Click to open it in your email app.',
      openEmailLink: 'Send via Email App',
      resetBtn: 'Write Another Message',
    },
    footer: {
      tagline: 'Authentic four-star beachfront hospitality in Pwani Mchangani, Zanzibar.',
      exploreHeading: 'Explore',
      linksHeading: 'Resort Links',
      socialHeading: 'Social Media',
      servicesDirectory: 'Services Directory',
      brochure: 'Online Brochure',
      communityProject: 'Community Project',
      gallery: 'Photo Gallery',
      region: 'Four-Star Beachfront Resort · North East Coast, Zanzibar',
      rights: '© 2026 Ocean Paradise Resort & Spa Zanzibar. All rights reserved.',
      backToTopAria: 'Back to top',
    },
    modals: {
      servicesTitle: 'Services Directory',
      servicesIntro: 'Overview of dining, bars, wellness, recreation, and event spaces across the resort.',
      communityTitle: 'Pwani Mchangani Community Project',
      communityBody:
        'Since 2004, Ocean Paradise has partnered with the local village elder (Sheha) to support the Pwani Mchangani mosque, school, and community dispensary serving nearly 6,000 residents across Pwani Mchangani and Khandvi.',
      communityOfficialLink: 'Official Community Project Page',
      galleryTitle: 'Photo Gallery',
      galleryAll: 'All',
      galleryOfficialLink: 'Official Photo Gallery',
      closeAria: 'Close dialog',
      prevAria: 'Previous photo',
      nextAria: 'Next photo',
    },
  },
  de: {
    nav: {
      home: 'Startseite',
      rooms: 'Zimmer',
      offers: 'Angebote',
      mealPlans: 'Verpflegung',
      contact: 'Kontakt',
      bookNow: 'Jetzt buchen',
      languageLabel: 'Sprache',
      openMenuAria: 'Navigationsmenü öffnen',
      closeMenuAria: 'Navigationsmenü schließen',
    },
    hero: {
      eyebrow: 'Vier-Sterne-Strandresort · Pwani Mchangani, Sansibar',
      headline: 'Ein ruhiger Vier-Sterne-Rückzugsort am Indischen Ozean.',
      subline:
        'Traditionelle Makuti-Rundhaus-Chalets inmitten von 6,5 Hektar tropischer Gärten an der Nordostküste Sansibars.',
      primaryCta: 'Aufenthalt buchen',
      secondaryCta: 'Zimmer entdecken',
      pauseVideoAria: 'Hintergrundvideo pausieren',
      playVideoAria: 'Hintergrundvideo abspielen',
    },
    bookingBar: {
      title: 'Direktbuchung im Resort',
      bestRateNote: '10 % Direktbucher-Angebot für qualifizierte Aufenthalte',
      nightSingle: 'Nacht',
      nightPlural: 'Nächte',
      selectDates: 'Reisedaten wählen',
      checkIn: 'Anreise',
      checkOut: 'Abreise',
      adults: 'Erwachsene',
      children: 'Kinder',
      rooms: 'Zimmer',
      childAgesLabel: 'Alter der Kinder bei Anreise:',
      childLabel: 'Kind',
      checkAvailability: 'Verfügbarkeit prüfen',
      dateError: 'Bitte wählen Sie ein Abreisedatum nach dem Anreisedatum.',
    },
    awards: {
      heading: 'Auszeichnungen & Bewertungen',
      subtext: 'Unabhängige Bewertungen von TripAdvisor, HolidayCheck und TrustYou.',
      tripadvisorFallback: 'TripAdvisor',
      holidaycheckFallback: 'HolidayCheck',
      trustyouFallback: 'TrustYou',
      ratingPlaceholder: '[Bewertung Platzhalter]',
    },
    homeSections: {
      roomsKicker: 'Unterkunft',
      roomsTitle: 'Vier-Sterne-Rundhauszimmer & Suiten',
      roomsViewAll: 'Alle Zimmer ansehen',
      offersKicker: 'Angebote',
      offersTitle: 'Aktuelle Direktbucher-Angebote',
      offersViewAll: 'Alle Angebote ansehen',
      noActiveOffers:
        'Derzeit sind keine saisonalen Angebote aktiv. Bitte schauen Sie später vorbei oder kontaktieren Sie die Reservierung.',
      offerValidPrefix: 'Zeitraum:',
      offerEndsPrefix: 'Endet am',
      scrollPrevAria: 'Nach links scrollen',
      scrollNextAria: 'Nach rechts scrollen',
      featuredDirectBadge: 'Direktangebot',
    },
    roomsPage: {
      kicker: 'Unterkunft',
      title: 'Zimmer & Suiten',
      subtitle:
        'Vier Vier-Sterne-Zimmerkategorien inmitten unserer gepflegten Küstengärten und direkt am weißen Sandstrand.',
      sizeLabel: 'Größe',
      viewLabel: 'Ausblick',
      locationLabel: 'Lage',
      occupancyLabel: 'Belegung',
      bedLabel: 'Betten',
      outdoorLabel: 'Außenbereich',
      rateLabel: 'Richtpreis',
      amenitiesHeading: 'In jedem Zimmer enthalten',
      bookBtn: 'Jetzt buchen',
      galleryBtn: 'Fotos ansehen',
      officialLink: 'Offizielle Zimmerseite',
      closeBtn: 'Schließen',
    },
    offersPage: {
      kicker: 'Angebote',
      title: 'Aktuelle Angebote',
      subtitle:
        'Direktbuchervorteile und saisonale Pakete für Ihren Vier-Sterne-Aufenthalt. Jedes Angebot zeigt seinen Zeitraum und blendet sich nach Ablauf automatisch aus.',
      validityLabel: 'Gültigkeitszeitraum',
      autoHideNote: 'Angebote werden nach dem Enddatum automatisch ausgeblendet.',
      featuredLabel: 'Empfohlenes Direktangebot',
      includesLabel: 'Highlights',
      termsLabel: 'Bedingungen',
      bookBtn: 'Verfügbarkeit prüfen',
      officialLink: 'Offizielle Angebotsseite',
      emptyTitle: 'Aktuell keine Angebote verfügbar',
      emptyBody: 'Alle aufgeführten Saisonangebote sind abgelaufen. Kontaktieren Sie die Reservierung für aktuelle Raten.',
      futureOffersPlaceholder: '[Weitere Saisonangebote & Preise Platzhalter]',
    },
    mealPlansPage: {
      kicker: 'Kulinarik & Verpflegung',
      title: 'Verpflegungsarten',
      subtitle:
        'Klare Verpflegungsoptionen für Ihren Vier-Sterne-Aufenthalt auf Sansibar: Halbpension, Vollpension und All Inclusive.',
      rateLabel: 'Aufpreis / Preis',
      validityLabel: 'Gültigkeit',
      inclusionsHeading: 'Leistungsübersicht',
      compareHeading: 'Vergleich auf einen Blick',
      comparePlanCol: 'Verpflegungsart',
      compareBreakfast: 'Frühstück',
      compareLunch: 'Mittagessen',
      compareDinner: 'Abendessen',
      compareAfternoonTea: 'Nachmittagstee & Snacks',
      compareBeverages: 'Ausgewählte Getränke',
      included: 'Inklusive',
      notIncludedPlaceholder: '[Platzhalter bestätigen]',
      selectedBeveragesPlaceholder: '[Getränkeliste Platzhalter]',
      bookWithPlanCta: 'Verfügbarkeit & Preise prüfen',
    },
    contactPage: {
      kicker: 'Kontakt & Lage',
      title: 'So finden Sie Ocean Paradise',
      subtitle:
        'Kontaktieren Sie unser Vier-Sterne-Resortteam in Pwani Mchangani an der Nordostküste Sansibars oder planen Sie Ihre Anfahrt über Google Maps.',
      detailsHeading: 'Direkter Kontakt',
      addressLabel: 'Adresse',
      gpsLabel: 'GPS-Koordinaten',
      copyGps: 'GPS kopieren',
      gpsCopied: 'Kopiert',
      receptionLabel: 'Rezeption',
      reservationsLabel: 'Reservierung',
      emailLabel: 'E-Mail',
      whatsappLabel: 'WhatsApp',
      getDirections: 'In Google Maps öffnen',
      mapHeading: 'Standortkarte',
      mapNote: 'Kiwengwa Road, Pwani Mchangani, Nordostküste, Sansibar.',
      formHeading: 'Anfrage senden',
      formSubtitle: 'Fragen zu Zimmern, Verpflegung, Angeboten oder Transfers? Bereiten Sie hier Ihre Nachricht vor.',
      nameLabel: 'Vollständiger Name',
      namePlaceholder: 'Ihr Name',
      emailFieldLabel: 'E-Mail-Adresse',
      emailPlaceholder: 'name@beispiel.de',
      topicLabel: 'Thema',
      topics: ['Zimmerreservierung', 'Angebote', 'Verpflegung', 'Flughafentransfer', 'Allgemeine Anfrage'],
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Gewünschte Daten, Gästeanzahl oder Fragen...',
      submitBtn: 'E-Mail-Anfrage vorbereiten',
      validationError: 'Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse ein.',
      successTitle: 'Anfrage bereit zum Versand',
      successBody: 'Ihre Nachricht ist vorbereitet. Klicken Sie unten, um sie in Ihrem E-Mail-Programm zu öffnen.',
      openEmailLink: 'Im E-Mail-Programm senden',
      resetBtn: 'Weitere Nachricht schreiben',
    },
    footer: {
      tagline: 'Authentische Vier-Sterne-Gastfreundschaft direkt am Strand von Pwani Mchangani, Sansibar.',
      exploreHeading: 'Entdecken',
      linksHeading: 'Resort-Links',
      socialHeading: 'Social Media',
      servicesDirectory: 'Service-Verzeichnis',
      brochure: 'Online-Broschüre',
      communityProject: 'Gemeinschaftsprojekt',
      gallery: 'Fotogalerie',
      region: 'Vier-Sterne-Strandresort · Nordostküste, Sansibar',
      rights: '© 2026 Ocean Paradise Resort & Spa Zanzibar. Alle Rechte vorbehalten.',
      backToTopAria: 'Nach oben',
    },
    modals: {
      servicesTitle: 'Service-Verzeichnis',
      servicesIntro: 'Übersicht über Restaurants, Bars, Wellness, Sport und Tagungsräume im Resort.',
      communityTitle: 'Pwani Mchangani Gemeinschaftsprojekt',
      communityBody:
        'Seit 2004 arbeitet Ocean Paradise mit dem Dorfältesten (Sheha) zusammen und unterstützt die Moschee, Schule und Krankenstation in Pwani Mchangani für fast 6.000 Einwohner.',
      communityOfficialLink: 'Offizielle Projektseite',
      galleryTitle: 'Fotogalerie',
      galleryAll: 'Alle',
      galleryOfficialLink: 'Offizielle Fotogalerie',
      closeAria: 'Dialog schließen',
      prevAria: 'Vorheriges Foto',
      nextAria: 'Nächstes Foto',
    },
  },
};
