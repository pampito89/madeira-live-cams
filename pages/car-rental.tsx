import Head from 'next/head';
import { useState, type FormEvent } from 'react';
import Layout from '../components/Layout';
import RentalDateRange, { madeiraToday, displayRentalDate, type RentalPeriod } from '../components/RentalDateRange';
import { localePath } from '../lib/i18n/config';
import { carRentalCopy } from '../lib/i18n/carRentalPage';
import { translatedStaticProps } from '../lib/i18n/pageTranslations';
import { useMessages } from '../lib/i18n/useMessages';

const ORIGIN = 'https://madeiralivecams.com';
const WHATSAPP_URL = 'https://wa.me/380632558450';
const TELEGRAM_URL = 'https://t.me/thomasedison33';
const HERO_SIZES = '(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), (max-width: 1151px) calc(100vw - 64px), 1088px';
const HERO_SRCSET = '/images/car-rental/madeira-road-trip-640.webp 640w, /images/car-rental/madeira-road-trip-1280.webp 1280w';
const CAR_SIZES = '(max-width: 639px) calc(100vw - 32px), (max-width: 767px) calc(100vw - 48px), (max-width: 1023px) calc((100vw - 72px) / 2), (max-width: 1151px) calc((100vw - 88px) / 2), 532px';

// Model specifications: Qashqai e-Power Tekna+ (2023), MINI Cooper S Countryman ALL4 F60 (2017).
// Nissan: https://www-europe.nissan-cdn.net/content/dam/Nissan/serbia/MAX-ponuda/MAX_QASHQAI_Cenovnik_OKT_2023.v2.pdf
// MINI: https://www.press.bmwgroup.com/france/article/attachment/T0275586FR/396497
// Luggage capacity is measured with rear seats upright; power uses metric horsepower (PS).
const baseCars = [
  {
    id: 'nissan' as const,
    name: 'Nissan Qashqai e-Power',
    price: 80,
    depositPrice: 70,
    image: '/images/car-rental/nissan-1080.webp?v=2',
    smallImage: '/images/car-rental/nissan-640.webp?v=2',
    photoModel: 'Nissan Qashqai e-Power',
  },
  {
    id: 'mini' as const,
    name: 'MINI Countryman S ALL4',
    price: 80,
    depositPrice: 70,
    image: '/images/car-rental/mini-1080.webp?v=2',
    smallImage: '/images/car-rental/mini-640.webp?v=2',
    photoModel: 'MINI Countryman S ALL4',
  },
];

const fieldClass = 'mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-hairlineStrong bg-surface1 px-3 py-3 text-base text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent';

export default function CarRentalPage() {
  const { siteLocale } = useMessages();
  const copy = carRentalCopy[siteLocale];
  const cars = baseCars.map(car => ({
    ...car,
    color: copy.carLocalized[car.id].color,
    features: copy.carLocalized[car.id].features,
  }));

  const [carId, setCarId] = useState<'nissan' | 'mini'>(cars[0].id);
  const [period, setPeriod] = useState<RentalPeriod>({ start: '', end: '' });
  const [error, setError] = useState('');

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: copy.breadcrumbHome, item: `${ORIGIN}${localePath(siteLocale, '/')}` },
      { '@type': 'ListItem', position: 2, name: copy.breadcrumbPage, item: `${ORIGIN}${localePath(siteLocale, '/car-rental')}` },
    ],
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === 'telegram' ? 'telegram' : 'whatsapp';
    const { start, end } = period;
    const note = String(fields.get('note') ?? '').trim();
    const car = cars.find(item => item.id === fields.get('car')) ?? cars[0];
    if ((start && start < madeiraToday()) || (end && end < madeiraToday())) {
      setError(copy.errors.pastDate);
      return;
    }
    if ((start && !end) || (!start && end)) {
      setError(copy.errors.incompletePeriod);
      return;
    }
    if (start && end && end <= start) {
      setError(copy.errors.invalidOrder);
      return;
    }
    setError('');
    const message = [
      copy.message.intro,
      `${copy.message.carPrefix} ${car.name} (${car.color.toLowerCase()}).`,
      copy.message.priceLine(car.price, car.depositPrice),
      `${copy.message.pickupPrefix} ${displayRentalDate(start, copy.calendar.notSet)}.`,
      `${copy.message.returnPrefix} ${displayRentalDate(end, copy.calendar.notSet)}.`,
      note ? `${copy.message.notePrefix} ${note}` : '',
      copy.message.outro,
    ].filter(Boolean).join('\n');
    window.location.assign(`${channel === 'telegram' ? TELEGRAM_URL : WHATSAPP_URL}?text=${encodeURIComponent(message)}`);
  };

  return <>
    <Head>
      <title>{copy.seoTitle}</title>
      <meta name="description" content={copy.seoDescription}/>
      <meta property="og:title" content={copy.seoTitle}/>
      <meta property="og:description" content={copy.seoDescription}/>
      <meta property="og:type" content="website"/>
      <meta key="og:image" property="og:image" content={`${ORIGIN}/images/car-rental/nissan.jpg`}/>
      <meta key="og:image:alt" property="og:image:alt" content={copy.ogImageAlt}/>
      <meta name="twitter:card" content="summary_large_image"/>
      <meta name="twitter:title" content={copy.seoTitle}/>
      <meta name="twitter:description" content={copy.seoDescription}/>
      <meta key="twitter:image" name="twitter:image" content={`${ORIGIN}/images/car-rental/nissan.jpg`}/>
      <link rel="preload" as="image" href="/images/car-rental/madeira-road-trip-1280.webp" imageSrcSet={HERO_SRCSET} imageSizes={HERO_SIZES}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c') }}/>
    </Head>
    <Layout>
      <div className="page-shell">
        <header className="relative isolate mb-6 overflow-hidden rounded-xl border border-hairline bg-surface1 px-5 py-6 text-ink sm:px-8 sm:py-7">
          <img src="/images/car-rental/madeira-road-trip-1280.webp" srcSet={HERO_SRCSET} sizes={HERO_SIZES} alt="" width={1280} height={720} fetchPriority="high" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_65%]"/>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-canvas/80 via-canvas/40 to-canvas/10"/>
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{copy.hero.eyebrow}</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{copy.hero.title}</h1>
            <p className="mt-3 max-w-md text-sm leading-6 text-inkMuted sm:text-base">{copy.hero.subtitle}</p>
          </div>
        </header>

        <section aria-label={copy.carsSectionLabel} className="grid gap-5 md:grid-cols-2">
          {cars.map((item, index) => (
            <article key={item.id} className="overflow-hidden rounded-xl border border-hairline bg-surface1">
              <figure className="relative aspect-[16/9] overflow-hidden bg-surface2">
                <img
                  src={item.image}
                  srcSet={`${item.smallImage} 640w, ${item.image} 1080w`}
                  sizes={CAR_SIZES}
                  alt={`${copy.illustrativeAltPrefix} ${item.color.toLowerCase()} ${item.photoModel}`}
                  width={1080}
                  height={608}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-surface1/95 px-3 py-1 text-xs font-medium text-inkMuted">
                  {copy.illustrativePhoto}
                </span>
              </figure>
              <div className="p-5 sm:p-6">
                <p className="text-sm font-medium text-accent">{item.color}</p>
                <h2 className="mt-1 text-xl font-bold text-ink sm:text-2xl">{item.name}</h2>
                <ul aria-label={`${copy.featuresAriaPrefix} ${item.name}`} className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.features.map(feature => (
                    <li key={feature} className="rounded-md border border-hairline/60 bg-surface2 px-2 py-0.5 text-[11px] font-medium leading-4 text-inkMuted">
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-inkMuted">
                      <span className="text-3xl font-bold text-ink">{item.price} €</span> {copy.perDay}
                    </p>
                    <p className="mt-1 text-sm leading-5 text-inkMuted">
                      {copy.depositPrefix} {item.depositPrice} {copy.perDayShort} {copy.depositSuffix}
                    </p>
                  </div>
                  <a
                    href="#rental-contact"
                    onClick={() => { setCarId(item.id); setError(''); }}
                    className="inline-flex min-h-12 items-center justify-center rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-surface3 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                    aria-label={`${copy.chooseAriaPrefix} ${item.name}`}
                  >
                    {copy.chooseCta}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>

        <p className="mt-4 text-sm leading-6 text-inkMuted">{copy.photoDisclaimer}</p>

        <section id="rental-contact" aria-labelledby="contact-title" className="mt-10 scroll-mt-24 border-t border-hairline pt-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">{copy.contact.eyebrow}</p>
            <h2 id="contact-title" className="mt-2 text-2xl font-bold text-ink sm:text-3xl">{copy.contact.title}</h2>
            <p className="mt-3 leading-7 text-inkMuted">{copy.contact.subtitle}</p>
          </div>
          <form onSubmit={submit} onInput={() => setError('')} className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-ink sm:col-span-2">
              {copy.contact.carLabel}
              <select
                name="car"
                value={carId}
                onChange={event => setCarId(event.target.value as 'nissan' | 'mini')}
                className={fieldClass}
              >
                {cars.map(item => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {item.price} {copy.perDayShort}
                  </option>
                ))}
              </select>
            </label>
            <RentalDateRange
              value={period}
              onChange={next => { setPeriod(next); setError(''); }}
              locale={siteLocale}
              copy={copy.calendar}
            />
            <label className="block text-sm font-semibold text-ink sm:col-span-2">
              {copy.contact.noteLabel}
              <textarea
                name="note"
                rows={3}
                maxLength={1000}
                placeholder={copy.contact.notePlaceholder}
                className={fieldClass}
              />
            </label>
            {error && <p role="alert" className="text-sm font-medium text-red-700 sm:col-span-2">{error}</p>}
            <div className="sm:col-span-2">
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="submit"
                  name="channel"
                  value="telegram"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-sky-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-sky-700 focus:ring-offset-2"
                >
                  {copy.contact.telegramCta}
                </button>
                <button
                  type="submit"
                  name="channel"
                  value="whatsapp"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2"
                >
                  {copy.contact.whatsappCta}
                </button>
              </div>
              <p className="mt-3 text-xs leading-5 text-inkSubtle">{copy.contact.privacyNote}</p>
              <noscript>
                <p className="mt-3 flex flex-wrap gap-4">
                  <a className="text-accent underline" href={TELEGRAM_URL}>{copy.contact.openTelegram}</a>
                  <a className="text-accent underline" href={WHATSAPP_URL}>{copy.contact.openWhatsapp}</a>
                </p>
              </noscript>
            </div>
          </form>
        </section>
      </div>
    </Layout>
  </>;
}

export const getStaticProps = translatedStaticProps('shell');
