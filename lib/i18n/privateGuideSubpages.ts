import type { Locale } from './config';

export type GuideSubpageSlug = 'sunrise-tour' | 'cruise-excursions' | 'private-driver';

export const GUIDE_SUBPAGE_SLUGS: readonly GuideSubpageSlug[] = [
  'sunrise-tour',
  'cruise-excursions',
  'private-driver',
] as const;

export type GuideSubpageCopy = {
  slug: GuideSubpageSlug;
  navTitle: string;
  cardSummary: string;
  cardTag: string;
  seoTitle: string;
  seoDescription: string;
  breadcrumbPage: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryHref: string;
  highlights: Array<{ value: string; label: string }>;
  optionsTitle: string;
  optionsSubtitle: string;
  options: Array<{
    title: string;
    meta: string;
    price: string;
    summary: string;
    bullets: string[];
  }>;
  whyTitle: string;
  whyPoints: Array<{ title: string; text: string }>;
  relatedLiveLink: {
    eyebrow: string;
    title: string;
    text: string;
    href: string;
    cta: string;
  };
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
  ctaTitle: string;
  ctaSubtitle: string;
  whatsappText: string;
};

export type GuideSubpagesUi = {
  hubEyebrow: string;
  hubTitle: string;
  hubSubtitle: string;
  hubLinkLabel: string;
  backToHub: string;
  otherFormatsTitle: string;
  whatsappButton: string;
  telegramButton: string;
};

export const guideSubpagesUi: Record<Locale, GuideSubpagesUi> = {
  en: {
    hubEyebrow: 'Specialized private formats',
    hubTitle: 'Looking for a specific Madeira tour format?',
    hubSubtitle: 'Explore dedicated pages for sunrise above the clouds, cruise port shore excursions, or hiring a private driver-guide without renting a car.',
    hubLinkLabel: 'View details →',
    backToHub: '← All private tours & pricing',
    otherFormatsTitle: 'Other private guide formats in Madeira',
    whatsappButton: 'Message on WhatsApp →',
    telegramButton: 'Message on Telegram →',
  },
  uk: {
    hubEyebrow: 'Спеціалізовані формати',
    hubTitle: 'Шукаєте конкретний формат поїздки Мадейрою?',
    hubSubtitle: 'Окремі програми для світанку над хмарами на Піку-ду-Аріейру, екскурсій із круїзного порту Фуншала або приватного водія-гіда без оренди авто.',
    hubLinkLabel: 'Детальніше →',
    backToHub: '← Усі приватні маршрути й ціни',
    otherFormatsTitle: 'Інші формати приватного гіда на Мадейрі',
    whatsappButton: 'Написати у WhatsApp →',
    telegramButton: 'Написати в Telegram →',
  },
  pt: {
    hubEyebrow: 'Formatos especializados',
    hubTitle: 'Procura um formato específico de tour na Madeira?',
    hubSubtitle: 'Páginas dedicadas ao nascer do sol no Pico do Arieiro, excursões desde o porto de cruzeiros do Funchal ou motorista-guia privado.',
    hubLinkLabel: 'Ver detalhes →',
    backToHub: '← Todos os tours privados e preços',
    otherFormatsTitle: 'Outros formatos de guia privado na Madeira',
    whatsappButton: 'Enviar mensagem no WhatsApp →',
    telegramButton: 'Enviar mensagem no Telegram →',
  },
  de: {
    hubEyebrow: 'Spezialisierte Formate',
    hubTitle: 'Suchen Sie ein bestimmtes Tour-Format auf Madeira?',
    hubSubtitle: 'Eigene Programme für den Sonnenaufgang am Pico do Arieiro, Landausflüge ab dem Kreuzfahrthafen Funchal oder einen privaten Fahrer-Guide.',
    hubLinkLabel: 'Details ansehen →',
    backToHub: '← Alle Privattouren & Preise',
    otherFormatsTitle: 'Weitere Privatguide-Formate auf Madeira',
    whatsappButton: 'Auf WhatsApp schreiben →',
    telegramButton: 'Auf Telegram schreiben →',
  },
  fr: {
    hubEyebrow: 'Formats spécialisés',
    hubTitle: 'Vous cherchez un format précis à Madère ?',
    hubSubtitle: 'Pages dédiées au lever du soleil au Pico do Arieiro, aux excursions depuis le port de croisière de Funchal ou au chauffeur-guide privé.',
    hubLinkLabel: 'Voir les détails →',
    backToHub: '← Tous les circuits privés et tarifs',
    otherFormatsTitle: 'Autres formats de guide privé à Madère',
    whatsappButton: 'Écrire sur WhatsApp →',
    telegramButton: 'Écrire sur Telegram →',
  },
  es: {
    hubEyebrow: 'Formatos especializados',
    hubTitle: '¿Buscas un formato específico en Madeira?',
    hubSubtitle: 'Páginas dedicadas al amanecer en Pico do Arieiro, excursiones desde el puerto de cruceros de Funchal o conductor-guía privado.',
    hubLinkLabel: 'Ver detalles →',
    backToHub: '← Todos los tours privados y precios',
    otherFormatsTitle: 'Otros formatos de guía privado en Madeira',
    whatsappButton: 'Escribir por WhatsApp →',
    telegramButton: 'Escribir por Telegram →',
  },
  pl: {
    hubEyebrow: 'Specjalistyczne formaty',
    hubTitle: 'Szukasz konkretnego formatu wycieczki na Maderze?',
    hubSubtitle: 'Osobne programy na wschód słońca na Pico do Arieiro, wycieczki z portu wycieczkowego w Funchal oraz prywatnego kierowcę-przewodnika.',
    hubLinkLabel: 'Zobacz szczegóły →',
    backToHub: '← Wszystkie prywatne trasy i ceny',
    otherFormatsTitle: 'Inne formaty prywatnego przewodnika na Maderze',
    whatsappButton: 'Napisz na WhatsApp →',
    telegramButton: 'Napisz na Telegram →',
  },
  ru: {
    hubEyebrow: 'Специализированные форматы',
    hubTitle: 'Ищете конкретный формат экскурсии по Мадейре?',
    hubSubtitle: 'Отдельные программы на рассвет над облаками на Пику-ду-Ариейру, экскурсии из круизного порта Фуншала и услуги частного водителя-гида без аренды авто.',
    hubLinkLabel: 'Подробнее →',
    backToHub: '← Все индивидуальные маршруты и цены',
    otherFormatsTitle: 'Другие форматы частного гида на Мадейре',
    whatsappButton: 'Написать в WhatsApp →',
    telegramButton: 'Написать в Telegram →',
  },
};

const IMAGES = {
  sunrise: '/images/optimized/explore/pico-do-arieiro-5cf02fe1bb-720.webp',
  cruise: '/images/optimized/explore/porto-moniz-pools-9d5f599245-720.webp',
  driver: '/images/optimized/explore/ponta-de-sao-lourenco-c4c319a9bf-960.webp',
} as const;

const EN_SUBPAGES: Record<GuideSubpageSlug, GuideSubpageCopy> = {
  'sunrise-tour': {
    slug: 'sunrise-tour',
    navTitle: 'Pico do Arieiro Sunrise Tour',
    cardTag: 'Sunrise · 1,818 m',
    cardSummary: 'Private pre-dawn departure timed with live cloud-inversion webcams, quiet viewpoints, and optional 4K drone filming.',
    seoTitle: 'Private Pico do Arieiro Sunrise Tour in Madeira — Weather-Timed & 4K Drone',
    seoDescription: 'Book a private Pico do Arieiro sunrise tour in Madeira with live webcam cloud-inversion checks, hotel pickup, mountain viewpoints, and optional 4K drone filming. Up to 8 guests.',
    breadcrumbPage: 'Pico do Arieiro Sunrise Tour',
    heroEyebrow: 'Madeira · Private Sunrise & Mountain Tour',
    heroTitle: 'Private Pico do Arieiro Sunrise Tour — timed with live cloud webcams',
    heroSubtitle: 'Skip crowded 5 AM shuttle buses and guessing the mountain weather. We check the live Pico do Arieiro webcam and cloud inversion before departure, pick you up at your hotel, and continue across the best mountain & east/north viewpoints.',
    heroImage: IMAGES.sunrise,
    heroImageAlt: 'Sunrise above the sea of clouds at Pico do Arieiro in Madeira',
    primaryCta: 'Check sunrise dates →',
    secondaryCta: 'Check Pico live webcam',
    secondaryHref: '/cameras/pico-do-arieiro',
    highlights: [
      { value: '1,818 m', label: 'Pre-dawn arrival above the clouds before tour buses' },
      { value: 'Live weather check', label: 'We monitor Pico webcam & inversion before pickup' },
      { value: '€350 / €450', label: 'Full 8h private day per vehicle (optional 4K drone)' },
      { value: '1–8 guests', label: 'Private car or 9-seat Mercedes minivan · hotel pickup' },
    ],
    optionsTitle: 'How your private sunrise day works',
    optionsSubtitle: 'Unlike rigid group transfers that drop you off and rush you back, your morning stays flexible around light and weather.',
    options: [
      {
        title: 'Sunrise + Mountain Ridges Full Day',
        meta: '8 hours · Private vehicle (1–4 guests)',
        price: '€350',
        summary: 'Pre-dawn pickup from Funchal or nearby, sunrise at Pico do Arieiro (or Bica da Cana if clearer), followed by Balcões, Ribeiro Frio, Santana, or north coast cliffs.',
        bullets: [
          'Hotel pickup ~1.5 hours before sunrise',
          'Real-time pivot to the clearest ridge if summit is socked in',
          'Relaxed coffee stop & authentic local lunch spot',
        ],
      },
      {
        title: 'Sunrise + 4K Drone Filming',
        meta: '8 hours · Private day + DJI Mini 4 Pro',
        price: '€450',
        summary: 'Everything in the private sunrise tour plus cinematic 4K drone footage of you above the clouds and along scenic valleys, with raw files delivered next day.',
        bullets: [
          'Safe, legal drone flights in permitted scenic zones',
          'Natural candid cues — no awkward posing needed',
          'All raw 4K clips & photos delivered within 24 hours',
        ],
      },
    ],
    whyTitle: 'Why book a private sunrise guide instead of driving yourself?',
    whyPoints: [
      { title: 'Zero 5 AM parking stress', text: 'Pico do Arieiro upper parking fills rapidly before dawn. We time arrival cleanly and drop you right near the ridge.' },
      { title: 'Backup plan if clouds cover the peak', text: 'Using live island webcams, if Pico do Arieiro is inside thick fog we immediately pivot to Bica da Cana, Ponta de São Lourenço, or Seixal sunrise.' },
      { title: 'No steep dark switchbacks', text: 'Relax in the passenger seat while a local driver handles steep mountain roads, fog, and winding descents.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Live mountain check',
      title: 'Check the Pico do Arieiro webcam right now',
      text: 'See current cloud cover, wind, and sunrise forecast on our live Pico do Arieiro radar before planning your morning.',
      href: '/cameras/pico-do-arieiro',
      cta: 'Open Pico live camera →',
    },
    faqTitle: 'Pico do Arieiro sunrise tour FAQ',
    faqs: [
      {
        q: 'What time do we leave for the Pico do Arieiro sunrise tour?',
        a: 'Typically 60 to 90 minutes before official sunrise (around 05:30–06:30 depending on the season and your hotel location) so we reach the ridge in calm blue-hour light.',
      },
      {
        q: 'What happens if Pico do Arieiro is covered in fog or rain?',
        a: 'We check the live webcams and cloud-inversion forecast the evening before and right before pickup. If the peak has zero visibility, we adjust the sunrise spot to a clearer viewpoint or reschedule when possible.',
      },
      {
        q: 'Can we combine sunrise with Fanal Forest or East Madeira?',
        a: 'Yes — the 8-hour private day easily combines Pico do Arieiro sunrise with either the East (Balcões, Porto da Cruz, Ponta de São Lourenço) or North/West highlights.',
      },
    ],
    ctaTitle: 'Reserve your private Pico do Arieiro sunrise morning',
    ctaSubtitle: 'Message Alex on WhatsApp or Telegram with your travel dates and hotel area — we will check the weather window together.',
    whatsappText: "Hi Alex! I'm interested in a private Pico do Arieiro sunrise tour in Madeira.",
  },

  'cruise-excursions': {
    slug: 'cruise-excursions',
    navTitle: 'Funchal Cruise Port Excursions',
    cardTag: 'Cruise Port · Pier Pickup',
    cardSummary: 'Private shore excursions directly from Funchal cruise terminal with guaranteed back-to-ship timing and custom West or East routes.',
    seoTitle: 'Funchal Cruise Port Private Shore Excursions — Madeira Private Guide',
    seoDescription: 'Private Madeira shore excursions from Funchal Cruise Port (Pontinha Pier): direct pier pickup, guaranteed back-to-ship return, custom West or East routes, 1–8 guests from €350.',
    breadcrumbPage: 'Cruise Port Shore Excursions',
    heroEyebrow: 'Madeira · Funchal Cruise Port Shore Excursions',
    heroTitle: 'Private Shore Excursions from Funchal Cruise Port — Back-to-Ship Guaranteed',
    heroSubtitle: 'Step off your cruise ship at Pontinha Pier straight into a private car or Mercedes minivan. See Madeira’s dramatic cliffs, Fanal Forest, Porto Moniz lava pools, or mountain peaks at your own pace — far ahead of ship coach buses.',
    heroImage: IMAGES.cruise,
    heroImageAlt: 'Porto Moniz volcanic natural pools on a private Madeira shore excursion',
    primaryCta: 'Book cruise port pickup →',
    secondaryCta: 'Watch Funchal Port webcam',
    secondaryHref: '/cameras/funchal-pontinha',
    highlights: [
      { value: 'Direct pier pickup', label: 'Meet right outside Funchal Cruise Terminal' },
      { value: 'Back-to-ship buffer', label: 'Schedule built strictly around your all-aboard time' },
      { value: 'Per vehicle pricing', label: 'Flat rate for 1–4 or 5–8 guests — often cheaper than ship tours' },
      { value: 'Weather-smart route', label: 'We steer toward sunshine using live island webcams' },
    ],
    optionsTitle: 'Popular private shore excursion routes from Funchal Port',
    optionsSubtitle: 'Every itinerary is timed to your ship’s docking and all-aboard hours with a safe return margin.',
    options: [
      {
        title: 'Best of West Madeira (Full Port Day)',
        meta: '7–8 hours · Ideal for 08:00–17:00+ port calls',
        price: '€350',
        summary: 'Câmara de Lobos fishing village, Cabo Girão skywalk, Fanal laurel forest, Seixal black sand beach, and Porto Moniz natural lava pools.',
        bullets: [
          'Pick up directly at Funchal Cruise Port gate',
          'Return to the pier at least 60 minutes before all-aboard',
          'Optional 4K drone filming upgrade (€450 total)',
        ],
      },
      {
        title: 'Peaks, Santana & East Coast (Full or 5–6h Port Day)',
        meta: '6–8 hours · Flexible to ship departure',
        price: '€350',
        summary: 'Pico do Arieiro mountain views above the clouds, Ribeiro Frio forest, Santana thatched houses, and Ponta de São Lourenço cliffs.',
        bullets: [
          'Adjusted to real-time mountain visibility before leaving the pier',
          'Authentic Madeiran lunch stop (optional)',
          '9-seat Mercedes minivan available for families of 5–8',
        ],
      },
    ],
    whyTitle: 'Why cruise guests choose a private local guide over ship buses',
    whyPoints: [
      { title: 'Better value for couples & families', text: 'Cruise-line bus excursions often charge €80–€120 per person. For 3–4 guests, a private vehicle at €350 total costs the same or less — with total freedom.' },
      { title: 'No waiting for 50 passengers', text: 'Skip slow boarding queues and fixed souvenir stops. Spend your limited port hours at real viewpoints and local food spots.' },
      { title: 'Exact ship-time tracking', text: 'Send your ship name and docking hours in advance — we track arrival times at Pontinha Pier and guarantee timely return.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Live Funchal harbor view',
      title: 'See Funchal Cruise Port (Pontinha) live webcam',
      text: 'Check live weather and ships docked in Funchal harbor right now.',
      href: '/cameras/funchal-pontinha',
      cta: 'Open Funchal Port camera →',
    },
    faqTitle: 'Funchal cruise port private tour FAQ',
    faqs: [
      {
        q: 'Where exactly do you meet cruise passengers in Funchal?',
        a: 'I meet you right at the Funchal Cruise Terminal exit (Pontinha Pier) at your agreed disembarkation time — just a short walk from the ship gangway.',
      },
      {
        q: 'Will we definitely be back before the ship leaves?',
        a: 'Yes. We plan the route around your ship’s exact all-aboard time and build a minimum 60-minute safety buffer back to Funchal harbor.',
      },
      {
        q: 'Can you accommodate a family or group of 5–8 cruise passengers?',
        a: 'Yes! For 5–8 guests I arrange a comfortable 9-seat Mercedes-Benz minivan so your entire group travels together.',
      },
    ],
    ctaTitle: 'Reserve your Funchal Cruise Port private excursion',
    ctaSubtitle: 'Send your ship name, port date, docking hours, and group size via WhatsApp or Telegram for quick confirmation.',
    whatsappText: "Hi Alex! We're arriving at Funchal Cruise Port and want to book a private shore excursion.",
  },

  'private-driver': {
    slug: 'private-driver',
    navTitle: 'Private Driver-Guide & Transfers',
    cardTag: 'Driver-Guide · 1–8 Guests',
    cardSummary: 'Explore Madeira without renting a car: private driver-guide for full-day custom routes, mountain logistics, and FNC airport pickup.',
    seoTitle: 'Hire a Private Driver-Guide in Madeira — Explore Without Renting a Car',
    seoDescription: 'Hire a local private driver-guide in Madeira for 1–8 guests. Skip steep mountain roads and parking stress: custom 8h island days from €350 per vehicle, plus FNC airport pickup.',
    breadcrumbPage: 'Private Driver-Guide',
    heroEyebrow: 'Madeira · Private Driver-Guide & Custom Transport',
    heroTitle: 'Hire a Private Driver-Guide in Madeira — See the Island Without Renting a Car',
    heroSubtitle: 'Madeira’s mountain switchbacks, steep hills, and tight parking can turn driving into a full-time job. Hire a local driver-guide with a comfortable car or 9-seat Mercedes minivan and enjoy every viewpoint completely stress-free.',
    heroImage: IMAGES.driver,
    heroImageAlt: 'Scenic coastal cliffs of Madeira on a private driver-guided day tour',
    primaryCta: 'Check driver availability →',
    secondaryCta: 'Compare with Car Rental guide',
    secondaryHref: '/car-rental',
    highlights: [
      { value: 'Zero driving stress', label: 'No steep clutch starts, narrow tunnels, or parking hunts' },
      { value: 'Driver + Local Guide', label: 'Route planning, weather radar, local restaurants & stories' },
      { value: 'Car or 9-seat Van', label: 'Nissan Qashqai (1–4) or Mercedes minivan (5–8 guests)' },
      { value: 'Hotel or FNC pickup', label: 'Door-to-door pickup anywhere around Funchal & airport' },
    ],
    optionsTitle: 'Private driver-guide formats',
    optionsSubtitle: 'Transparent flat pricing per vehicle — fuel, local route planning, and live weather adjustments included.',
    options: [
      {
        title: 'Full-Day Private Driver-Guide (1–4 guests)',
        meta: '8 hours · Comfortable SUV · Fuel included',
        price: '€350',
        summary: 'Your own custom itinerary across West, East, North, or South Madeira — or let me build the sunniest route for the day using live webcams.',
        bullets: [
          'Door-to-door pickup from your hotel, villa, or FNC airport',
          'Flexible stops, photo breaks, and authentic lunch recommendations',
          'English, Ukrainian & Russian speaking local driver-guide',
        ],
      },
      {
        title: 'Group Minivan Driver-Guide (5–8 guests) / Multi-Day',
        meta: '8 hours or 2–4 day packages · 9-seat Mercedes',
        price: 'Custom quote',
        summary: 'Ideal for families, friend groups, or multi-day trips covering the entire island without renting multiple cars.',
        bullets: [
          'Spacious 9-seat Mercedes-Benz minivan with luggage space',
          'Combined FNC airport pickup + sightseeing day on arrival/departure',
          'Optional 4K drone filming add-on available any day',
        ],
      },
    ],
    whyTitle: 'Driver-guide vs. renting a car in Madeira',
    whyPoints: [
      { title: 'Everyone enjoys the views', text: 'When you drive Madeira’s steep hairpin roads, the driver misses half the scenery. With a private driver-guide, everyone relaxes.' },
      { title: 'Real-time weather routing', text: 'Instead of driving 1 hour into fog, we monitor live webcams across the island and visit sunny coasts or clear peaks at the right hour.' },
      { title: 'Effortless point-to-point hikes & stops', text: 'Want to walk a scenic levada or trail without looping back to a parked car? Drop-off and pickup logistics are handled cleanly.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Plan your Madeira days',
      title: 'See Madeira live weather & trip planner',
      text: 'Explore our interactive Madeira trip planner to pick the spots you want your private driver-guide to include.',
      href: '/trip-plan',
      cta: 'Open Madeira trip planner →',
    },
    faqTitle: 'Hiring a private driver in Madeira FAQ',
    faqs: [
      {
        q: 'What is the difference between a private driver and a driver-guide?',
        a: 'A standard taxi driver only takes you from A to B. As a local driver-guide, I actively plan your route around live weather and light, share local insights, recommend authentic Madeiran restaurants, and adapt stops to your pace.',
      },
      {
        q: 'Can we book a private driver-guide for 2 or 3 days?',
        a: 'Yes! Many guests book 2 days (West Madeira + East & Mountains) to see the entire island comfortably without ever needing to rent a car.',
      },
      {
        q: 'Do you pick up from Madeira Airport (FNC) with luggage?',
        a: 'Yes, we can combine airport pickup or drop-off with a scenic sightseeing route so you do not waste your arrival or departure day.',
      },
    ],
    ctaTitle: 'Book your private driver-guide in Madeira',
    ctaSubtitle: 'Tell Alex your dates, group size, and pickup location on WhatsApp or Telegram — reply within a few hours.',
    whatsappText: "Hi Alex! I'd like to hire a private driver-guide in Madeira.",
  },
};

const UK_SUBPAGES: Record<GuideSubpageSlug, GuideSubpageCopy> = {
  'sunrise-tour': {
    slug: 'sunrise-tour',
    navTitle: 'Світанок на Піку-ду-Аріейру',
    cardTag: 'Світанок · 1818 м',
    cardSummary: 'Приватний ранковий виїзд із перевіркою інверсії хмар за живими камерами, оглядові без натовпів і опція 4K дрону.',
    seoTitle: 'Світанок на Піку-ду-Аріейру з приватним гідом — екскурсія на Мадейрі',
    seoDescription: 'Індивідуальна екскурсія на світанок на Піку-ду-Аріейру (Мадейра): перевірка хмар за живими вебкамерами, трансфер із готелю, гори + схід острова, опція 4K дрону. 1–8 гостей.',
    breadcrumbPage: 'Світанок на Піку-ду-Аріейру',
    heroEyebrow: 'Мадейра · Приватний світанок у горах',
    heroTitle: 'Світанок на Піку-ду-Аріейру з приватним гідом — під живу інверсію хмар',
    heroSubtitle: 'Без переповнених шатлів о 5 ранку і поїздок наосліп у туман. Перед виїздом перевіряємо живу вебкамеру Піку-ду-Аріейру, забираємо вас із готелю й після світанку продовжуємо день найкрасивішими гірськими точками.',
    heroImage: IMAGES.sunrise,
    heroImageAlt: 'Світанок над морем хмар на Піку-ду-Аріейру на Мадейрі',
    primaryCta: 'Перевірити дати світанку →',
    secondaryCta: 'Жива камера Піку-ду-Аріейру',
    secondaryHref: '/cameras/pico-do-arieiro',
    highlights: [
      { value: '1818 м', label: 'Приїжджаємо на хребет до основних груп і автобусів' },
      { value: 'Жива перевірка хмар', label: 'Дивимось вебкамери й інверсію перед самим виїздом' },
      { value: '€350 / €450', label: 'Весь приватний день (8 год) за авто · опція 4K дрону' },
      { value: '1–8 гостей', label: 'Авто або 9-місний мінівен Mercedes · зустріч у готелі' },
    ],
    optionsTitle: 'Як проходить приватний день зі світанком',
    optionsSubtitle: 'Жодного поспіху за графіком автобуса — ми гнучко будуємо маршрут під погоду й світло.',
    options: [
      {
        title: 'Світанок + Гірські хребти та Схід (8 год)',
        meta: 'Приватне авто · 1–4 гостя',
        price: '€350',
        summary: 'Ранній виїзд із Фуншала, світанок на Піку-ду-Аріейру (або Біка-да-Кана, якщо там чистіше), далі Балкоеш, Рібейру-Фріу, Сантана або мис Сан-Лоренсу.',
        bullets: [
          'Зустріч біля готелю за ~1.5 год до світанку',
          'План Б у реальному часі, якщо вершину затягнуло туманом',
          'Спокійна зупинка на каву та перевірений місцевий ресторан',
        ],
      },
      {
        title: 'Світанок + 4K зйомка з дрону',
        meta: '8 годин · Приватний день + DJI Mini 4 Pro',
        price: '€450',
        summary: 'Увесь маршрут приватного світанку плюс кінематографічні 4K-кадри з дрону над хмарами та в долинах, із передачею сирих файлів наступного дня.',
        bullets: [
          'Легальні й безпечні польоти в дозволених локаціях',
          'Підказки по природному руху без незручного позування',
          'Усі сирі 4K-відео та фото вже за 24 години',
        ],
      },
    ],
    whyTitle: 'Чому краще їхати на світанок із приватним гідом, а не самому?',
    whyPoints: [
      { title: 'Жодного стресу з парковкою о 5 ранку', text: 'Верхня парковка на Піку-ду-Аріейру заповнюється ще до світанку. Я привожу вас вчасно прямо до оглядових точок.' },
      { title: 'Миттєвий план Б, якщо гори в хмарах', text: 'За живими вебкамерами острова ми одразу бачимо видимість і за потреби переносимо світанок на Біка-да-Кана, Сан-Лоренсу чи чорний пляж Сейшал.' },
      { title: 'Без нічних гірських серпантинів за кермом', text: 'Ви відпочиваєте в салоні, поки місцевий водій-гід спокійно веде авто крутими підйомами й туманом.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Жива перевірка гір',
      title: 'Подивитись камеру Піку-ду-Аріейру прямо зараз',
      text: 'Перевірте поточну хмарність, вітер і прогноз світанку на нашому живому радарі Піку-ду-Аріейру.',
      href: '/cameras/pico-do-arieiro',
      cta: 'Відкрити камеру Піку →',
    },
    faqTitle: 'Часті питання про світанок на Піку-ду-Аріейру',
    faqs: [
      {
        q: 'О котрій виїзд на світанок на Піку-ду-Аріейру?',
        a: 'Зазвичай за 60–90 хвилин до офіційного світанку (орієнтовно 05:30–06:30 залежно від сезону та вашого готелю), щоб встигнути на перші барви перед сходом сонця.',
      },
      {
        q: 'Що робити, якщо на вершині буде густий туман або дощ?',
        a: 'Ми дивимось живі вебкамери ввечері та перед виїздом. Якщо на Піку нульова видимість, обираємо чисту альтернативну локацію для світанку або переносимо день за домовленістю.',
      },
      {
        q: 'Чи можна поєднати світанок із лісом Фанал або Східною Мадейрою?',
        a: 'Так, 8-годинний приватний день ідеально поєднує світанок на Піку-ду-Аріейру зі Сходом (Балкоеш, Порту-да-Круш, Сан-Лоренсу) або з поїздкою на північ/захід.',
      },
    ],
    ctaTitle: 'Забронюйте приватний світанок на Піку-ду-Аріейру',
    ctaSubtitle: 'Напишіть Алексу у WhatsApp або Telegram ваші дати й готель — разом підберемо найкращий ранок за погодою.',
    whatsappText: 'Привіт, Алексе! Цікавить приватна екскурсія на світанок на Піку-ду-Аріейру.',
  },

  'cruise-excursions': {
    slug: 'cruise-excursions',
    navTitle: 'Екскурсії з круїзного порту Фуншала',
    cardTag: 'Круїзний порт · Зустріч біля пірса',
    cardSummary: 'Приватні берегові екскурсії прямо від круїзного термінала Фуншала з гарантією вчасного повернення на лайнер.',
    seoTitle: 'Екскурсії на Мадейрі з круїзного порту Фуншала — приватний гід',
    seoDescription: 'Індивідуальні екскурсії з круїзного порту Фуншала (Мадейра): зустріч біля термінала, гарантія повернення на лайнер, Захід або Схід острова, 1–8 гостей від €350 за авто.',
    breadcrumbPage: 'Екскурсії з круїзного порту',
    heroEyebrow: 'Мадейра · Берегові екскурсії з порту Фуншала',
    heroTitle: 'Приватні екскурсії з круїзного порту Фуншала — з гарантією повернення на лайнер',
    heroSubtitle: 'Виходьте з круїзного лайнера на пірсі Понтінья одразу у приватне авто або мінівен Mercedes. Побачте найкрасивіші скелі, ліс Фанал, басейни Порту-Моніш або гори у власному темпі — без черг корабельних автобусів.',
    heroImage: IMAGES.cruise,
    heroImageAlt: 'Природні лавові басейни Порту-Моніш під час екскурсії з круїзного порту Мадейри',
    primaryCta: 'Забронювати зустріч у порту →',
    secondaryCta: 'Жива камера порту Фуншала',
    secondaryHref: '/cameras/funchal-pontinha',
    highlights: [
      { value: 'Зустріч біля пірса', label: 'Забираю прямо біля виходу з круїзного термінала' },
      { value: 'Запас до відплиття', label: 'Повернення в порт мінімум за 60 хв до посадки' },
      { value: 'Ціна за все авто', label: 'Для 3–8 гостей часто вигідніше за корабельні автобуси' },
      { value: 'Маршрут під погоду', label: 'Їдемо туди, де реально сонячно за живими камерами' },
    ],
    optionsTitle: 'Популярні маршрути з круїзного порту Фуншала',
    optionsSubtitle: 'Кожен маршрут точно прив’язаний до часу стоянки вашого лайнера.',
    options: [
      {
        title: 'Найкраще на Заході Мадейри (повний день стоянки)',
        meta: '7–8 годин · Для стоянок 08:00–17:00+',
        price: '€350',
        summary: 'Камара-ді-Лобуш, скляний балкон Кабу-Жиран, лавровий ліс Фанал, чорний пляж Сейшал і лавові басейни Порту-Моніш.',
        bullets: [
          'Подача авто прямо до виходу з порту Фуншала',
          'Повернення до лайнера з гарантованим запасом 60+ хв',
          'Опція 4K-зйомки з дрону (€450 за все авто)',
        ],
      },
      {
        title: 'Вершини, Сантана та Східне узбережжя (6–8 год)',
        meta: '6–8 годин · Гнучко під відплиття лайнера',
        price: '€350',
        summary: 'Піку-ду-Аріейру над хмарами, Рібейру-Фріу, традиційні будиночки Сантани та вулканічний мис Понта-де-Сан-Лоренсу.',
        bullets: [
          'Коригування під реальну видимість у горах перед виїздом',
          'Смачний автентичний обід без туристичних пасток',
          '9-місний мінівен Mercedes для компаній 5–8 гостей',
        ],
      },
    ],
    whyTitle: 'Чому пасажири круїзів обирають приватного гіда замість автобуса з лайнера',
    whyPoints: [
      { title: 'Вигідніше для сім’ї або компанії', text: 'Групові екскурсії на лайнері коштують €80–€120 з людини. Для 3–4 гостей приватне авто за €350 коштує стільки ж або дешевше — але без натовпу.' },
      { title: 'Без очікування 50 туристів', text: 'Кожна година стоянки в порту цінна: замість черг і сувенірних крамниць ви бачите справжню Мадейру.' },
      { title: 'Чіткий контроль часу лайнера', text: 'Надішліть назву судна й час стоянки — я відстежую швартування в порту Понтінья і гарантую спокійне повернення.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Порт Фуншала наживо',
      title: 'Дивитись живу камеру круїзного порту Фуншала',
      text: 'Перевірте погоду в бухті Фуншала та круїзні лайнери на пірсі Понтінья просто зараз.',
      href: '/cameras/funchal-pontinha',
      cta: 'Відкрити камеру порту →',
    },
    faqTitle: 'Часті питання про екскурсії з круїзного порту',
    faqs: [
      {
        q: 'Де саме відбувається зустріч із гідом у порту Фуншала?',
        a: 'Я зустрічаю вас безпосередньо біля виходу з круїзного термінала (пірс Понтінья) у погоджений час виходу з лайнера.',
      },
      {
        q: 'Чи точно ми встигнемо повернутися на корабель до відплиття?',
        a: 'Так. Увесь маршрут планується з мінімальним запасом 60 хвилин до часу «all-aboard» вашого судна.',
      },
      {
        q: 'Чи можна замовити екскурсію для компанії 5–8 пасажирів із круїзу?',
        a: 'Так, для 5–8 гостей я організовую комфортний 9-місний мінівен Mercedes-Benz, щоб уся компанія їхала разом.',
      },
    ],
    ctaTitle: 'Забронюйте приватну екскурсію з порту Фуншала',
    ctaSubtitle: 'Напишіть у WhatsApp або Telegram назву лайнера, дату стоянки та кількість гостей — швидко підтверджу маршрут.',
    whatsappText: 'Привіт, Алексе! Прибуваємо в круїзний порт Фуншала і хочемо замовити приватну екскурсію.',
  },

  'private-driver': {
    slug: 'private-driver',
    navTitle: 'Приватний водій-гід на Мадейрі',
    cardTag: 'Водій-гід · 1–8 гостей',
    cardSummary: 'Подорож Мадейрою без оренди авто: приватний водій-гід на авто або мінівені, адаптація під погоду й трансфер із аеропорту FNC.',
    seoTitle: 'Приватний водій-гід на Мадейрі — поїздки островом без оренди авто',
    seoDescription: 'Замовте приватного водія-гіда на Мадейрі для 1–8 гостей. Без стресу гірських серпантинів і парковок: 8-годинні маршрути від €350 за авто + зустріч в аеропорту FNC.',
    breadcrumbPage: 'Приватний водій-гід',
    heroEyebrow: 'Мадейра · Приватний водій-гід і трансфер',
    heroTitle: 'Приватний водій-гід на Мадейрі — весь острів без оренди авто та стресу доріг',
    heroSubtitle: 'Круті гірські підйоми, вузькі серпантини та пошук парковок на Мадейрі забирають сили й увагу. З місцевим водієм-гідом на комфортному авто або 9-місному мінівені Mercedes ви просто насолоджуєтесь островом.',
    heroImage: IMAGES.driver,
    heroImageAlt: 'Мальовничі скелі Мадейри під час поїздки з приватним водієм-гідом',
    primaryCta: 'Перевірити вільні дати →',
    secondaryCta: 'Порівняти з орендою авто',
    secondaryHref: '/car-rental',
    highlights: [
      { value: 'Без серпантинів', label: 'Жодного стресу крутих підйомів, тунелів і парковок' },
      { value: 'Водій + місцевий гід', label: 'Жива погода, найкращі точки, ресторани та історії' },
      { value: 'Авто або мінівен', label: 'Nissan Qashqai (1–4) або мінівен Mercedes (5–8 гостей)' },
      { value: 'Готель або аеропорт FNC', label: 'Зустріч біля готелю, вілли чи в аеропорту Фуншала' },
    ],
    optionsTitle: 'Формати поїздок із приватним водієм-гідом',
    optionsSubtitle: 'Прозора ціна за весь автомобіль — пальне, планування маршруту та корекція під погоду вже включені.',
    options: [
      {
        title: 'Повний день із водієм-гідом (1–4 гостя)',
        meta: '8 годин · Комфортний кросовер · Пальне включено',
        price: '€350',
        summary: 'Ваш індивідуальний маршрут Заходом, Сходом, Північчю чи Півднем Мадейри — або довірте мені зібрати найсонячніший день за живими камерами.',
        bullets: [
          'Зустріч у готелі, апартаментах або аеропорту FNC',
          'Зупинки у вашому темпі та перевірені місцеві ресторани',
          'Спілкування українською, англійською або російською',
        ],
      },
      {
        title: 'Мінівен із водієм-гідом (5–8 гостей) / Кілька днів',
        meta: '8 годин або 2–4 дні · 9-місний Mercedes',
        price: 'За запитом',
        summary: 'Ідеально для сімей, компаній друзів або 2–3-денної програми по всьому острову без потреби орендувати два авто.',
        bullets: [
          'Просторий 9-місний Mercedes-Benz із місцем для багажу',
          'Можна поєднати трансфер із аеропорту FNC з першим маршрутом',
          'За бажанням додаємо 4K-зйомку з дрону в будь-який день',
        ],
      },
    ],
    whyTitle: 'Приватний водій-гід чи оренда авто на Мадейрі?',
    whyPoints: [
      { title: 'Усі пасажири дивляться на краєвиди', text: 'На гірських серпантинах Мадейри водій змушений дивитися лише на дорогу. Із приватним водієм-гідом відпочиває кожен.' },
      { title: 'Маршрут під реальну погоду', text: 'Замість того щоб годину їхати в суцільний туман, ми звіряємося з живими вебкамерами й їдемо туди, де сонце та чисте небо.' },
      { title: 'Зручно для левад і лінійних маршрутів', text: 'Хочете пройти красиву леваду чи стежку без повернення до припаркованої машини? Завезу на старт і заберу на фініші.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Сплануйте поїздку',
      title: 'Відкрити інтерактивний планувальник маршруту Мадейрою',
      text: 'Оберіть локації, які мрієте побачити, і надішліть мені — я зберу комфортний день із водієм-гідом.',
      href: '/trip-plan',
      cta: 'Відкрити планувальник →',
    },
    faqTitle: 'Питання про приватного водія-гіда на Мадейрі',
    faqs: [
      {
        q: 'Чим приватний водій-гід відрізняється від звичайного таксі?',
        a: 'Таксі просто везе з точки А в точку Б. Приватний водій-гід планує день під живу погоду та світло, показує нетуристичні ракурси, рекомендує справжню мадерійську кухню та повністю підлаштовується під ваш темп.',
      },
      {
        q: 'Чи можна замовити водія-гіда на 2 або 3 дні?',
        a: 'Так! Найпопулярніший варіант — 2 дні (Західна Мадейра + Схід і гори), щоб комфортно побачити весь острів без оренди авто.',
      },
      {
        q: 'Чи забираєте з аеропорту Мадейри (FNC) з валізами?',
        a: 'Так, можна поєднати зустріч або виїзд в аеропорт FNC із мальовничою поїздкою островом, щоб не втрачати день прильоту чи вильоту.',
      },
    ],
    ctaTitle: 'Замовте приватного водія-гіда на Мадейрі',
    ctaSubtitle: 'Напишіть Алексу у WhatsApp або Telegram ваші дати, кількість гостей і готель — відповім протягом кількох годин.',
    whatsappText: 'Привіт, Алексе! Цікавить приватний водій-гід на Мадейрі.',
  },
};

function localizeQuick(
  base: Record<GuideSubpageSlug, GuideSubpageCopy>,
  overrides: Record<GuideSubpageSlug, Partial<GuideSubpageCopy>>,
): Record<GuideSubpageSlug, GuideSubpageCopy> {
  return {
    'sunrise-tour': { ...base['sunrise-tour'], ...overrides['sunrise-tour'] },
    'cruise-excursions': { ...base['cruise-excursions'], ...overrides['cruise-excursions'] },
    'private-driver': { ...base['private-driver'], ...overrides['private-driver'] },
  };
}

export const privateGuideSubpages: Record<Locale, Record<GuideSubpageSlug, GuideSubpageCopy>> = {
  en: EN_SUBPAGES,
  uk: UK_SUBPAGES,
  pt: localizeQuick(EN_SUBPAGES, {
    'sunrise-tour': {
      navTitle: 'Nascer do Sol no Pico do Arieiro',
      cardTag: 'Nascer do Sol · 1.818 m',
      cardSummary: 'Saída privada antes do amanhecer com verificação em direto nas webcams, miradouros sem multidões e drone 4K opcional.',
      seoTitle: 'Tour Privado Nascer do Sol Pico do Arieiro — Guia Privado Madeira',
      seoDescription: 'Tour privado ao nascer do sol no Pico do Arieiro com verificação de nuvens em direto, recolha no hotel e filmagem drone 4K opcional. Até 8 pessoas.',
      breadcrumbPage: 'Nascer do Sol Pico do Arieiro',
      heroEyebrow: 'Madeira · Tour Privado ao Nascer do Sol',
      heroTitle: 'Tour Privado ao Nascer do Sol no Pico do Arieiro — no melhor momento',
      primaryCta: 'Ver datas para o nascer do sol →',
      whatsappText: 'Olá Alex! Tenho interesse num tour privado ao nascer do sol no Pico do Arieiro.',
    },
    'cruise-excursions': {
      navTitle: 'Excursões do Porto de Cruzeiros do Funchal',
      cardTag: 'Porto de Cruzeiros · Recolha no Cais',
      cardSummary: 'Excursões privadas diretamente do terminal de cruzeiros do Funchal com regresso garantido ao navio.',
      seoTitle: 'Excursões Privadas do Porto de Cruzeiros do Funchal — Guia na Madeira',
      seoDescription: 'Excursões privadas na Madeira com recolha no Porto de Cruzeiros do Funchal (Cais da Pontinha), regresso garantido ao navio e rotas personalizadas. 1–8 pessoas.',
      breadcrumbPage: 'Excursões Porto de Cruzeiros',
      heroEyebrow: 'Madeira · Excursões Porto de Cruzeiros do Funchal',
      heroTitle: 'Excursões Privadas do Porto de Cruzeiros do Funchal — Regresso Garantido',
      primaryCta: 'Reservar recolha no porto →',
      whatsappText: 'Olá Alex! Chegamos ao Porto de Cruzeiros do Funchal e queremos reservar uma excursão privada.',
    },
    'private-driver': {
      navTitle: 'Motorista-Guia Privado na Madeira',
      cardTag: 'Motorista-Guia · 1–8 Pessoas',
      cardSummary: 'Explore a Madeira sem alugar carro: motorista-guia privado para rotas de dia inteiro e recolha no aeroporto FNC.',
      seoTitle: 'Motorista-Guia Privado na Madeira — Passeios Sem Alugar Carro',
      seoDescription: 'Contrate um motorista-guia privado na Madeira (1–8 pessoas). Rotas de 8h desde €350 por viatura sem stress nas estradas de montanha, mais recolha no aeroporto FNC.',
      breadcrumbPage: 'Motorista-Guia Privado',
      heroEyebrow: 'Madeira · Motorista-Guia Privado',
      heroTitle: 'Motorista-Guia Privado na Madeira — Conheça a Ilha Sem Alugar Carro',
      primaryCta: 'Verificar disponibilidade →',
      whatsappText: 'Olá Alex! Gostaria de contratar um motorista-guia privado na Madeira.',
    },
  }),
  de: localizeQuick(EN_SUBPAGES, {
    'sunrise-tour': {
      navTitle: 'Pico do Arieiro Sonnenaufgangstour',
      cardTag: 'Sonnenaufgang · 1.818 m',
      cardSummary: 'Private Abfahrt vor Morgengrauen mit Live-Webcam-Check, ruhigen Aussichtspunkten und optionaler 4K-Drohne.',
      seoTitle: 'Private Pico do Arieiro Sonnenaufgangstour auf Madeira — Privatguide',
      seoDescription: 'Private Sonnenaufgangstour zum Pico do Arieiro auf Madeira mit Live-Wolken-Check, Hotelabholung und optionalem 4K-Drohnenfilm. Bis 8 Gäste.',
      breadcrumbPage: 'Sonnenaufgang Pico do Arieiro',
      heroEyebrow: 'Madeira · Private Sonnenaufgangstour',
      heroTitle: 'Private Pico do Arieiro Sonnenaufgangstour — abgestimmt auf Live-Webcams',
      primaryCta: 'Sonnenaufgang-Termine prüfen →',
      whatsappText: 'Hi Alex! Ich interessiere mich für eine private Sonnenaufgangstour zum Pico do Arieiro.',
    },
    'cruise-excursions': {
      navTitle: 'Landausflüge ab Kreuzfahrthafen Funchal',
      cardTag: 'Kreuzfahrthafen · Abholung am Pier',
      cardSummary: 'Private Landausflüge direkt ab dem Kreuzfahrtterminal Funchal mit pünktlicher Zurück-zum-Schiff-Garantie.',
      seoTitle: 'Private Landausflüge ab Kreuzfahrthafen Funchal — Privatguide Madeira',
      seoDescription: 'Private Madeira-Landausflüge direkt ab dem Kreuzfahrthafen Funchal: Abholung am Terminal, sichere Rückkehr zum Schiff, West- oder Osttour ab €350 pro Fahrzeug.',
      breadcrumbPage: 'Kreuzfahrt-Landausflüge',
      heroEyebrow: 'Madeira · Landausflüge ab Kreuzfahrthafen Funchal',
      heroTitle: 'Private Landausflüge ab Kreuzfahrthafen Funchal — pünktlich zurück am Schiff',
      primaryCta: 'Hafenabholung anfragen →',
      whatsappText: 'Hi Alex! Wir legen am Kreuzfahrthafen Funchal an und suchen einen privaten Landausflug.',
    },
    'private-driver': {
      navTitle: 'Privater Fahrer-Guide auf Madeira',
      cardTag: 'Fahrer-Guide · 1–8 Gäste',
      cardSummary: 'Madeira ohne Mietwagen entdecken: privater Fahrer-Guide für individuelle Tagestouren und Flughafentransfer FNC.',
      seoTitle: 'Privater Fahrer-Guide auf Madeira — Insel erkunden ohne Mietwagen',
      seoDescription: 'Privaten Fahrer-Guide auf Madeira buchen (1–8 Gäste): entspannte 8-Std.-Inseltouren ab €350 pro Fahrzeug ohne steile Bergstraßen selbst zu fahren.',
      breadcrumbPage: 'Privater Fahrer-Guide',
      heroEyebrow: 'Madeira · Privater Fahrer-Guide',
      heroTitle: 'Privater Fahrer-Guide auf Madeira — stressfrei ohne Mietwagen reisen',
      primaryCta: 'Verfügbarkeit prüfen →',
      whatsappText: 'Hi Alex! Ich möchte einen privaten Fahrer-Guide auf Madeira buchen.',
    },
  }),
  fr: localizeQuick(EN_SUBPAGES, {
    'sunrise-tour': {
      navTitle: 'Lever du Soleil au Pico do Arieiro',
      cardTag: 'Lever du soleil · 1 818 m',
      cardSummary: 'Départ privé avant l’aube synchronisé avec les webcams en direct, points de vue calmes et drone 4K en option.',
      seoTitle: 'Excursion Privée Lever du Soleil Pico do Arieiro — Guide Privé Madère',
      seoDescription: 'Excursion privée au lever du soleil au Pico do Arieiro à Madère avec vérification météo en direct, prise en charge hôtel et drone 4K en option. 1–8 personnes.',
      breadcrumbPage: 'Lever du soleil Pico do Arieiro',
      heroEyebrow: 'Madère · Lever du Soleil Privé en Montagne',
      heroTitle: 'Lever du Soleil Privé au Pico do Arieiro — guidé par les webcams en direct',
      primaryCta: 'Vérifier les dates →',
      whatsappText: 'Bonjour Alex ! Je suis intéressé(e) par une excursion privée au lever du soleil au Pico do Arieiro.',
    },
    'cruise-excursions': {
      navTitle: 'Excursions Port de Croisière Funchal',
      cardTag: 'Port de Croisière · Accueil au Quai',
      cardSummary: 'Excursions privées au départ du terminal de croisière de Funchal avec retour garanti avant l’embarquement.',
      seoTitle: 'Excursions Privées Port de Croisière Funchal — Guide Privé Madère',
      seoDescription: 'Excursions privées à Madère depuis le port de croisière de Funchal : accueil au quai, retour garanti au navire, routes Ouest ou Est dès €350 par véhicule.',
      breadcrumbPage: 'Excursions Croisière Funchal',
      heroEyebrow: 'Madère · Excursions Port de Croisière de Funchal',
      heroTitle: 'Excursions Privées depuis le Port de Croisière de Funchal — Retour Garanti',
      primaryCta: 'Réserver au port →',
      whatsappText: 'Bonjour Alex ! Nous faisons escale au port de croisière de Funchal et cherchons une excursion privée.',
    },
    'private-driver': {
      navTitle: 'Chauffeur-Guide Privé à Madère',
      cardTag: 'Chauffeur-Guide · 1–8 Personnes',
      cardSummary: 'Découvrez Madère sans louer de voiture : chauffeur-guide privé pour vos journées sur mesure et transferts aéroport FNC.',
      seoTitle: 'Chauffeur-Guide Privé à Madère — Visiter l’Île Sans Louer de Voiture',
      seoDescription: 'Réservez un chauffeur-guide privé à Madère (1–8 personnes) : journées de 8 h dès €350 par véhicule sans stress des routes de montagne, plus transfert aéroport FNC.',
      breadcrumbPage: 'Chauffeur-Guide Privé',
      heroEyebrow: 'Madère · Chauffeur-Guide Privé',
      heroTitle: 'Chauffeur-Guide Privé à Madère — Explorez l’Île Sans Louer de Voiture',
      primaryCta: 'Vérifier la disponibilité →',
      whatsappText: 'Bonjour Alex ! Je souhaite réserver un chauffeur-guide privé à Madère.',
    },
  }),
  es: localizeQuick(EN_SUBPAGES, {
    'sunrise-tour': {
      navTitle: 'Amanecer en Pico do Arieiro',
      cardTag: 'Amanecer · 1.818 m',
      cardSummary: 'Salida privada antes del alba con comprobación de nubes en directo, miradores tranquilos y dron 4K opcional.',
      seoTitle: 'Tour Privado Amanecer en Pico do Arieiro — Guía Privado Madeira',
      seoDescription: 'Tour privado al amanecer en Pico do Arieiro (Madeira) con control de webcams en directo, recogida en hotel y dron 4K opcional. Hasta 8 personas.',
      breadcrumbPage: 'Amanecer Pico do Arieiro',
      heroEyebrow: 'Madeira · Tour Privado al Amanecer',
      heroTitle: 'Tour Privado al Amanecer en Pico do Arieiro — guiado por webcams en vivo',
      primaryCta: 'Consultar fechas →',
      whatsappText: '¡Hola Alex! Me interesa un tour privado al amanecer en Pico do Arieiro.',
    },
    'cruise-excursions': {
      navTitle: 'Excursiones Puerto de Cruceros Funchal',
      cardTag: 'Puerto de Cruceros · Recogida en Muelle',
      cardSummary: 'Excursiones privadas desde la terminal de cruceros de Funchal con regreso garantizado al barco.',
      seoTitle: 'Excursiones Privadas desde el Puerto de Cruceros de Funchal — Madeira',
      seoDescription: 'Excursiones privadas en Madeira desde el puerto de cruceros de Funchal: recogida en el muelle, regreso garantizado al barco y rutas Oeste o Este desde €350 por vehículo.',
      breadcrumbPage: 'Excursiones Cruceros Funchal',
      heroEyebrow: 'Madeira · Excursiones Puerto de Cruceros Funchal',
      heroTitle: 'Excursiones Privadas desde el Puerto de Cruceros de Funchal — Regreso Garantizado',
      primaryCta: 'Reservar recogida en puerto →',
      whatsappText: '¡Hola Alex! Llegamos en crucero al puerto de Funchal y queremos reservar una excursión privada.',
    },
    'private-driver': {
      navTitle: 'Conductor-Guía Privado en Madeira',
      cardTag: 'Conductor-Guía · 1–8 Personas',
      cardSummary: 'Explora Madeira sin alquilar coche: conductor-guía privado para rutas a medida y traslados al aeropuerto FNC.',
      seoTitle: 'Conductor-Guía Privado en Madeira — Recorre la Isla Sin Alquilar Coche',
      seoDescription: 'Contrata un conductor-guía privado en Madeira (1–8 personas): rutas de 8 h desde €350 por vehículo sin estrés en carreteras de montaña y recogida en el aeropuerto FNC.',
      breadcrumbPage: 'Conductor-Guía Privado',
      heroEyebrow: 'Madeira · Conductor-Guía Privado',
      heroTitle: 'Conductor-Guía Privado en Madeira — Disfruta la Isla Sin Alquilar Coche',
      primaryCta: 'Consultar disponibilidad →',
      whatsappText: '¡Hola Alex! Me gustaría contratar un conductor-guía privado en Madeira.',
    },
  }),
  pl: localizeQuick(EN_SUBPAGES, {
    'sunrise-tour': {
      navTitle: 'Wschód Słońca na Pico do Arieiro',
      cardTag: 'Wschód słońca · 1818 m',
      cardSummary: 'Prywatny wyjazd przed świtem ze sprawdzeniem chmur na kamerach na żywo, spokojne punkty i opcjonalny dron 4K.',
      seoTitle: 'Prywatna Wycieczka Wschód Słońca Pico do Arieiro — Przewodnik Madera',
      seoDescription: 'Prywatna wycieczka na wschód słońca na Pico do Arieiro (Madera): kamery na żywo, odbiór z hotelu, górskie punkty widokowe i opcjonalny dron 4K. 1–8 osób.',
      breadcrumbPage: 'Wschód słońca Pico do Arieiro',
      heroEyebrow: 'Madera · Prywatny Wschód Słońca w Górach',
      heroTitle: 'Prywatny Wschód Słońca na Pico do Arieiro — według kamer na żywo',
      primaryCta: 'Sprawdź wolne terminy →',
      whatsappText: 'Cześć Alex! Interesuje mnie prywatna wycieczka na wschód słońca na Pico do Arieiro.',
    },
    'cruise-excursions': {
      navTitle: 'Wycieczki z Portu Wycieczkowego Funchal',
      cardTag: 'Port Wycieczkowy · Odbiór przy Nabrzeżu',
      cardSummary: 'Prywatne wycieczki prosto z terminalu statków wycieczkowych w Funchal z gwarancją powrotu na statek.',
      seoTitle: 'Prywatne Wycieczki z Portu Wycieczkowego w Funchal — Przewodnik Madera',
      seoDescription: 'Prywatne wycieczki na Maderze z portu wycieczkowego Funchal: odbiór przy terminalu, gwarancja powrotu na statek, Zachód lub Wschód wyspy od €350 za auto.',
      breadcrumbPage: 'Wycieczki z portu Funchal',
      heroEyebrow: 'Madera · Wycieczki z Portu Wycieczkowego Funchal',
      heroTitle: 'Prywatne Wycieczki z Portu w Funchal — Gwarancja Powrotu na Statek',
      primaryCta: 'Zarezerwuj odbiór z portu →',
      whatsappText: 'Cześć Alex! Przypływamy statkiem do portu w Funchal i chcemy zarezerwować prywatną wycieczkę.',
    },
    'private-driver': {
      navTitle: 'Prywatny Kierowca-Przewodnik na Maderze',
      cardTag: 'Kierowca-Przewodnik · 1–8 Osób',
      cardSummary: 'Zwiedzaj Maderę bez wynajmu auta: prywatny kierowca-przewodnik na całodniowe trasy i transfer z lotniska FNC.',
      seoTitle: 'Prywatny Kierowca-Przewodnik na Maderze — Zwiedzanie Bez Wynajmu Auta',
      seoDescription: 'Wynajmij prywatnego kierowcę-przewodnika na Maderze (1–8 osób): całodniowe trasy 8 godz. od €350 za pojazd bez stresu górskich serpentyn + odbiór z lotniska FNC.',
      breadcrumbPage: 'Prywatny Kierowca-Przewodnik',
      heroEyebrow: 'Madera · Prywatny Kierowca-Przewodnik',
      heroTitle: 'Prywatny Kierowca-Przewodnik na Maderze — Wyspa Bez Stresu za Kierownicą',
      primaryCta: 'Sprawdź dostępność →',
      whatsappText: 'Cześć Alex! Chcę zarezerwować prywatnego kierowcę-przewodnika na Maderze.',
    },
  }),
  ru: {
    'sunrise-tour': {
      slug: 'sunrise-tour',
      navTitle: 'Рассвет на Пику-ду-Ариейру',
      cardTag: 'Рассвет · 1818 м',
      cardSummary: 'Индивидуальный ранний выезд с проверкой инверсии облаков по живым камерам, смотровые без толп и опция 4K-дрона.',
      seoTitle: 'Рассвет на Пику-ду-Ариейру с частным гидом — экскурсия на Мадейре',
      seoDescription: 'Индивидуальная экскурсия на рассвет на Пику-ду-Ариейру (Мадейра): проверка облаков по живым вебкамерам, трансфер из отеля, горы + восток острова, опция 4K-дрона. 1–8 гостей.',
      breadcrumbPage: 'Рассвет на Пику-ду-Ариейру',
      heroEyebrow: 'Мадейра · Индивидуальный рассвет в горах',
      heroTitle: 'Рассвет на Пику-ду-Ариейру с частным гидом — под живую инверсию облаков',
      heroSubtitle: 'Без переполненных шаттлов в 5 утра и поездок вслепую в туман. Перед выездом проверяем живую вебкамеру Пику-ду-Ариейру, забираем вас из отеля и после рассвета продолжаем день по лучшим горным точкам.',
      heroImage: IMAGES.sunrise,
      heroImageAlt: 'Рассвет над морем облаков на Пику-ду-Ариейру на Мадейре',
      primaryCta: 'Проверить даты рассвета →',
      secondaryCta: 'Живая камера Пику-ду-Ариейру',
      secondaryHref: '/cameras/pico-do-arieiro',
      highlights: [
        { value: '1818 м', label: 'Приезжаем на хребет до основных групп и автобусов' },
        { value: 'Живая проверка облаков', label: 'Смотрим вебкамеры и инверсию перед самым выездом' },
        { value: '€350 / €450', label: 'Весь индивидуальный день (8 ч) за авто · опция 4K-дрона' },
        { value: '1–8 гостей', label: 'Авто или 9-местный минивэн Mercedes · встреча в отеле' },
      ],
      optionsTitle: 'Как проходит индивидуальный день с рассветом',
      optionsSubtitle: 'Никакой спешки по графику автобуса — мы гибко строим маршрут под погоду и свет.',
      options: [
        {
          title: 'Рассвет + Горные хребты и Восток (8 ч)',
          meta: 'Личное авто · 1–4 гостя',
          price: '€350',
          summary: 'Ранний выезд из Фуншала, рассвет на Пику-ду-Ариейру (или Бика-да-Кана, если там чище), далее Балкоеш, Рибейру-Фриу, Сантана или мыс Сан-Лоренсу.',
          bullets: [
            'Встреча у отеля за ~1.5 ч до рассвета',
            'План Б в реальном времени, если вершину затянуло туманом',
            'Спокойная остановка на кофе и проверенный местный ресторан',
          ],
        },
        {
          title: 'Рассвет + 4K съемка с дрона',
          meta: '8 часов · Индивидуальный день + DJI Mini 4 Pro',
          price: '€450',
          summary: 'Весь маршрут индивидуального рассвета плюс кинематографичные 4K-кадры с дрона над облаками и в долинах с передачей исходников на следующий день.',
          bullets: [
            'Легальные и безопасные полеты в разрешенных локациях',
            'Подсказки по естественному движению без скованного позирования',
            'Все исходные 4K-видео и фото уже через 24 часа',
          ],
        },
      ],
      whyTitle: 'Почему лучше ехать на рассвет с частным гидом, а не самому?',
      whyPoints: [
        { title: 'Никакого стресса с парковкой в 5 утра', text: 'Верхняя парковка на Пику-ду-Ариейру заполняется еще до рассвета. Я привожу вас вовремя прямо к смотровым точкам.' },
        { title: 'Мгновенный план Б, если горы в облаках', text: 'По живым вебкамерам острова мы сразу видим видимость и при необходимости переносим рассвет на Бика-да-Кана, Сан-Лоренсу или черный пляж Сейшал.' },
        { title: 'Без ночных горных серпантинов за рулем', text: 'Вы отдыхаете в салоне, пока местный водитель-гид спокойно ведет авто по крутым подъемам и туману.' },
      ],
      relatedLiveLink: {
        eyebrow: 'Живая проверка гор',
        title: 'Посмотреть камеру Пику-ду-Ариейру прямо сейчас',
        text: 'Проверьте текущую облачность, ветер и прогноз рассвета на нашем живом радаре Пику-ду-Ариейру.',
        href: '/cameras/pico-do-arieiro',
        cta: 'Открыть камеру Пику →',
      },
      faqTitle: 'Частые вопросы о рассвете на Пику-ду-Ариейру',
      faqs: [
        {
          q: 'Во сколько выезд на рассвет на Пику-ду-Ариейру?',
          a: 'Обычно за 60–90 минут до официального рассвета (ориентировочно 05:30–06:30 в зависимости от сезона и вашего отеля), чтобы успеть на первые краски до восхода солнца.',
        },
        {
          q: 'Что делать, если на вершине будет густой туман или дождь?',
          a: 'Мы смотрим живые вебкамеры вечером и перед выездом. Если на Пику нулевая видимость, выбираем чистую альтернативную локацию для рассвета или переносим день по договоренности.',
        },
        {
          q: 'Можно ли совместить рассвет с лесом Фанал или Восточной Мадейрой?',
          a: 'Да, 8-часовой индивидуальный день идеально сочетает рассвет на Пику-ду-Ариейру с Востоком (Балкоеш, Порту-да-Круш, Сан-Лоренсу) или поездкой на север/запад.',
        },
      ],
      ctaTitle: 'Забронируйте индивидуальный рассвет на Пику-ду-Ариейру',
      ctaSubtitle: 'Напишите Алексу в WhatsApp или Telegram ваши даты и отель — вместе подберем лучшее утро по погоде.',
      whatsappText: 'Привет, Алекс! Интересует индивидуальная экскурсия на рассвет на Пику-ду-Ариейру.',
    },
    'cruise-excursions': {
      slug: 'cruise-excursions',
      navTitle: 'Экскурсии из круизного порта Фуншала',
      cardTag: 'Круизный порт · Встреча у пирса',
      cardSummary: 'Индивидуальные береговые экскурсии прямо от круизного терминала Фуншала с гарантией своевременного возврата на лайнер.',
      seoTitle: 'Экскурсии на Мадейре из круизного порта Фуншала — частный гид',
      seoDescription: 'Индивидуальные экскурсии из круизного порта Фуншала (Мадейра): встреча у терминала, гарантия возврата на лайнер, Запад или Восток острова, 1–8 гостей от €350 за авто.',
      breadcrumbPage: 'Экскурсии из круизного порта',
      heroEyebrow: 'Мадейра · Береговые экскурсии из порта Фуншала',
      heroTitle: 'Индивидуальные экскурсии из круизного порта Фуншала — с гарантией возврата на лайнер',
      heroSubtitle: 'Выходите с круизного лайнера на пирсе Понтинья сразу в личное авто или минивэн Mercedes. Увидьте лучшие утесы, лес Фанал, бассейны Порту-Мониш или горы в собственном темпе — без очередей корабельных автобусов.',
      heroImage: IMAGES.cruise,
      heroImageAlt: 'Природные лавовые бассейны Порту-Мониш во время экскурсии из круизного порта Мадейры',
      primaryCta: 'Забронировать встречу в порту →',
      secondaryCta: 'Живая камера порта Фуншала',
      secondaryHref: '/cameras/funchal-pontinha',
      highlights: [
        { value: 'Встреча у пирса', label: 'Забираю прямо у выхода из круизного терминала' },
        { value: 'Запас до отплытия', label: 'Возвращение в порт минимум за 60 мин до посадки' },
        { value: 'Цена за все авто', label: 'Для 3–8 гостей часто выгоднее корабельных автобусов' },
        { value: 'Маршрут по погоде', label: 'Едем туда, где реально солнечно по живым камерам' },
      ],
      optionsTitle: 'Популярные маршруты из круизного порта Фуншала',
      optionsSubtitle: 'Каждый маршрут точно привязан ко времени стоянки вашего лайнера.',
      options: [
        {
          title: 'Лучшее на Западе Мадейры (полный день стоянки)',
          meta: '7–8 часов · Для стоянок 08:00–17:00+',
          price: '€350',
          summary: 'Камара-ди-Лобуш, стеклянный балкон Кабу-Жиран, лавровый лес Фанал, черный пляж Сейшал и лавовые бассейны Порту-Мониш.',
          bullets: [
            'Подача авто прямо к выходу из порта Фуншала',
            'Возвращение к лайнеру с гарантированным запасом 60+ мин',
            'Опция 4K-съемки с дрона (€450 за все авто)',
          ],
        },
        {
          title: 'Вершины, Сантана и Восточное побережье (6–8 ч)',
          meta: '6–8 часов · Гибко под отплытие лайнера',
          price: '€350',
          summary: 'Пику-ду-Ариейру над облаками, Рибейру-Фриу, традиционные домики Сантаны и вулканический мыс Понта-де-Сан-Лоренсу.',
          bullets: [
            'Корректировка под реальную видимость в горах перед выездом',
            'Вкусный аутентичный обед без туристических ловушек',
            '9-местный минивэн Mercedes для компаний 5–8 гостей',
          ],
        },
      ],
      whyTitle: 'Почему пассажиры круизов выбирают частного гида вместо автобуса с лайнера',
      whyPoints: [
        { title: 'Выгоднее для семьи или компании', text: 'Групповые экскурсии на лайнере стоят €80–€120 с человека. Для 3–4 гостей личное авто за €350 стоит столько же или дешевле — но без толпы.' },
        { title: 'Без ожидания 50 туристов', text: 'Каждый час стоянки в порту ценен: вместо очередей и сувенирных лавок вы видите настоящую Мадейру.' },
        { title: 'Четкий контроль времени лайнера', text: 'Пришлите название судна и время стоянки — я отслеживаю швартовку в порту Понтинья и гарантирую спокойное возвращение.' },
      ],
      relatedLiveLink: {
        eyebrow: 'Порт Фуншала в прямом эфире',
        title: 'Смотреть живую камеру круизного порта Фуншала',
        text: 'Проверьте погоду в бухте Фуншала и круизные лайнеры на пирсе Понтинья прямо сейчас.',
        href: '/cameras/funchal-pontinha',
        cta: 'Открыть камеру порта →',
      },
      faqTitle: 'Частые вопросы об экскурсиях из круизного порта',
      faqs: [
        {
          q: 'Где именно происходит встреча с гидом в порту Фуншала?',
          a: 'Я встречаю вас непосредственно у выхода из круизного терминала (пирс Понтинья) в согласованное время выхода с лайнера.',
        },
        {
          q: 'Точно ли мы успеем вернуться на корабль до отплытия?',
          a: 'Да. Весь маршрут планируется с минимальным запасом 60 минут до времени «all-aboard» вашего судна.',
        },
        {
          q: 'Можно ли заказать экскурсию для компании 5–8 пассажиров с круиза?',
          a: 'Да, для 5–8 гостей я организую комфортный 9-местный минивэн Mercedes-Benz, чтобы вся компания ехала вместе.',
        },
      ],
      ctaTitle: 'Забронируйте индивидуальную экскурсию из порта Фуншала',
      ctaSubtitle: 'Напишите в WhatsApp или Telegram название лайнера, дату стоянки и количество гостей — быстро подтвержу маршрут.',
      whatsappText: 'Привет, Алекс! Прибываем в круизный порт Фуншала и хотим заказать индивидуальную экскурсию.',
    },
    'private-driver': {
      slug: 'private-driver',
      navTitle: 'Частный водитель-гид на Мадейре',
      cardTag: 'Водитель-гид · 1–8 гостей',
      cardSummary: 'Путешествие по Мадейре без аренды авто: частный водитель-гид на машине или минивэне, адаптация под погоду и трансфер из аэропорта FNC.',
      seoTitle: 'Частный водитель-гид на Мадейре — поездки по острову без аренды авто',
      seoDescription: 'Закажите русскоязычного частного водителя-гида на Мадейре для 1–8 гостей. Без стресса горных серпантинов и парковок: 8-часовые маршруты от €350 за авто + встреча в аэропорту FNC.',
      breadcrumbPage: 'Частный водитель-гид',
      heroEyebrow: 'Мадейра · Частный водитель-гид и трансфер',
      heroTitle: 'Частный водитель-гид на Мадейре — весь остров без аренды авто и стресса дорог',
      heroSubtitle: 'Крутые горные подъемы, узкие серпантины и поиск парковок на Мадейре отнимают силы и внимание. С местным водителем-гидом на комфортном авто или 9-местном минивэне Mercedes вы просто наслаждаетесь островом.',
      heroImage: IMAGES.driver,
      heroImageAlt: 'Живописные утесы Мадейры во время поездки с частным водителем-гидом',
      primaryCta: 'Проверить свободные даты →',
      secondaryCta: 'Сравнить с арендой авто',
      secondaryHref: '/car-rental',
      highlights: [
        { value: 'Без серпантинов', label: 'Никакого стресса крутых подъемов, туннелей и парковок' },
        { value: 'Водитель + местный гид', label: 'Живая погода, лучшие точки, рестораны и истории' },
        { value: 'Авто или минивэн', label: 'Nissan Qashqai (1–4) или минивэн Mercedes (5–8 гостей)' },
        { value: 'Отель или аэропорт FNC', label: 'Встреча у отеля, виллы или в аэропорту Фуншала' },
      ],
      optionsTitle: 'Форматы поездок с частным водителем-гидом',
      optionsSubtitle: 'Прозрачная цена за весь автомобиль — топливо, планирование маршрута и корректировка под погоду уже включены.',
      options: [
        {
          title: 'Полный день с водителем-гидом (1–4 гостя)',
          meta: '8 часов · Комфортный кроссовер · Топливо включено',
          price: '€350',
          summary: 'Ваш индивидуальный маршрут по Западу, Востоку, Северу или Югу Мадейры — или доверьте мне собрать самый солнечный день по живым камерам.',
          bullets: [
            'Встреча в отеле, апартаментах или аэропорту FNC',
            'Остановки в вашем темпе и проверенные местные рестораны',
            'Общение на русском, украинском или английском',
          ],
        },
        {
          title: 'Минивэн с водителем-гидом (5–8 гостей) / Несколько дней',
          meta: '8 часов или 2–4 дня · 9-местный Mercedes',
          price: 'По запросу',
          summary: 'Идеально для семей, компаний друзей или 2–3-дневной программы по всему острову без необходимости арендовать два авто.',
          bullets: [
            'Просторный 9-местный Mercedes-Benz с местом для багажа',
            'Можно совместить трансфер из аэропорта FNC с первым маршрутом',
            'По желанию добавляем 4K-съемку с дрона в любой день',
          ],
        },
      ],
      whyTitle: 'Частный водитель-гид или аренда машины на Мадейре?',
      whyPoints: [
        { title: 'Все пассажиры смотрят на пейзажи', text: 'На горных серпантинах Мадейры водитель вынужден смотреть только на дорогу. С частным водителем-гидом отдыхает каждый.' },
        { title: 'Маршрут под реальную погоду', text: 'Вместо того чтобы час ехать в сплошной туман, мы сверяемся с живыми вебкамерами и едем туда, где солнце и чистое небо.' },
        { title: 'Удобно для левад и линейных маршрутов', text: 'Хотите пройти красивую леваду или тропу без возвращения к припаркованной машине? Завезу на старт и заберу на финише.' },
      ],
      relatedLiveLink: {
        eyebrow: 'Спланируйте поездку',
        title: 'Открыть интерактивный планировщик маршрута по Мадейре',
        text: 'Выберите локации, которые мечтаете увидеть, и пришлите мне — я соберу комфортный день с водителем-гидом.',
        href: '/trip-plan',
        cta: 'Открыть планировщик →',
      },
      faqTitle: 'Вопросы о частном водителе-гиде на Мадейре',
      faqs: [
        {
          q: 'Чем частный водитель-гид отличается от обычного такси?',
          a: 'Такси просто везет из точки А в точку Б. Частный водитель-гид планирует день под живую погоду и свет, показывает нетуристические ракурсы, рекомендует настоящую мадейрскую кухню и полностью подстраивается под ваш темп.',
        },
        {
          q: 'Можно ли заказать водителя-гида на 2 или 3 дня?',
          a: 'Да! Самый популярный вариант — 2 дня (Западная Мадейра + Восток и горы), чтобы комфортно увидеть весь остров без аренды авто.',
        },
        {
          q: 'Забираете ли из аэропорта Мадейры (FNC) с чемоданами?',
          a: 'Да, можно совместить встречу или выезд в аэропорт FNC с живописной поездкой по острову, чтобы не терять день прилета или вылета.',
        },
      ],
      ctaTitle: 'Закажите частного водителя-гида на Мадейре',
      ctaSubtitle: 'Напишите Алексу в WhatsApp или Telegram ваши даты, количество гостей и отель — отвечу в течение нескольких часов.',
      whatsappText: 'Привет, Алекс! Интересует частный водитель-гид на Мадейре.',
    },
  },
};
