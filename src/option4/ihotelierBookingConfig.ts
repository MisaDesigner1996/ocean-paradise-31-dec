/**
 * Configurable booking URL adapter for Amadeus iHotelier (Option 2 only).
 *
 * Replace `baseUrl` (or set `VITE_IHOTELIER_BOOKING_URL` in `.env`) with your
 * confirmed Amadeus iHotelier booking engine URL, and update `paramKeys` to
 * match the exact query parameter names provided by Amadeus iHotelier.
 *
 * No vendor-specific iHotelier parameters are assumed or invented here.
 */
export const IHOTELIER_BOOKING_CONFIG = {
  baseUrl:
    (import.meta.env.VITE_IHOTELIER_BOOKING_URL as string | undefined)?.trim() ||
    'https://placeholder.example.com/ihotelier-booking',
  // Generic placeholder keys — map these to the confirmed Amadeus iHotelier parameter names.
  paramKeys: {
    checkIn: 'checkIn',
    checkOut: 'checkOut',
    adults: 'adults',
    children: 'children',
  },
} as const;

export interface Option2BookingRequest {
  checkInDate: string;
  checkOutDate: string;
  adults: number;
  children: number;
}

export function buildOption2BookingUrl(
  params: Option2BookingRequest,
  config: {
    baseUrl: string;
    paramKeys: {
      checkIn: string;
      checkOut: string;
      adults: string;
      children: string;
    };
  } = IHOTELIER_BOOKING_CONFIG
): string {
  const { checkInDate, checkOutDate, adults, children } = params;
  const query = new URLSearchParams();
  query.set(config.paramKeys.checkIn, checkInDate);
  query.set(config.paramKeys.checkOut, checkOutDate);
  query.set(config.paramKeys.adults, String(adults));
  query.set(config.paramKeys.children, String(children));

  try {
    const url = new URL(config.baseUrl);
    query.forEach((value, key) => url.searchParams.set(key, value));
    return url.toString();
  } catch {
    const separator = config.baseUrl.includes('?') ? '&' : '?';
    return `${config.baseUrl}${separator}${query.toString()}`;
  }
}
