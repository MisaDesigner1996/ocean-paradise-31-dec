import React, { useMemo, useState } from 'react';
import { BedDouble, Calendar, ExternalLink, Users } from 'lucide-react';
import { buildOfficialBookingUrl } from '../data/resortData';
import { useLanguage } from '../i18n/LanguageContext';
import { OPTION2_DICTIONARIES, resolveOption2Language } from './option2I18n';

function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d + days);
  return formatIsoDate(dt);
}

interface Option2BookingBarProps {
  id?: string;
}

export const Option2BookingBar: React.FC<Option2BookingBarProps> = ({ id = 'opt2-booking' }) => {
  const { language } = useLanguage();
  const copy = OPTION2_DICTIONARIES[resolveOption2Language(language)].bookingBar;

  const todayIso = useMemo(() => formatIsoDate(new Date()), []);
  const [checkIn, setCheckIn] = useState(() => addDays(todayIso, 14));
  const [checkOut, setCheckOut] = useState(() => addDays(todayIso, 19));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [childAges, setChildAges] = useState<number[]>([6, 8, 10]);
  const [rooms, setRooms] = useState(1);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const nights = useMemo(() => {
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Number.isFinite(diff) && diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const bookingUrl = useMemo(() => {
    if (!checkIn || !checkOut || nights <= 0) return `#${id}`;
    return buildOfficialBookingUrl({
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adults,
      children,
      childAges,
      rooms,
    });
  }, [checkIn, checkOut, nights, adults, children, childAges, rooms, id]);

  const handleCheckInChange = (val: string) => {
    setErrorMessage(null);
    setCheckIn(val);
    if (val && checkOut && val >= checkOut) {
      setCheckOut(addDays(val, 1));
    }
  };

  return (
    <section
      id={id}
      aria-label={copy.title}
      className="bg-white border-b border-slate-200 scroll-mt-20"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="text-xs font-semibold text-[#1f335c] tracking-wide">
            {copy.title}
          </span>
          <span className="text-xs text-[#596575] tabular-nums">
            {nights > 0
              ? `${nights} ${nights === 1 ? copy.nightSingle : copy.nightPlural} · ${copy.bestRateNote}`
              : copy.selectDates}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 border border-slate-200 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <div className="p-3.5">
            <label
              htmlFor={`${id}-checkin`}
              className="flex items-center gap-1.5 text-xs font-medium text-[#596575] mb-1"
            >
              <Calendar className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
              <span>{copy.checkIn}</span>
            </label>
            <input
              id={`${id}-checkin`}
              type="date"
              min={todayIso}
              value={checkIn}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="w-full text-sm font-medium text-[#1f335c] bg-transparent tabular-nums focus:outline-none"
            />
          </div>

          <div className="p-3.5">
            <label
              htmlFor={`${id}-checkout`}
              className="flex items-center gap-1.5 text-xs font-medium text-[#596575] mb-1"
            >
              <Calendar className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
              <span>{copy.checkOut}</span>
            </label>
            <input
              id={`${id}-checkout`}
              type="date"
              min={addDays(checkIn || todayIso, 1)}
              value={checkOut}
              onChange={(e) => {
                setErrorMessage(null);
                setCheckOut(e.target.value);
              }}
              className="w-full text-sm font-medium text-[#1f335c] bg-transparent tabular-nums focus:outline-none"
            />
          </div>

          <div className="p-3.5">
            <label
              htmlFor={`${id}-adults`}
              className="flex items-center gap-1.5 text-xs font-medium text-[#596575] mb-1"
            >
              <Users className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
              <span>{copy.adults}</span>
            </label>
            <select
              id={`${id}-adults`}
              value={adults}
              onChange={(e) => setAdults(Number(e.target.value))}
              className="w-full text-sm font-medium text-[#1f335c] bg-transparent tabular-nums focus:outline-none cursor-pointer"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3.5">
            <label
              htmlFor={`${id}-children`}
              className="flex items-center gap-1.5 text-xs font-medium text-[#596575] mb-1"
            >
              <Users className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
              <span>{copy.children}</span>
            </label>
            <select
              id={`${id}-children`}
              value={children}
              onChange={(e) => setChildren(Number(e.target.value))}
              className="w-full text-sm font-medium text-[#1f335c] bg-transparent tabular-nums focus:outline-none cursor-pointer"
            >
              {[0, 1, 2, 3].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3.5">
            <label
              htmlFor={`${id}-rooms`}
              className="flex items-center gap-1.5 text-xs font-medium text-[#596575] mb-1"
            >
              <BedDouble className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
              <span>{copy.rooms}</span>
            </label>
            <select
              id={`${id}-rooms`}
              value={rooms}
              onChange={(e) => setRooms(Number(e.target.value))}
              className="w-full text-sm font-medium text-[#1f335c] bg-transparent tabular-nums focus:outline-none cursor-pointer"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>

          <div className="flex">
            <a
              href={bookingUrl}
              target={nights > 0 ? '_blank' : undefined}
              rel={nights > 0 ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (!checkIn || !checkOut || nights <= 0) {
                  e.preventDefault();
                  setErrorMessage(copy.dateError);
                }
              }}
              className="w-full h-full min-h-[54px] px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors whitespace-nowrap"
            >
              <span>{copy.checkAvailability}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {children > 0 && (
          <div className="mt-3 pt-3 flex flex-wrap items-center gap-4 text-xs text-[#596575]">
            <span>{copy.childAgesLabel}</span>
            {Array.from({ length: children }, (_, idx) => (
              <label key={idx} className="inline-flex items-center gap-1.5">
                <span className="font-medium text-[#1f335c]">
                  {copy.childLabel} {idx + 1}
                </span>
                <select
                  value={childAges[idx] ?? 5}
                  onChange={(e) => {
                    const updated = [...childAges];
                    updated[idx] = Number(e.target.value);
                    setChildAges(updated);
                  }}
                  className="border border-slate-200 px-2 py-1 text-xs text-[#1f335c] bg-white tabular-nums"
                >
                  {Array.from({ length: 18 }, (_, age) => (
                    <option key={age} value={age}>
                      {age}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        )}

        {errorMessage && (
          <p role="alert" className="mt-2 text-xs text-[#a92c3c] font-medium">
            {errorMessage}
          </p>
        )}
      </div>
    </section>
  );
};
