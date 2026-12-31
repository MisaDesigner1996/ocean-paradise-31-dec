import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESORT_CONTACT } from '../data/resortData';
import { Option2BookingBar } from './Option2BookingBar';
import { useLanguage } from '../i18n/LanguageContext';
import { OPTION2_DICTIONARIES, resolveOption2Language } from './option2I18n';

export const Option2ContactPage: React.FC = () => {
  const { language } = useLanguage();
  const langKey = resolveOption2Language(language);
  const copy = OPTION2_DICTIONARIES[langKey].contactPage;

  const [gpsCopied, setGpsCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(copy.topics[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyGps = async () => {
    try {
      await navigator.clipboard.writeText(RESORT_CONTACT.gpsDecimal);
      setGpsCopied(true);
      window.setTimeout(() => setGpsCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted browsers
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(copy.validationError);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${RESORT_CONTACT.reservationsEmail}?subject=${encodeURIComponent(
    `${topic} — ${name}`
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`)}`;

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

      {/* Working Google Map + Direct Contact Details */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-16">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-3xl font-normal text-[#1f335c] mb-6">
                  {copy.detailsHeading}
                </h2>
                <dl className="divide-y divide-slate-200 border-y border-slate-200 text-sm mb-8">
                  <div className="py-4 flex items-start justify-between gap-4">
                    <dt className="text-[#596575] inline-flex items-center gap-2 shrink-0">
                      <MapPin className="w-4 h-4 text-[#00afc0]" aria-hidden="true" />
                      <span>{copy.addressLabel}</span>
                    </dt>
                    <dd className="text-right font-medium text-[#1f335c]">{RESORT_CONTACT.address}</dd>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <dt className="text-[#596575] shrink-0">{copy.gpsLabel}</dt>
                    <dd className="text-right flex items-center gap-2">
                      <span className="font-medium text-[#1f335c] tabular-nums">
                        {RESORT_CONTACT.gpsFormatted}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyGps}
                        aria-label={copy.copyGps}
                        className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium border border-slate-200 text-[#1f335c] hover:border-[#00afc0] cursor-pointer"
                      >
                        {gpsCopied ? (
                          <Check className="w-3 h-3 text-[#17a84b]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{gpsCopied ? copy.gpsCopied : copy.copyGps}</span>
                      </button>
                    </dd>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <dt className="text-[#596575] inline-flex items-center gap-2 shrink-0">
                      <Phone className="w-4 h-4 text-[#00afc0]" aria-hidden="true" />
                      <span>{copy.receptionLabel}</span>
                    </dt>
                    <dd className="text-right font-medium text-[#1f335c] tabular-nums">
                      <a href={`tel:${RESORT_CONTACT.phone.replace(/\s+/g, '')}`} className="hover:text-[#00afc0]">
                        {RESORT_CONTACT.phone}
                      </a>
                    </dd>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <dt className="text-[#596575] inline-flex items-center gap-2 shrink-0">
                      <Phone className="w-4 h-4 text-[#00afc0]" aria-hidden="true" />
                      <span>{copy.reservationsLabel}</span>
                    </dt>
                    <dd className="text-right font-medium text-[#1f335c] tabular-nums">
                      <a
                        href={`tel:${RESORT_CONTACT.reservationsPhone.replace(/\s+/g, '')}`}
                        className="hover:text-[#00afc0]"
                      >
                        {RESORT_CONTACT.reservationsPhone}
                      </a>
                    </dd>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <dt className="text-[#596575] inline-flex items-center gap-2 shrink-0">
                      <Mail className="w-4 h-4 text-[#00afc0]" aria-hidden="true" />
                      <span>{copy.emailLabel}</span>
                    </dt>
                    <dd className="text-right font-medium text-[#1f335c] break-all">
                      <a href={`mailto:${RESORT_CONTACT.email}`} className="hover:text-[#00afc0]">
                        {RESORT_CONTACT.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={RESORT_CONTACT.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors"
                >
                  <span>{copy.getDirections}</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={RESORT_CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#1f335c] border border-slate-200 hover:border-[#00afc0] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#17a84b]" aria-hidden="true" />
                  <span>{copy.whatsappLabel}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center justify-between gap-4 mb-3">
                <h2 className="text-sm font-semibold text-[#1f335c]">{copy.mapHeading}</h2>
                <span className="text-xs text-[#596575]">{copy.mapNote}</span>
              </div>
              <div className="flex-1 min-h-[360px] lg:min-h-[420px] border border-slate-200 bg-[#f7fafb]">
                <iframe
                  title="Ocean Paradise Resort & Spa Zanzibar Google Map"
                  src={RESORT_CONTACT.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[360px] lg:min-h-[420px] border-0 block"
                />
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="border-t border-slate-200 pt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl font-normal text-[#1f335c] mb-3">
                {copy.formHeading}
              </h2>
              <p className="text-sm text-[#596575] leading-relaxed">{copy.formSubtitle}</p>
            </div>

            <div className="lg:col-span-8">
              {submitted ? (
                <div className="p-8 border border-slate-200 bg-[#f7fafb] space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#17a84b]" aria-hidden="true" />
                    <h3 className="font-display text-2xl text-[#1f335c]">{copy.successTitle}</h3>
                  </div>
                  <p className="text-sm text-[#475569]">{copy.successBody}</p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#00afc0] hover:bg-[#1f335c] transition-colors"
                    >
                      <span>{copy.openEmailLink}</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-3 text-sm font-medium text-[#1f335c] border border-slate-200 bg-white cursor-pointer"
                    >
                      {copy.resetBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="opt2-name" className="block text-xs font-semibold text-[#1f335c] mb-1.5">
                        {copy.nameLabel}
                      </label>
                      <input
                        id="opt2-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={copy.namePlaceholder}
                        className="w-full h-11 px-3.5 text-sm bg-[#f7fafb] border border-slate-200 focus:outline-none focus:border-[#00afc0]"
                      />
                    </div>
                    <div>
                      <label htmlFor="opt2-email" className="block text-xs font-semibold text-[#1f335c] mb-1.5">
                        {copy.emailFieldLabel}
                      </label>
                      <input
                        id="opt2-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={copy.emailPlaceholder}
                        className="w-full h-11 px-3.5 text-sm bg-[#f7fafb] border border-slate-200 focus:outline-none focus:border-[#00afc0]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="opt2-topic" className="block text-xs font-semibold text-[#1f335c] mb-1.5">
                      {copy.topicLabel}
                    </label>
                    <select
                      id="opt2-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#f7fafb] border border-slate-200 focus:outline-none focus:border-[#00afc0]"
                    >
                      {copy.topics.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="opt2-message" className="block text-xs font-semibold text-[#1f335c] mb-1.5">
                      {copy.messageLabel}
                    </label>
                    <textarea
                      id="opt2-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={copy.messagePlaceholder}
                      className="w-full p-3.5 text-sm bg-[#f7fafb] border border-slate-200 focus:outline-none focus:border-[#00afc0]"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#a92c3c]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3 text-sm font-medium text-white bg-[#1f335c] hover:bg-[#00afc0] transition-colors cursor-pointer"
                  >
                    <span>{copy.submitBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
