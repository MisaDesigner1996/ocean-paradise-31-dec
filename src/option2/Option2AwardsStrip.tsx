import React, { useState } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { OPTION2_VERIFIED_LINKS } from './option2Data';
import { useLanguage } from '../i18n/LanguageContext';
import { OPTION2_DICTIONARIES, resolveOption2Language } from './option2I18n';

const TRIPADVISOR_IMG =
  'https://static.tacdn.com/img2/travelers_choice/widgets/tchotel_2026_L.png';
const HOLIDAYCHECK_IMG =
  'https://media-cdn.holidaycheck.com/awards/2026/standard_embedded_2x.png';
const TRUSTYOU_WIDGET_SRC =
  'https://api.trustyou.com/hotels/19b88cbb-11cd-4a8f-96ac-286dd2400e26/trust_score.html?key=9bd29c3f-ad50-48d5-8045-bb4224b10ce3&size=xl&scale=5';
const TRUSTYOU_SEAL_API =
  'https://api.trustyou.com/hotels/19b88cbb-11cd-4a8f-96ac-286dd2400e26/seal.json?key=9bd29c3f-ad50-48d5-8045-bb4224b10ce3';

interface Option2AwardsStripProps {
  compact?: boolean;
}

export const Option2AwardsStrip: React.FC<Option2AwardsStripProps> = ({ compact = false }) => {
  const { language } = useLanguage();
  const isDe = language === 'de';
  const copy = OPTION2_DICTIONARIES[resolveOption2Language(language)].awards;
  const [taError, setTaError] = useState(false);
  const [hcError, setHcError] = useState(false);
  const [tyStats, setTyStats] = useState({ score: 98, count: 435 });

  React.useEffect(() => {
    const controller = new AbortController();
    fetch(TRUSTYOU_SEAL_API, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const s = Number(json?.response?.score);
        const c = Number(json?.response?.reviews_count);
        if (Number.isFinite(s) && Number.isFinite(c) && c > 0) {
          setTyStats({ score: s, count: c });
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const taRating = isDe ? '4,6 / 5 · 1.812 Bewertungen' : '4.6 / 5 · 1,812 reviews';
  const hcRating = isDe ? '5,7 / 6 · 98 % Empfehlung' : '5.7 / 6 · 98% recommend';
  const tyScore = (tyStats.score / 20).toFixed(1);
  const tyRating = isDe
    ? `${tyScore.replace('.', ',')} / 5 · ${tyStats.count.toLocaleString('de-DE')} Bewertungen`
    : `${tyScore} / 5 · ${tyStats.count.toLocaleString('en-GB')} reviews`;

  const badgeBase =
    'bg-white border border-slate-200 hover:border-[#00afc0] transition-colors flex items-center justify-center gap-3 px-4 py-3 min-h-[76px]';

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          href={OPTION2_VERIFIED_LINKS.tripadvisorUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 bg-white hover:border-[#00afc0] text-xs font-medium text-[#1f335c] transition-colors"
        >
          <Award className="w-3.5 h-3.5 text-[#00AA6C]" aria-hidden="true" />
          <span>TripAdvisor · {isDe ? '4,6/5' : '4.6/5'}</span>
        </a>
        <a
          href={OPTION2_VERIFIED_LINKS.holidaycheckUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 bg-white hover:border-[#00afc0] text-xs font-medium text-[#1f335c] transition-colors"
        >
          <Award className="w-3.5 h-3.5 text-[#003377]" aria-hidden="true" />
          <span>HolidayCheck · {isDe ? '5,7/6' : '5.7/6'}</span>
        </a>
        <a
          href={OPTION2_VERIFIED_LINKS.trustyouUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 border border-slate-200 bg-white hover:border-[#00afc0] text-xs font-medium text-[#1f335c] transition-colors"
        >
          <Award className="w-3.5 h-3.5 text-[#00afc0]" aria-hidden="true" />
          <span>TrustYou · {isDe ? tyScore.replace('.', ',') : tyScore}/5</span>
        </a>
      </div>
    );
  }

  return (
    <section
      aria-label={copy.heading}
      className="bg-[#f7fafb] border-b border-slate-200"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#1f335c] mb-1">
              {copy.heading}
            </p>
            <p className="text-xs text-[#596575] leading-relaxed">
              {copy.subtext}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* TripAdvisor */}
            <a
              href={OPTION2_VERIFIED_LINKS.tripadvisorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={badgeBase}
            >
              {!taError ? (
                <img
                  src={TRIPADVISOR_IMG}
                  alt="TripAdvisor"
                  referrerPolicy="no-referrer"
                  onError={() => setTaError(true)}
                  className="h-11 w-auto max-w-[110px] object-contain"
                />
              ) : (
                <Award className="w-5 h-5 text-[#00AA6C] shrink-0" aria-hidden="true" />
              )}
              <div className="text-left min-w-0">
                <p className="text-xs font-semibold text-[#1f335c] flex items-center gap-1">
                  <span>{copy.tripadvisorFallback}</span>
                  <ExternalLink className="w-3 h-3 text-[#596575]" aria-hidden="true" />
                </p>
                <p className="text-[11px] text-[#596575] tabular-nums truncate">{taRating}</p>
              </div>
            </a>

            {/* HolidayCheck */}
            <a
              href={OPTION2_VERIFIED_LINKS.holidaycheckUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={badgeBase}
            >
              {!hcError ? (
                <img
                  src={HOLIDAYCHECK_IMG}
                  alt="HolidayCheck"
                  referrerPolicy="no-referrer"
                  onError={() => setHcError(true)}
                  className="h-11 w-auto max-w-[110px] object-contain"
                />
              ) : (
                <Award className="w-5 h-5 text-[#003377] shrink-0" aria-hidden="true" />
              )}
              <div className="text-left min-w-0">
                <p className="text-xs font-semibold text-[#1f335c] flex items-center gap-1">
                  <span>{copy.holidaycheckFallback}</span>
                  <ExternalLink className="w-3 h-3 text-[#596575]" aria-hidden="true" />
                </p>
                <p className="text-[11px] text-[#596575] tabular-nums truncate">{hcRating}</p>
              </div>
            </a>

            {/* TrustYou */}
            <a
              href={OPTION2_VERIFIED_LINKS.trustyouUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={badgeBase}
            >
              <div className="w-[74px] h-[52px] overflow-hidden flex items-center justify-center shrink-0">
                <iframe
                  title="TrustYou Verified Guest Review Score"
                  src={TRUSTYOU_WIDGET_SRC}
                  scrolling="no"
                  width={170}
                  height={144}
                  loading="lazy"
                  className="border-0 w-[170px] h-[144px] scale-[0.42] pointer-events-none shrink-0"
                />
              </div>
              <div className="text-left min-w-0">
                <p className="text-xs font-semibold text-[#1f335c] flex items-center gap-1">
                  <span>{copy.trustyouFallback}</span>
                  <ExternalLink className="w-3 h-3 text-[#596575]" aria-hidden="true" />
                </p>
                <p className="text-[11px] text-[#596575] tabular-nums truncate">{tyRating}</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
