import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { OPTION2_MEAL_PLANS } from './option2Data';
import { Option2BookingBar } from './Option2BookingBar';
import { useLanguage } from '../i18n/LanguageContext';
import { OPTION2_DICTIONARIES, resolveOption2Language } from './option2I18n';

export const Option2MealPlansPage: React.FC = () => {
  const { language } = useLanguage();
  const langKey = resolveOption2Language(language);
  const copy = OPTION2_DICTIONARIES[langKey].mealPlansPage;

  const scrollToBooking = () => {
    const el = document.getElementById('opt2-booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      <section className="bg-[#0b1b3a] text-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium tracking-[0.14em] text-[#6ce6f2] mb-3">
            {copy.kicker}
          </p>
          <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.1] text-balance mb-4">
            {copy.title}
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            {copy.subtitle}
          </p>
        </div>
      </section>

      <Option2BookingBar />

      {/* Three Meal Plan cards */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 border border-slate-200 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 mb-16">
            {OPTION2_MEAL_PLANS.map((plan, index) => {
              const name = langKey === 'de' ? plan.nameDe : plan.name;
              const tagline = langKey === 'de' ? plan.taglineDe : plan.tagline;
              const priceNote = langKey === 'de' ? plan.priceNoteDe : plan.priceNote;
              const validity = langKey === 'de' ? plan.validityDe : plan.validity;
              const included = langKey === 'de' ? plan.includedDe : plan.included;
              const notes = langKey === 'de' ? plan.notesDe : plan.notes;

              return (
                <article key={plan.id} className="p-6 sm:p-8 flex flex-col justify-between bg-white">
                  <div>
                    <p className="text-xs font-semibold text-[#00afc0] mb-3 tabular-nums">
                      0{index + 1}
                    </p>
                    <div className="aspect-[16/10] overflow-hidden bg-slate-100 mb-6">
                      <ImageWithFallback
                        src={plan.image}
                        alt={name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#1f335c] mb-1.5">
                      {name}
                    </h2>
                    <p className="text-sm text-[#596575] mb-5">{tagline}</p>

                    <dl className="space-y-2 py-4 border-y border-slate-200 text-xs mb-6">
                      <div>
                        <dt className="text-[#596575]">{copy.rateLabel}</dt>
                        <dd className="font-medium text-[#1f335c] tabular-nums mt-0.5">{priceNote}</dd>
                      </div>
                      <div>
                        <dt className="text-[#596575]">{copy.validityLabel}</dt>
                        <dd className="font-medium text-[#1f335c] tabular-nums mt-0.5">{validity}</dd>
                      </div>
                    </dl>

                    <h3 className="text-xs font-semibold text-[#1f335c] mb-3">
                      {copy.inclusionsHeading}
                    </h3>
                    <ul className="space-y-2.5 mb-6">
                      {included.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#394554]">
                          <Check className="w-4 h-4 text-[#17a84b] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="pt-4 border-t border-slate-100 text-xs text-[#596575] leading-relaxed">
                    {notes}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Side-by-side comparison table */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl text-[#1f335c] mb-6">
              {copy.compareHeading}
            </h2>
            <div className="overflow-x-auto border border-slate-200">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#f7fafb] border-b border-slate-200 text-xs font-semibold text-[#1f335c]">
                  <tr>
                    <th className="py-3.5 px-5">{copy.comparePlanCol}</th>
                    <th className="py-3.5 px-4">{copy.compareBreakfast}</th>
                    <th className="py-3.5 px-4">{copy.compareLunch}</th>
                    <th className="py-3.5 px-4">{copy.compareDinner}</th>
                    <th className="py-3.5 px-4">{copy.compareAfternoonTea}</th>
                    <th className="py-3.5 px-4">{copy.compareBeverages}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  <tr>
                    <td className="py-4 px-5 font-semibold text-[#1f335c]">
                      {langKey === 'de' ? 'Halbpension' : 'Half Board'}
                    </td>
                    <td className="py-4 px-4 text-[#17a84b] font-medium">{copy.included}</td>
                    <td className="py-4 px-4 text-[#596575]">{copy.notIncludedPlaceholder}</td>
                    <td className="py-4 px-4 text-[#17a84b] font-medium">{copy.included}</td>
                    <td className="py-4 px-4 text-[#596575]">{copy.notIncludedPlaceholder}</td>
                    <td className="py-4 px-4 text-[#596575]">{copy.notIncludedPlaceholder}</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-5 font-semibold text-[#1f335c]">
                      {langKey === 'de' ? 'Vollpension' : 'Full Board'}
                    </td>
                    <td className="py-4 px-4 text-[#17a84b] font-medium">{copy.included}</td>
                    <td className="py-4 px-4 text-[#17a84b] font-medium">{copy.included}</td>
                    <td className="py-4 px-4 text-[#17a84b] font-medium">{copy.included}</td>
                    <td className="py-4 px-4 text-[#596575]">{copy.notIncludedPlaceholder}</td>
                    <td className="py-4 px-4 text-[#596575]">{copy.notIncludedPlaceholder}</td>
                  </tr>
                  <tr className="bg-[#f7fafb]/50">
                    <td className="py-4 px-5 font-semibold text-[#1f335c]">All Inclusive</td>
                    <td className="py-4 px-4 text-[#17a84b] font-medium">{copy.included}</td>
                    <td className="py-4 px-4 text-[#17a84b] font-medium">{copy.included}</td>
                    <td className="py-4 px-4 text-[#17a84b] font-medium">{copy.included}</td>
                    <td className="py-4 px-4 text-[#17a84b] font-medium">{copy.included}</td>
                    <td className="py-4 px-4 text-[#1f335c] font-medium">
                      {copy.selectedBeveragesPlaceholder}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={scrollToBooking}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors cursor-pointer"
              >
                <span>{copy.bookWithPlanCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
