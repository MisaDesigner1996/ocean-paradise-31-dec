import { HorizontalScrollBlockItem } from './Option4HorizontalScrollTemplate';

export interface OfferScrollBlockItem extends HorizontalScrollBlockItem {
  offerId: string;
  startDate?: string; // ISO YYYY-MM-DD
  endDate?: string; // ISO YYYY-MM-DD
}

/**
 * Dynamic Special Offers mini-blocks list.
 * Add, edit, remove, or reorder items here to update the Offers horizontal scroll row.
 */
export const OPT4_OFFERS_SCROLL_BLOCKS: OfferScrollBlockItem[] = [
  {
    id: 'direct-booking-discount',
    offerId: 'direct-booking-discount',
    title: 'Discount on Direct Bookings',
    description:
      'Receive an exclusive 10% reduction on seasonal accommodation rates when booking directly through our official website.',
    image: '/images/opr/resort-7.jpg',
    href: 'https://oceanparadisezanzibar.com/specials/10-discount-on-direct-website-bookings/',
  },
  {
    id: 'all-inclusive-offer',
    offerId: 'all-inclusive-offer',
    title: 'All Inclusive Add-On',
    description:
      'Upgrade your Half Board stay from USD 46 per adult per night for unlimited meals, afternoon snacks, and selected beverages.',
    image: '/images/opr/beach-5.jpg',
    href: 'https://oceanparadisezanzibar.com/specials/all-inclusive-offer/',
  },
  {
    id: 'long-stay-offer',
    offerId: 'long-stay-offer',
    title: 'Long Stays',
    description:
      'Stay 7 nights or longer in Zanzibar and unlock up to 19% savings on direct online seasonal reservations.',
    image: '/images/opr/hero-2.jpg',
    href: 'https://oceanparadisezanzibar.com/specials/longstay_offer/',
  },
];

/**
 * Option 2 offers list with placeholder ISO start/end dates.
 * Offers with an endDate strictly before today are hidden automatically.
 */
export const OPTION2_OFFERS_SCROLL_BLOCKS: OfferScrollBlockItem[] = [
  {
    id: 'direct-booking-discount',
    offerId: 'direct-booking-discount',
    title: '10% Discount on Direct Website Bookings',
    description:
      'Receive an exclusive 10% reduction on seasonal accommodation rates when booking directly through our official website.',
    image: '/images/opr/resort-7.jpg',
    href: 'https://oceanparadisezanzibar.com/specials/10-discount-on-direct-website-bookings/',
    startDate: '2026-01-01',
    endDate: '2027-12-31',
  },
  {
    id: 'all-inclusive-offer',
    offerId: 'all-inclusive-offer',
    title: 'All-Inclusive Package Upgrade',
    description:
      'Upgrade your Half Board stay for unlimited meals, afternoon snacks, and selected beverages.',
    image: '/images/opr/beach-5.jpg',
    href: 'https://oceanparadisezanzibar.com/specials/all-inclusive-offer/',
    startDate: '2026-01-06',
    endDate: '2028-01-05',
  },
  {
    id: 'long-stay-offer',
    offerId: 'long-stay-offer',
    title: 'Long Stay Offer — Up to 19% Off',
    description:
      'Stay 7 nights or longer in Zanzibar and unlock up to 19% savings on direct online seasonal reservations.',
    image: '/images/opr/hero-2.jpg',
    href: 'https://oceanparadisezanzibar.com/specials/longstay_offer/',
    startDate: '2026-06-01',
    endDate: '2027-03-31',
  },
  {
    // Expired placeholder offer to confirm automatic hiding once endDate passes
    id: 'expired-seasonal-offer',
    offerId: 'direct-booking-discount',
    title: 'Early Bird Seasonal Offer',
    description: 'Expired placeholder offer — hidden automatically after its end date.',
    image: '/images/opr/hero-3.jpg',
    href: 'https://oceanparadisezanzibar.com/specials/10-discount-on-direct-website-bookings/',
    startDate: '2025-01-01',
    endDate: '2026-10-31',
  },
];

export function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isOfferActive(offer: OfferScrollBlockItem, todayIso = getLocalTodayIso()): boolean {
  if (!offer.endDate) return true;
  return offer.endDate >= todayIso;
}

export function formatOfferDateRange(
  startDate?: string,
  endDate?: string,
  locale = 'en-GB'
): string | undefined {
  if (!startDate && !endDate) return undefined;
  const fmt = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(y, m - 1, d));
  };
  if (startDate && endDate) return `${fmt(startDate)} – ${fmt(endDate)}`;
  if (endDate) return `Until ${fmt(endDate)}`;
  return `From ${fmt(startDate!)}`;
}
