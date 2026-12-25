import { useNavigationState } from '../lib/useNavigationMemory';
import { translatedStaticProps } from '../lib/i18n/pageTranslations';
import { useText } from '../lib/i18n/TranslationProvider';
import React, { useMemo } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '../components/Layout';
import { cameras, type CameraCategory } from '../components/cameraData';
import CameraCard from '../components/CameraCard';
import { useMessages } from '../lib/i18n/useMessages';
import { homePageText } from '../lib/i18n/homePage';
import { layoutText } from '../lib/i18n/layoutText';
import { localePath } from '../lib/i18n/config';
import { liveCamsGuideCopy } from '../lib/seoHubs';
import { buildHomeStructuredData } from '../lib/organizationSchema';

const cameraFilters: CameraCategory[] = ['Mountains', 'Beaches', 'Towns', 'North Coast', 'South Coast', 'East Coast'];
const directoryCameras = cameras.filter(camera => !camera.hiddenFromHome);

export default function LiveCamsPage() {
    const { translate: localize, language: translationLanguage } = useText();
    const { siteLocale, messages } = useMessages();
    const [activeFilter, setActiveFilter] = useNavigationState<CameraCategory | 'All'>("index:cameraFilter:v2", 'All');
    const text = homePageText[siteLocale];
    const navText = layoutText[siteLocale];
    const guide = liveCamsGuideCopy[siteLocale];
    const homeSchema = buildHomeStructuredData(siteLocale, localize(text.description));
    const camsItemListSchema = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: localize(text.heading),
        numberOfItems: directoryCameras.length,
        itemListElement: directoryCameras.map((camera, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: siteLocale === 'uk' ? camera.name.uk : localize(camera.name.en),
            url: `https://madeiralivecams.com${localePath(siteLocale, `/cameras/${camera.id}`)}`,
        })),
    };
    const camsFaqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map(item => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
    };
    const filtered = useMemo(() => activeFilter === 'All' ? directoryCameras : directoryCameras.filter(camera => camera.category.includes(activeFilter)), [activeFilter]);
    return <Layout>
      <Head>
        <title>{localize(text.title)}</title>
        <meta name="description" content={localize(text.description)}/>
        <meta property="og:title" content={localize(text.title)}/>
        <meta property="og:description" content={localize(text.description)}/>
        <meta property="og:type" content="website"/>
        <meta name="twitter:card" content="summary_large_image"/>
        <meta name="twitter:title" content={localize(text.title)}/>
        <meta name="twitter:description" content={localize(text.description)}/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema).replace(/</g, '\\u003c') }}/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(camsItemListSchema).replace(/</g, '\\u003c') }}/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(camsFaqSchema).replace(/</g, '\\u003c') }}/>
      </Head>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="relative isolate overflow-hidden rounded-xl border border-hairline bg-surface1 px-5 py-6 text-ink sm:px-7 sm:py-7">
          <Image src="/images/madeira-coast-heading-v1.png" alt="" fill priority sizes="(max-width: 1152px) calc(100vw - 32px), 1120px" className="pointer-events-none -z-20 object-cover object-right"/>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-canvas/85 via-canvas/45 to-canvas/10"/>
          <div className="max-w-3xl sm:pr-16">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-hairlineStrong bg-surface2/90 px-2.5 py-0.5 text-[11px] font-medium text-inkMuted">
              <span className="h-1.5 w-1.5 rounded-full bg-statusOk" aria-hidden="true" />
              <span>Madeira Guide Telemetry · {directoryCameras.length} Cams</span>
            </div>
            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">{localize(text.heading)}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-inkMuted sm:text-base">{localize(text.description)}</p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Link href="/explore/pico-do-arieiro" locale={translationLanguage} className="rounded-lg border border-hairline bg-surface1/90 px-3 py-2.5 text-xs font-medium text-ink transition hover:border-hairlineStrong hover:bg-surface2">
              <span className="block text-[11px] text-inkSubtle">Pico do Arieiro</span>
              <span className="mt-0.5 block truncate text-ink">☀ {localize(messages.nav.sunrise)}</span>
            </Link>
            <Link href="/trail-availability" locale={translationLanguage} className="rounded-lg border border-hairline bg-surface1/90 px-3 py-2.5 text-xs font-medium text-ink transition hover:border-hairlineStrong hover:bg-surface2">
              <span className="block text-[11px] text-inkSubtle">SIMplifica PR</span>
              <span className="mt-0.5 block truncate text-ink">📈 {localize(navText.trails)}</span>
            </Link>
            <Link href="/" locale={translationLanguage} className="rounded-lg border border-hairline bg-surface1/90 px-3 py-2.5 text-xs font-medium text-ink transition hover:border-hairlineStrong hover:bg-surface2">
              <span className="block text-[11px] text-inkSubtle">FNC Wind &amp; Weather</span>
              <span className="mt-0.5 block truncate text-ink">⌂ {localize(navText.home)}</span>
            </Link>
            <Link href="/trip-plan" locale={translationLanguage} className="rounded-lg border border-hairline bg-surface1/90 px-3 py-2.5 text-xs font-medium text-ink transition hover:border-hairlineStrong hover:bg-surface2">
              <span className="block text-[11px] text-inkSubtle">Route Builder</span>
              <span className="mt-0.5 block truncate text-ink">🗺️ {localize(navText.tripPlan)}</span>
            </Link>
          </div>
        </header>
        <section className="flex flex-col gap-3" aria-labelledby="all-cameras-title">
          <div>
            <h2 id="all-cameras-title" className="text-lg font-semibold tracking-tight text-ink">{localize(messages.home.allCameras)}</h2>
            <p className="mt-1 text-sm text-inkSubtle">{localize(text.showing(filtered.length, directoryCameras.length))}</p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2" aria-label={localize(text.filtersLabel)}>
            <button type="button" aria-pressed={activeFilter === 'All'} onClick={() => setActiveFilter('All')} className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${activeFilter === 'All' ? 'border-hairlineStrong bg-surface2 text-ink' : 'border-hairline bg-canvas text-inkSubtle hover:border-hairlineStrong hover:text-ink'}`}>{localize(text.all)}</button>
            {cameraFilters.map(filter => <button key={filter} type="button" aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)} className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${activeFilter === filter ? 'border-hairlineStrong bg-surface2 text-ink' : 'border-hairline bg-canvas text-inkSubtle hover:border-hairlineStrong hover:text-ink'}`}>{text.filters[filter]}</button>)}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {filtered.map(camera => <CameraCard key={camera.id} camera={camera}/>)}
          </div>
        </section>
        <section className="space-y-4 border-t border-hairline pt-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{guide.heading}</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-inkMuted">{guide.intro}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {guide.regions.map(region => (
              <div key={region.title} className="rounded-xl border border-hairline bg-surface1 p-4">
                <h3 className="text-sm font-semibold text-ink">{region.title}</h3>
                <p className="mt-2 text-xs leading-5 text-inkMuted sm:text-sm sm:leading-6">{region.body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="space-y-4 border-t border-hairline pt-6">
          <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{guide.faqHeading}</h2>
          <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {guide.faqs.map(item => (
              <div key={item.question} className="rounded-xl border border-hairline bg-surface1 p-4">
                <dt className="font-semibold text-ink">{item.question}</dt>
                <dd className="mt-2 text-sm leading-6 text-inkMuted">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </Layout>;
}
export const getStaticProps = translatedStaticProps('/');
