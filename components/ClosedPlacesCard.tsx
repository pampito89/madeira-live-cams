import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { freshStatus, type LocationState, type LocationStatusFeed } from '../lib/locationStatus';

export type ClosedLocationItem = {
  slug: string;
  nameEn: string;
  nameUk: string;
  state: Extract<LocationState, 'closed' | 'restricted' | 'maintenance'>;
  detailUk: string;
  detailEn: string;
};

export type ClosedRestaurantItem = {
  slug: string;
  name: string;
  area: string;
  checkedAt: string;
};

type Props = {
  initialClosedLocations: ClosedLocationItem[];
  closedRestaurants: ClosedRestaurantItem[];
  trailNamesMap: Record<string, { en: string; uk: string }>;
  uk: boolean;
  locale: string;
};

const STATE_BADGE: Record<
  ClosedLocationItem['state'],
  { bg: string; border: string; text: string; uk: string; en: string }
> = {
  closed: { bg: 'bg-red-500/15', border: 'border-red-500/40', text: 'text-red-300', uk: 'Зачинено', en: 'Closed' },
  restricted: { bg: 'bg-amber-400/15', border: 'border-amber-400/35', text: 'text-amber-300', uk: 'Частково', en: 'Restricted' },
  maintenance: { bg: 'bg-orange-500/15', border: 'border-orange-500/40', text: 'text-orange-300', uk: 'Ремонт', en: 'Maintenance' },
};

const STATIC_CLOSED_LOCATIONS: ClosedLocationItem[] = [
  {
    slug: 'anjos-waterfall',
    nameEn: 'Anjos Waterfall (Cascata dos Anjos)',
    nameUk: 'Водоспад Анжуш (Cascata dos Anjos)',
    state: 'closed',
    detailUk: 'Офіційно зачинено для проходу через ризик зсувів на старій дорозі ER101.',
    detailEn: 'Officially closed due to landslide and slipping hazards on the old ER101 road.',
  },
];

export default function ClosedPlacesCard({
  initialClosedLocations,
  closedRestaurants,
  trailNamesMap,
  uk,
  locale,
}: Props) {
  const [closedLocations, setClosedLocations] = useState<ClosedLocationItem[]>(initialClosedLocations);

  useEffect(() => {
    let active = true;
    fetch('/api/location-status')
      .then(res => (res.ok ? res.json() : null))
      .then((feed: LocationStatusFeed | null) => {
        if (!active || !feed?.statuses) return;
        const dynamicClosed: ClosedLocationItem[] = [];
        for (const [slug, raw] of Object.entries(feed.statuses)) {
          const st = freshStatus(raw);
          if (!st || (st.state !== 'closed' && st.state !== 'restricted' && st.state !== 'maintenance')) continue;
          const names = trailNamesMap[slug];
          dynamicClosed.push({
            slug,
            nameEn: names?.en ?? slug,
            nameUk: names?.uk ?? slug,
            state: st.state,
            detailUk: st.detail,
            detailEn: st.detail,
          });
        }
        const order = { closed: 0, maintenance: 1, restricted: 2 };
        dynamicClosed.sort((a, b) => order[a.state] - order[b.state] || a.nameEn.localeCompare(b.nameEn));
        setClosedLocations([...dynamicClosed, ...STATIC_CLOSED_LOCATIONS]);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [trailNamesMap]);

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-2" aria-label={uk ? 'Зачинені локації та ресторани' : 'Closed locations and restaurants'}>
      {/* Closed / Restricted Locations */}
      <div className="cockpit-card p-4 sm:p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-red-300">
              {uk ? 'Статуси IFCN та обмеження' : 'IFCN Status & Closures'}
            </div>
            <h2 className="mt-0.5 text-base font-semibold text-ink">
              {uk ? 'Зачинені та обмежені локації' : 'Closed & Restricted Locations'}
            </h2>
          </div>
          <span className="shrink-0 rounded-full border border-red-500/35 bg-red-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-red-300">
            {closedLocations.length}
          </span>
        </div>

        {closedLocations.length === 0 ? (
          <div className="rounded-lg border border-statusOk/30 bg-statusOk/10 px-3 py-2.5 text-xs text-[#6ee787]">
            {uk ? 'Усі відстежувані маршрути IFCN зараз відкриті.' : 'All tracked IFCN routes are currently open.'}
          </div>
        ) : (
          <ul className="space-y-2">
            {closedLocations.map(item => {
              const badge = STATE_BADGE[item.state];
              return (
                <li key={item.slug}>
                  <Link
                    href={`/explore/${item.slug}`}
                    locale={locale}
                    className="flex items-start justify-between gap-3 rounded-lg border border-hairline bg-surface2 px-3 py-2.5 transition hover:border-hairlineStrong"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-ink">
                        {uk ? item.nameUk : item.nameEn}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs text-inkSubtle">
                        {uk ? item.detailUk : item.detailEn}
                      </p>
                    </div>
                    <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badge.border} ${badge.bg} ${badge.text}`}>
                      {uk ? badge.uk : badge.en}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Closed / Non-operating Restaurants */}
      <div className="cockpit-card p-4 sm:p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wider text-amber-300">
              {uk ? 'Гастрономія · Перевірка статусу' : 'Dining · Operating Status'}
            </div>
            <h2 className="mt-0.5 text-base font-semibold text-ink">
              {uk ? 'Ресторани, які не працюють' : 'Non-Operating Restaurants'}
            </h2>
          </div>
          <span className="shrink-0 rounded-full border border-amber-400/35 bg-amber-400/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-300">
            {closedRestaurants.length}
          </span>
        </div>

        {closedRestaurants.length === 0 ? (
          <div className="rounded-lg border border-statusOk/30 bg-statusOk/10 px-3 py-2.5 text-xs text-[#6ee787]">
            {uk ? 'Усі ресторани з нашого каталогу зараз працюють.' : 'All restaurants in our directory are currently operating.'}
          </div>
        ) : (
          <ul className="space-y-2">
            {closedRestaurants.map(rest => (
              <li key={rest.slug}>
                <Link
                  href={`/explore/${rest.slug}`}
                  locale={locale}
                  className="flex items-start justify-between gap-3 rounded-lg border border-hairline bg-surface2 px-3 py-2.5 transition hover:border-hairlineStrong"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-ink">{rest.name}</div>
                    <p className="mt-0.5 text-xs text-inkSubtle">
                      {rest.area} · {uk ? `перевірено ${rest.checkedAt}` : `checked ${rest.checkedAt}`}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-red-500/40 bg-red-500/15 px-2 py-0.5 text-[10px] font-semibold text-red-300">
                    {uk ? 'Тимчасово зачинено' : 'Temporarily closed'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <p className="text-[11px] text-inkTertiary">
          {uk
            ? 'Перед поїздкою в невеликі місцеві заклади рекомендуємо додатково перевірити години роботи в Google Maps.'
            : 'Before driving to smaller local spots, double-check same-day opening hours on Google Maps.'}
        </p>
      </div>
    </section>
  );
}
