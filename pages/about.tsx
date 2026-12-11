import { translatedStaticProps } from '../lib/i18n/pageTranslations';
import { useText } from '../lib/i18n/TranslationProvider';
import Head from 'next/head';
import Layout from '../components/Layout';
import { aboutPageText } from '../lib/i18n/aboutPage';
import { useMessages } from '../lib/i18n/useMessages';
import { fitSeoDescription, fitSeoTitle } from '../lib/seoMeta';
import { buildAboutStructuredData } from '../lib/organizationSchema';
export default function AboutPage() {
    const { translate: localize } = useText();
    const { siteLocale } = useMessages();
    const content = aboutPageText[siteLocale];
    const seoTitle = fitSeoTitle([localize(content.title), localize(" | Madeira Live Cams")].join(""));
    const seoDescription = fitSeoDescription(localize(content.description), siteLocale, 'generic');
    const aboutSchema = buildAboutStructuredData(siteLocale, localize(content.title), seoDescription);
    const whatsappUrl = `https://wa.me/351932006352?text=${encodeURIComponent(content.whatsappMessage)}`;
    return (<>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription}/>
        <meta property="og:title" content={seoTitle}/>
        <meta property="og:description" content={seoDescription}/>
        <meta property="og:type" content="website"/>
        <meta name="twitter:card" content="summary_large_image"/>
        <meta name="twitter:title" content={seoTitle}/>
        <meta name="twitter:description" content={seoDescription}/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema).replace(/</g, '\\u003c') }}/>
      </Head>

      <Layout>
        <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <section className="rounded-2xl bg-surface1 p-6 shadow-sm ring-1 ring-hairline sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">{localize("Madeira Live Cams")}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{localize(content.title)}</h1>

            <div className="mt-5 max-w-3xl space-y-4 text-base leading-7 text-inkMuted sm:text-lg">
              <p>{localize(content.intro)}</p>
              <p>{localize(content.purpose)}</p>
            </div>

            <div id="contact" className="mt-10 border-t border-hairline pt-8">
              <div className="rounded-2xl bg-gradient-to-br from-forest to-navy p-6 text-white shadow-lg shadow-forest/20 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">{localize(content.feedback)}</p>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{localize(content.idea)}</h2>
                <p className="mt-3 max-w-2xl leading-7 text-white/85">{localize(content.feedbackText)}</p>
                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accentHover">
                  {localize(content.whatsapp)}
                </a>
              </div>
            </div>
          </section>
        </main>
      </Layout>
    </>);
}
export const getStaticProps = translatedStaticProps("/about");
