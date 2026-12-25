import Head from 'next/head';
import Link from 'next/link';
import { localePath, type Locale } from '../lib/i18n/config';

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type Props = {
  items: BreadcrumbItem[];
  locale: Locale;
  currentPath: string;
};

const SITE_URL = 'https://madeiralivecams.com';

export default function Breadcrumbs({ items, locale, currentPath }: Props) {
  if (!items.length) return null;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: `${SITE_URL}${localePath(locale, item.href ?? currentPath)}`,
    })),
  };

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      </Head>
      <nav aria-label="Breadcrumb" className="mb-3 text-xs text-inkSubtle">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={`${item.label}-${index}`} className="inline-flex min-w-0 items-center gap-1.5">
                {index > 0 && <span aria-hidden="true" className="text-inkTertiary">/</span>}
                {item.href && !isLast ? (
                  <Link href={item.href} locale={locale} className="transition hover:text-ink hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={isLast ? 'page' : undefined} className="truncate text-inkMuted">
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
