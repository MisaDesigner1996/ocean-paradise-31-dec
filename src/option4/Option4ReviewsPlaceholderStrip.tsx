import React, { useEffect, useState } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { RESORT_CONTACT } from '../data/resortData';
import { useLanguage } from '../i18n/LanguageContext';

const TRUSTYOU_REVIEW_URL =
  'https://api.trustyou.com/hotels/19b88cbb-11cd-4a8f-96ac-286dd2400e26/meta_review.html?key=9bd29c3f-ad50-48d5-8045-bb4224b10ce3&display=full&scale=5';

const TRUSTYOU_SEAL_API =
  'https://api.trustyou.com/hotels/19b88cbb-11cd-4a8f-96ac-286dd2400e26/seal.json?key=9bd29c3f-ad50-48d5-8045-bb4224b10ce3';

const TRIPADVISOR_BADGE_IMG =
  'https://static.tacdn.com/img2/travelers_choice/widgets/tchotel_2026_L.png';

const HOLIDAYCHECK_BADGE_IMG =
  'https://media-cdn.holidaycheck.com/awards/2026/standard_embedded_2x.png';

const TRUSTYOU_WIDGET_SRC =
  'https://api.trustyou.com/hotels/19b88cbb-11cd-4a8f-96ac-286dd2400e26/trust_score.html?key=9bd29c3f-ad50-48d5-8045-bb4224b10ce3&size=xl&scale=5';

interface TrustYouSealData {
  score: number;
  reviewsCount: number;
  sourcesCount: number;
  scoreDescription: string;
}

const INITIAL_TRUSTYOU_DATA: TrustYouSealData = {
  score: 98,
  reviewsCount: 435,
  sourcesCount: 9,
  scoreDescription: 'Excellent',
};

function formatDecimal(value: number, language: string): string {
  const fixed = value.toFixed(1);
  return language === 'de' || language === 'fr' ? fixed.replace('.', ',') : fixed;
}

function formatInteger(value: number, language: string): string {
  const locale = language === 'de' ? 'de-DE' : language === 'fr' ? 'fr-FR' : 'en-GB';
  return value.toLocaleString(locale);
}

export const Option4ReviewsPlaceholderStrip: React.FC = () => {
  const { language } = useLanguage();
  const [trustYou, setTrustYou] = useState<TrustYouSealData>(INITIAL_TRUSTYOU_DATA);
  const [taImgFailed, setTaImgFailed] = useState(false);
  const [hcImgFailed, setHcImgFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(TRUSTYOU_SEAL_API, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        const resp = json?.response;
        if (!resp) return;
        const parsedScore = Number(resp.score);
        const parsedCount = Number(resp.reviews_count);
        const parsedSources = Number(resp.sources_count);
        if (Number.isFinite(parsedScore) && Number.isFinite(parsedCount) && parsedCount > 0) {
          setTrustYou({
            score: parsedScore,
            reviewsCount: parsedCount,
            sourcesCount: Number.isFinite(parsedSources) && parsedSources > 0 ? parsedSources : 9,
            scoreDescription:
              typeof resp.score_description === 'string' && resp.score_description.trim()
                ? resp.score_description.trim()
                : 'Excellent',
          });
        }
      })
      .catch(() => {
        // Keep verified TrustYou snapshot if network request is aborted or unavailable
      });
    return () => controller.abort();
  }, []);

  const trustYouScale5 = formatDecimal(trustYou.score / 20, language);
  const trustYouCount = formatInteger(trustYou.reviewsCount, language);
  const tripadvisorCount = formatInteger(1812, language);

  const copy =
    language === 'de'
      ? {
          heading: 'Auszeichnungen & Bewertungen',
          linkLabel: 'Bewertungen ansehen',
          tripadvisorAward: "Travellers' Choice 2026",
          tripadvisorRating: `4,6 / 5 · ${tripadvisorCount} Bewertungen`,
          holidaycheckAward: 'HolidayCheck Award 2026',
          holidaycheckRating: '5,7 / 6 · 98 % Weiterempfehlung',
          trustyouAward: `Ausgezeichnet · Top 1 % Wellnesshotel`,
          trustyouRating: `${trustYouScale5} / 5 · ${trustYouCount} Bewertungen`,
          trustyouMeta: `Verifiziert aus ${trustYou.sourcesCount} Quellen`,
        }
      : language === 'fr'
        ? {
            heading: 'Distinctions & avis',
            linkLabel: 'Voir les avis',
            tripadvisorAward: "Travellers' Choice 2026",
            tripadvisorRating: `4,6 / 5 · ${tripadvisorCount} avis`,
            holidaycheckAward: 'HolidayCheck Award 2026',
            holidaycheckRating: '5,7 / 6 · 98 % recommandent',
            trustyouAward: 'Excellent · Top 1 % bien-être',
            trustyouRating: `${trustYouScale5} / 5 · ${trustYouCount} avis`,
            trustyouMeta: `Vérifié sur ${trustYou.sourcesCount} sources`,
          }
        : {
            heading: 'Awards & Reviews',
            linkLabel: 'View reviews',
            tripadvisorAward: "Travellers' Choice 2026",
            tripadvisorRating: `4.6 / 5 · ${tripadvisorCount} reviews`,
            holidaycheckAward: 'HolidayCheck Award 2026',
            holidaycheckRating: '5.7 / 6 · 98% recommend',
            trustyouAward: `${trustYou.scoreDescription} · Top 1% Wellness Hotel`,
            trustyouRating: `${trustYouScale5} / 5 · ${trustYouCount} reviews`,
            trustyouMeta: `Verified across ${trustYou.sourcesCount} sources`,
          };

  const platforms = [
    {
      id: 'tripadvisor',
      name: 'TripAdvisor',
      award: copy.tripadvisorAward,
      rating: copy.tripadvisorRating,
      href: RESORT_CONTACT.tripadvisorUrl,
      badge: !taImgFailed ? (
        <img
          src={TRIPADVISOR_BADGE_IMG}
          alt="TripAdvisor Travellers' Choice 2026"
          referrerPolicy="no-referrer"
          onError={() => setTaImgFailed(true)}
          className="h-[74px] md:h-[108px] w-auto max-w-full object-contain"
        />
      ) : (
        <span className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#34E0A1]/20 text-[#00AA6C] flex items-center justify-center">
          <Award className="w-8 h-8 md:w-9 md:h-9 stroke-[1.75]" aria-hidden="true" />
        </span>
      ),
    },
    {
      id: 'holidaycheck',
      name: 'HolidayCheck',
      award: copy.holidaycheckAward,
      rating: copy.holidaycheckRating,
      href: RESORT_CONTACT.holidaycheckUrl,
      badge: !hcImgFailed ? (
        <img
          src={HOLIDAYCHECK_BADGE_IMG}
          alt="HolidayCheck Award 2026"
          referrerPolicy="no-referrer"
          onError={() => setHcImgFailed(true)}
          className="h-[74px] md:h-[108px] w-auto max-w-full object-contain"
        />
      ) : (
        <span className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#003377] text-[#FFCC00] flex items-center justify-center">
          <Award className="w-8 h-8 md:w-9 md:h-9 stroke-[1.75]" aria-hidden="true" />
        </span>
      ),
    },
    {
      id: 'trustyou',
      name: 'TrustYou',
      award: copy.trustyouAward,
      rating: copy.trustyouRating,
      meta: copy.trustyouMeta,
      href: TRUSTYOU_REVIEW_URL,
      badge: (
        <div className="w-[92px] h-[78px] md:w-[132px] md:h-[112px] overflow-hidden flex items-center justify-center rounded-xs bg-white border border-slate-200/80 shadow-2xs shrink-0">
          <iframe
            title="TrustYou Verified Guest Review Score — Ocean Paradise Resort & Spa Zanzibar"
            src={TRUSTYOU_WIDGET_SRC}
            scrolling="no"
            width={170}
            height={144}
            loading="lazy"
            className="border-0 block w-[170px] h-[144px] shrink-0 scale-[0.53] md:scale-[0.76] pointer-events-none"
          />
        </div>
      ),
    },
  ];

  return (
    <section
      id="opt2-reviews"
      aria-label={copy.heading}
      className="hidden md:block bg-[#f7fafb] border-y border-slate-200/80"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-5 sm:py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/90">
          {platforms.map((platform) => (
            <div
              key={platform.id}
              className="py-4 md:py-2 md:px-6 first:pt-0 last:pb-0 flex flex-row md:flex-col items-center text-left md:text-center gap-4 md:gap-2 h-full"
            >
              <a
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${platform.name} — ${platform.award}`}
                className="w-[92px] h-[78px] md:w-auto md:h-[112px] flex items-center justify-center shrink-0 md:mb-1.5 transition-opacity hover:opacity-90"
              >
                {platform.badge}
              </a>
              <div className="flex flex-col items-start md:items-center min-w-0 flex-1 gap-0.5 md:gap-2 md:h-full">
                <p className="text-[13px] sm:text-sm font-medium text-[#1e293b] leading-snug">
                  {platform.award}
                </p>
                <p className="text-xs sm:text-[13px] md:text-sm font-light text-[#596575] tabular-nums leading-snug">
                  {platform.rating}
                </p>
                {platform.meta ? (
                  <p className="text-[11px] font-light text-[#596575]/90 tabular-nums md:-mt-1">
                    {platform.meta}
                  </p>
                ) : null}
                <a
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-1 md:pt-1.5 md:mt-auto inline-flex items-center justify-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#1f335c] hover:text-[#00afc0] underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>{copy.linkLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
