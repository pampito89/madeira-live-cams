import type { Locale } from './config';
import { DE_SUBPAGES, FR_SUBPAGES, PT_SUBPAGES } from './privateGuideSubpagesPtDeFr';
import { ES_SUBPAGES, PL_SUBPAGES } from './privateGuideSubpagesEsPl';

export type GuideSubpageSlug =
  | 'sunrise-tour'
  | 'cruise-excursions'
  | 'private-driver'
  | 'photo-drone-tour'
  | 'west-madeira'
  | 'east-madeira';

export const GUIDE_SUBPAGE_SLUGS: readonly GuideSubpageSlug[] = [
  'west-madeira',
  'east-madeira',
  'sunrise-tour',
  'cruise-excursions',
  'private-driver',
  'photo-drone-tour',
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
    hubSubtitle: 'Explore dedicated pages for West & East Madeira, Pico do Arieiro sunrise, cruise port shore excursions, photo & 4K drone days, or hiring a private driver-guide.',
    hubLinkLabel: 'View details →',
    backToHub: '← All private tours & pricing',
    otherFormatsTitle: 'Other private guide formats in Madeira',
    whatsappButton: 'Message on WhatsApp →',
    telegramButton: 'Message on Telegram →',
  },
  uk: {
    hubEyebrow: 'Спеціалізовані формати',
    hubTitle: 'Шукаєте конкретний формат поїздки Мадейрою?',
    hubSubtitle: 'Окремі програми для Західної та Східної Мадейри, світанку на Піку-ду-Аріейру, круїзного порту Фуншала, фото/4K-дрон туру або приватного водія-гіда.',
    hubLinkLabel: 'Детальніше →',
    backToHub: '← Усі приватні маршрути й ціни',
    otherFormatsTitle: 'Інші формати приватного гіда на Мадейрі',
    whatsappButton: 'Написати у WhatsApp →',
    telegramButton: 'Написати в Telegram →',
  },
  pt: {
    hubEyebrow: 'Formatos especializados',
    hubTitle: 'Procura um formato específico de tour na Madeira?',
    hubSubtitle: 'Páginas dedicadas à Madeira Oeste e Este, nascer do sol no Pico do Arieiro, excursões do porto de cruzeiros, foto e drone 4K ou motorista-guia privado.',
    hubLinkLabel: 'Ver detalhes →',
    backToHub: '← Todos os tours privados e preços',
    otherFormatsTitle: 'Outros formatos de guia privado na Madeira',
    whatsappButton: 'Enviar mensagem no WhatsApp →',
    telegramButton: 'Enviar mensagem no Telegram →',
  },
  de: {
    hubEyebrow: 'Spezialisierte Formate',
    hubTitle: 'Suchen Sie ein bestimmtes Tour-Format auf Madeira?',
    hubSubtitle: 'Eigene Programme für West- & Ost-Madeira, Sonnenaufgang am Pico do Arieiro, Landausflüge ab Funchal, Foto- & 4K-Drohnentouren oder einen privaten Fahrer-Guide.',
    hubLinkLabel: 'Details ansehen →',
    backToHub: '← Alle Privattouren & Preise',
    otherFormatsTitle: 'Weitere Privatguide-Formate auf Madeira',
    whatsappButton: 'Auf WhatsApp schreiben →',
    telegramButton: 'Auf Telegram schreiben →',
  },
  fr: {
    hubEyebrow: 'Formats spécialisés',
    hubTitle: 'Vous cherchez un format précis à Madère ?',
    hubSubtitle: 'Pages dédiées à Madère Ouest et Est, lever du soleil au Pico do Arieiro, excursions croisière à Funchal, tour photo & drone 4K ou chauffeur-guide privé.',
    hubLinkLabel: 'Voir les détails →',
    backToHub: '← Tous les circuits privés et tarifs',
    otherFormatsTitle: 'Autres formats de guide privé à Madère',
    whatsappButton: 'Écrire sur WhatsApp →',
    telegramButton: 'Écrire sur Telegram →',
  },
  es: {
    hubEyebrow: 'Formatos especializados',
    hubTitle: '¿Buscas un formato específico en Madeira?',
    hubSubtitle: 'Páginas dedicadas al Oeste y Este de Madeira, amanecer en Pico do Arieiro, excursiones desde el puerto de cruceros, foto y dron 4K o conductor-guía privado.',
    hubLinkLabel: 'Ver detalles →',
    backToHub: '← Todos los tours privados y precios',
    otherFormatsTitle: 'Otros formatos de guía privado en Madeira',
    whatsappButton: 'Escribir por WhatsApp →',
    telegramButton: 'Escribir por Telegram →',
  },
  pl: {
    hubEyebrow: 'Specjalistyczne formaty',
    hubTitle: 'Szukasz konkretnego formatu wycieczki na Maderze?',
    hubSubtitle: 'Osobne programy na Zachodnią i Wschodnią Maderę, wschód słońca na Pico do Arieiro, wycieczki z portu w Funchal, foto z dronem 4K i prywatnego kierowcę-przewodnika.',
    hubLinkLabel: 'Zobacz szczegóły →',
    backToHub: '← Wszystkie prywatne trasy i ceny',
    otherFormatsTitle: 'Inne formaty prywatnego przewodnika na Maderze',
    whatsappButton: 'Napisz na WhatsApp →',
    telegramButton: 'Napisz na Telegram →',
  },
  ru: {
    hubEyebrow: 'Специализированные форматы',
    hubTitle: 'Ищете конкретный формат экскурсии по Мадейре?',
    hubSubtitle: 'Отдельные программы по Западной и Восточной Мадейре, рассвету на Пику-ду-Ариейру, круизному порту Фуншала, фото/4K-дрон туру и услугам частного водителя-гида.',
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
  photoDrone: '/images/optimized/explore/fanal-forest-15d2c180fa-960.webp',
  west: '/images/optimized/explore/praia-do-porto-do-seixal-bef3da2414-960.webp',
  east: '/images/optimized/explore/ponta-de-sao-lourenco-c4c319a9bf-960.webp',
} as const;

const EN_SUBPAGES: Record<GuideSubpageSlug, GuideSubpageCopy> = {
  'sunrise-tour': {
    slug: 'sunrise-tour',
    navTitle: 'Pico do Arieiro Sunrise Tour',
    cardTag: 'Sunrise · 1,818 m',
    cardSummary: 'Private pre-dawn departure timed with live cloud-inversion webcams, quiet viewpoints, and optional 4K drone filming.',
    seoTitle: 'Pico do Arieiro Sunrise Private Tour | Madeira Guide',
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
    seoTitle: 'Funchal Cruise Port Private Excursions | Madeira Guide',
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
    seoTitle: 'Private Driver-Guide in Madeira — Tour Without a Car',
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

  'photo-drone-tour': {
    slug: 'photo-drone-tour',
    navTitle: 'Madeira Photo & 4K Drone Tour',
    cardTag: 'Photo · 4K Drone · Proposals',
    cardSummary: 'Private photography & 4K drone tour to Fanal Forest, Seixal black sand, and mountain ridges — ideal for couples, proposals, and creators.',
    seoTitle: 'Madeira Photo & 4K Drone Private Tour — Fanal & Cliffs',
    seoDescription: 'Book a private Madeira photography & 4K drone filming tour with Alex: Fanal Forest mist, Seixal black sand, and cliffs timed for golden light. Raw 4K files next day · €450.',
    breadcrumbPage: 'Photo & 4K Drone Tour',
    heroEyebrow: 'Madeira · Private Photo, Reels & 4K Drone Tour',
    heroTitle: 'Madeira Private Photo & 4K Drone Tour — Fanal Forest, Cliffs & Golden Light',
    heroSubtitle: 'No awkward tripod setups or arriving at Fanal Forest in harsh midday light. We chase the right fog and golden-hour windows across Madeira while capturing smooth 4K DJI Mini 4 Pro aerial footage and candid shots of you.',
    heroImage: IMAGES.photoDrone,
    heroImageAlt: 'Mystical Fanal laurel forest in soft golden mist during a Madeira photo tour',
    primaryCta: 'Plan your photo & drone day →',
    secondaryCta: 'Check Fanal Forest guide',
    secondaryHref: '/explore/fanal-forest',
    highlights: [
      { value: 'DJI Mini 4 Pro', label: 'Native 4K 60fps vertical Reels & horizontal cinema footage' },
      { value: 'Next-day files', label: 'All raw 4K clips and stills delivered within 24 hours' },
      { value: 'Light-first route', label: 'Fanal mist, Seixal reflections, and cliffs timed by webcams' },
      { value: '€450 flat day', label: '8 hours private car + guide + 4K drone (up to 4 guests)' },
    ],
    optionsTitle: 'Photo & 4K drone formats in Madeira',
    optionsSubtitle: 'Designed for couples, surprise proposals, solo travelers, and content creators who want real cinematic results without rushing.',
    options: [
      {
        title: 'Full-Day Photo & 4K Drone Tour (8 hours)',
        meta: 'Private car (1–4 guests) · Raw files next day',
        price: '€450',
        summary: 'A full 8-hour route across Madeira’s most photogenic backdrops (Fanal Forest, Seixal black sand, dramatic coastal cliffs or mountain ridges) with legal 4K drone filming at every permitted spot.',
        bullets: [
          'Microclimate & light timing checked via live webcams',
          'Easy natural movement cues — zero stiff posing',
          'All raw vertical & horizontal 4K footage delivered next day',
        ],
      },
      {
        title: 'Surprise Proposal / Love Story / Turnkey Reels Edit',
        meta: 'Custom timing · Dawn or golden hour',
        price: 'Custom quote',
        summary: 'Secret proposal planning above the clouds or in Fanal Forest, multi-location couple shoots, or color-graded vertical Reels and 4K highlight edits.',
        bullets: [
          'Discreet proposal spot scouting & exact sun/cloud timing',
          'Optional color-graded vertical Reels & 4K film edit',
          '9-seat Mercedes minivan available for larger groups',
        ],
      },
    ],
    whyTitle: 'Why a local guide + drone pilot beats standard photo sessions',
    whyPoints: [
      { title: 'We chase real Fanal mist & golden hour', text: 'Fanal Forest looks magical in soft fog and flat at noon. We monitor live island conditions to hit each spot when the atmosphere peaks.' },
      { title: 'Legal ANAC/AAN drone compliance', text: 'Madeira has strict no-fly zones near FNC airport and reserves. I handle airspace checks so every flight is safe and legal.' },
      { title: 'Transport + route + filming in one', text: 'Instead of paying separately for a driver, a guide, and a drone operator, you get one relaxed private day for €450 total.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Most iconic photo spot',
      title: 'Explore Fanal Forest conditions & highlights',
      text: 'Check coordinates, mist tips, and nearby north-coast viewpoints before planning your photo day.',
      href: '/explore/fanal-forest',
      cta: 'Open Fanal Forest guide →',
    },
    faqTitle: 'Madeira photo & drone tour FAQ',
    faqs: [
      {
        q: 'Do we get vertical videos for Instagram Reels / TikTok as well as horizontal 4K?',
        a: 'Yes! The DJI Mini 4 Pro shoots native vertical 4K (no quality loss from cropping) as well as wide horizontal 4K — just tell me your preference.',
      },
      {
        q: 'Can you help plan a surprise proposal in Madeira?',
        a: 'Yes, I help choose a quiet ridge or misty Fanal clearing, time the exact light window, and capture the moment discreetly from the air.',
      },
      {
        q: 'When do we receive the footage?',
        a: 'You receive a download link with all raw 4K clips and photos the very next day. Color-graded edits are available as an optional add-on.',
      },
    ],
    ctaTitle: 'Book your Madeira photo & 4K drone tour',
    ctaSubtitle: 'Message Alex on WhatsApp or Telegram with your dates and the vibe you want (couples, proposal, Fanal mist, or sunrise).',
    whatsappText: "Hi Alex! I'm interested in a Madeira private photo & 4K drone tour.",
  },

  'west-madeira': {
    slug: 'west-madeira',
    navTitle: 'West Madeira Private Tour',
    cardTag: 'West · Fanal · Seixal · Porto Moniz',
    cardSummary: 'Full-day private West Madeira itinerary: Cabo Girão, Fanal ancient laurel forest, Seixal black sand beach, and Porto Moniz lava pools.',
    seoTitle: 'West Madeira Private Tour: Fanal, Seixal & Lava Pools',
    seoDescription: 'Book a private West Madeira full-day tour (8h) from Funchal: Câmara de Lobos, Cabo Girão, Fanal laurel forest, Seixal black sand beach, and Porto Moniz natural lava pools. From €350 per vehicle.',
    breadcrumbPage: 'West Madeira Private Tour',
    heroEyebrow: 'Madeira · Classic West Island Private Tour',
    heroTitle: 'West Madeira Private Tour — Fanal Forest, Seixal & Porto Moniz Lava Pools',
    heroSubtitle: 'Madeira’s most diverse full-day route: dramatic ocean cliffs, the UNESCO Fanal laurel forest, black volcanic sand at Seixal, coastal waterfalls, and natural lava swimming pools in Porto Moniz — completely private and timed around real weather.',
    heroImage: IMAGES.west,
    heroImageAlt: 'Seixal black sand beach and green volcanic cliffs on a West Madeira private tour',
    primaryCta: 'Book West Madeira tour →',
    secondaryCta: 'Watch Porto Moniz live cam',
    secondaryHref: '/cameras/porto-moniz',
    highlights: [
      { value: '8 hours private', label: 'Flexible pace with hotel, FNC, or cruise port pickup' },
      { value: 'Top West icons', label: 'Fanal Forest, Seixal black sand, Porto Moniz & Cabo Girão' },
      { value: '€350 / €450', label: 'Per vehicle (1–4 guests) · optional 4K drone filming' },
      { value: 'Zero bus crowds', label: 'Stop order flipped when needed to beat tour buses' },
    ],
    optionsTitle: 'West Madeira private tour options',
    optionsSubtitle: 'Flat rate for your entire group — never per person.',
    options: [
      {
        title: 'Grand West Madeira Private Day (1–4 guests)',
        meta: '8 hours · Private car · Fuel included',
        price: '€350',
        summary: 'Câmara de Lobos, Cabo Girão skywalk, Paul da Serra / Fanal laurel forest, Ribeira da Janela sea stacks, Porto Moniz natural pools, and Seixal black sand beach.',
        bullets: [
          'Order adapted to live Fanal mist & north-coast sunshine',
          'Authentic Madeiran lunch stop (espetada or fresh fish)',
          '9-seat Mercedes minivan available for 5–8 guests',
        ],
      },
      {
        title: 'West Madeira + 4K Drone Filming',
        meta: '8 hours · Private car + DJI Mini 4 Pro',
        price: '€450',
        summary: 'The complete West Madeira route with cinematic 4K drone flights over Fanal Forest, Seixal cliffs, and coastal viewpoints, plus all raw files next day.',
        bullets: [
          'Aerial 4K footage of you in Madeira’s top West locations',
          'Vertical Reels & horizontal 4K clips delivered within 24h',
          'No rushing — extra time at your favorite stops',
        ],
      },
    ],
    whyTitle: 'Why explore West Madeira with a private local guide?',
    whyPoints: [
      { title: 'Beat the 11 AM bus wave', text: 'Group coaches follow the exact same clockwise loop. We reverse or adjust timing so you enjoy Fanal and Seixal in peace.' },
      { title: 'Swim & linger as long as you want', text: 'Want an hour in the Porto Moniz volcanic pools or extra time walking among Fanal’s ancient trees? The schedule is yours.' },
      { title: 'Hidden coastal viewpoints included', text: 'Beyond the headline stops, we pull into quiet north-coast cliffs and waterfalls that big buses cannot access.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Live West coast check',
      title: 'Check Porto Moniz & Seixal live webcams',
      text: 'See current Atlantic swell, sunshine, and pool conditions on the north-west coast right now.',
      href: '/cameras/porto-moniz',
      cta: 'Open Porto Moniz live cam →',
    },
    faqTitle: 'West Madeira private tour FAQ',
    faqs: [
      {
        q: 'Can we swim in the Porto Moniz natural lava pools during the tour?',
        a: 'Yes! Bring swimwear and a towel — we leave comfortable time for swimming when ocean conditions are calm.',
      },
      {
        q: 'Is Fanal Forest always foggy?',
        a: 'No, fog comes and goes depending on cloud-base height. We check live island weather to visit Fanal at the most atmospheric window of the day.',
      },
      {
        q: 'Are Cabo Girão skywalk or Porto Moniz pool tickets included?',
        a: 'Small official entrance fees (€2–€3) and personal lunch are paid separately on site so you only pay for stops you actually choose to enter.',
      },
    ],
    ctaTitle: 'Reserve your West Madeira private tour',
    ctaSubtitle: 'Message Alex on WhatsApp or Telegram with your dates and group size to lock in your private West island day.',
    whatsappText: "Hi Alex! I'd like to book the West Madeira private tour (Fanal, Seixal & Porto Moniz).",
  },

  'east-madeira': {
    slug: 'east-madeira',
    navTitle: 'East Madeira Private Tour',
    cardTag: 'East · Peaks · Santana · São Lourenço',
    cardSummary: 'Full-day private East Madeira tour: Pico do Arieiro mountain peaks, Balcões viewpoint, Santana thatched houses, and Ponta de São Lourenço.',
    seoTitle: 'East Madeira Private Tour: Pico do Arieiro & Santana',
    seoDescription: 'Book a private East Madeira full-day tour (8h) from Funchal: Pico do Arieiro (1,818 m), Ribeiro Frio & Balcões, Santana triangular houses, Porto da Cruz, and Ponta de São Lourenço. From €350.',
    breadcrumbPage: 'East Madeira Private Tour',
    heroEyebrow: 'Madeira · Classic East Island & Peaks Tour',
    heroTitle: 'East Madeira Private Tour — Pico do Arieiro, Santana & Volcanic Cape',
    heroSubtitle: 'From 1,818 m alpine ridges above the clouds down to lush laurel valleys, Santana’s iconic thatched houses, rum heritage in Porto da Cruz, and the rugged volcanic cliffs of Ponta de São Lourenço.',
    heroImage: IMAGES.east,
    heroImageAlt: 'Dramatic volcanic peninsula of Ponta de São Lourenço on an East Madeira private tour',
    primaryCta: 'Book East Madeira tour →',
    secondaryCta: 'Explore Ponta de São Lourenço',
    secondaryHref: '/explore/ponta-de-sao-lourenco',
    highlights: [
      { value: '1,818 m to sea', label: 'Pico do Arieiro peaks, laurel forest & eastern volcanic cape' },
      { value: 'Easy Balcões walk', label: 'Optional flat 45-min scenic levada walk to Balcões balcony' },
      { value: '€350 / €450', label: 'Flat rate per vehicle (1–4 guests) · optional 4K drone' },
      { value: '1–8 guests', label: 'Private SUV or 9-seat Mercedes minivan · hotel/port pickup' },
    ],
    optionsTitle: 'East Madeira private tour options',
    optionsSubtitle: 'Private, flexible, and routed around real-time mountain visibility.',
    options: [
      {
        title: 'Classic East Madeira & Peaks Private Day (1–4 guests)',
        meta: '8 hours · Private car · Fuel included',
        price: '€350',
        summary: 'Pico do Arieiro summit, Ribeiro Frio & Balcões viewpoint, Santana traditional houses, Guindaste glass platform, Porto da Cruz, and Ponta de São Lourenço.',
        bullets: [
          'Peak timing adjusted using the live Pico do Arieiro webcam',
          'Optional stop at North Mills sugarcane rum distillery',
          'Authentic local lunch away from crowded coach stops',
        ],
      },
      {
        title: 'East Madeira + 4K Drone Filming',
        meta: '8 hours · Private car + DJI Mini 4 Pro',
        price: '€450',
        summary: 'The full East Madeira & mountain route plus smooth 4K aerial drone footage at permitted scenic cliffs and viewpoints, with raw files delivered next day.',
        bullets: [
          'Cinematic 4K clips along Madeira’s dramatic east coast & ridges',
          'Raw vertical & horizontal footage delivered within 24 hours',
          'Can be started early for Pico do Arieiro sunrise on request',
        ],
      },
    ],
    whyTitle: 'Why book a private East Madeira tour?',
    whyPoints: [
      { title: 'Hit Pico do Arieiro when it is clear', text: 'Clouds roll over the central peaks fast. Using live webcams, we time our summit visit for the clearest window.' },
      { title: 'Combine easy hiking with sightseeing', text: 'Enjoy the gentle levada walk to Vereda dos Balcões without worrying about parking or rigid bus timers.' },
      { title: 'Two contrasting worlds in one day', text: 'Experience lush green mountains in the morning and arid, Mars-like volcanic cliffs at Ponta de São Lourenço in the afternoon.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Eastern cape guide',
      title: 'Explore Ponta de São Lourenço highlights & trail tips',
      text: 'See coordinates, coastal wind outlook, and trail details for Madeira’s dramatic eastern peninsula.',
      href: '/explore/ponta-de-sao-lourenco',
      cta: 'Open São Lourenço guide →',
    },
    faqTitle: 'East Madeira private tour FAQ',
    faqs: [
      {
        q: 'How hard is the Balcões walk during the East Madeira tour?',
        a: 'It is one of the easiest and most rewarding walks in Madeira — flat, wide, about 40–45 minutes round-trip through laurel forest to a panoramic valley balcony.',
      },
      {
        q: 'Can we start the East Madeira tour at sunrise on Pico do Arieiro?',
        a: 'Yes! Starting pre-dawn at Pico do Arieiro and continuing across East Madeira is one of our most popular private combinations.',
      },
      {
        q: 'Is East Madeira suitable for families with kids or seniors?',
        a: 'Absolutely. Most viewpoints are accessible directly from the car, and walking segments like Balcões are completely optional and tailored to your comfort.',
      },
    ],
    ctaTitle: 'Reserve your East Madeira private tour',
    ctaSubtitle: 'Message Alex on WhatsApp or Telegram with your dates and pickup location to plan your private East Madeira day.',
    whatsappText: "Hi Alex! I'd like to book the East Madeira private tour (Pico do Arieiro, Santana & São Lourenço).",
  },
};

const UK_SUBPAGES: Record<GuideSubpageSlug, GuideSubpageCopy> = {
  'sunrise-tour': {
    slug: 'sunrise-tour',
    navTitle: 'Світанок на Піку-ду-Аріейру',
    cardTag: 'Світанок · 1818 м',
    cardSummary: 'Приватний ранковий виїзд із перевіркою інверсії хмар за живими камерами, оглядові без натовпів і опція 4K дрону.',
    seoTitle: 'Світанок на Піку-ду-Аріейру — приватний тур Мадейрою',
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
    seoTitle: 'Екскурсії з круїзного порту Фуншала — гід на Мадейрі',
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
    seoTitle: 'Приватний водій-гід на Мадейрі — тур без оренди авто',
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

  'photo-drone-tour': {
    slug: 'photo-drone-tour',
    navTitle: 'Фототур та 4K дрон-зйомка на Мадейрі',
    cardTag: 'Фото · Дрон 4K · Пропозиція руки',
    cardSummary: 'Приватний фототур і 4K-зйомка з дрону у лісі Фанал, на чорному пляжі Сейшал і гірських хребтах — для пар, блогів і пропозицій руки.',
    seoTitle: 'Фототур і 4K дрон-зйомка на Мадейрі — Фанал і Сейшал',
    seoDescription: 'Приватний фототур і зйомка з 4K-дрону на Мадейрі з Алексом: туман у лісі Фанал, чорний пісок Сейшала, золоте світло на скелях. Сирі 4K файли наступного дня · €450.',
    breadcrumbPage: 'Фототур і 4K дрон-зйомка',
    heroEyebrow: 'Мадейра · Фототур, Reels та 4K дрон-зйомка',
    heroTitle: 'Приватний фототур і 4K дрон-зйомка на Мадейрі — Фанал, скелі й золоте світло',
    heroSubtitle: 'Без штативів на вітрі й приїзду у Фанал у жорстке полуденне сонце. Ловимо правильний туман і золоту годину за живими вебкамерами, знімаючи вас на 4K DJI Mini 4 Pro та в живих природних кадрах.',
    heroImage: IMAGES.photoDrone,
    heroImageAlt: 'Лавровий ліс Фанал у м’якому золотому тумані під час фототуру Мадейрою',
    primaryCta: 'Спланувати фото- та дрон-день →',
    secondaryCta: 'Гід по лісу Фанал',
    secondaryHref: '/explore/fanal-forest',
    highlights: [
      { value: 'DJI Mini 4 Pro', label: 'Нативне 4K 60fps вертикально для Reels і горизонтально' },
      { value: 'Файли завтра', label: 'Усі сирі 4K-відео та фото надсилаю вже за 24 години' },
      { value: 'Маршрут під світло', label: 'Туман у Фаналі, хвилі Сейшала й скелі за вебкамерами' },
      { value: '€450 за весь день', label: '8 годин приватного авто + гід + 4K дрон (1–4 гостя)' },
    ],
    optionsTitle: 'Формати фото- та дрон-туру на Мадейрі',
    optionsSubtitle: 'Ідеально для пар, пропозиції руки, соло-мандрівників і креаторів, яким потрібен кінематографічний результат.',
    options: [
      {
        title: 'Повний день: Фототур + 4K дрон-зйомка (8 год)',
        meta: 'Приватне авто (1–4 гостя) · Сирі файли завтра',
        price: '€450',
        summary: '8 годин найбільш фотогенічними локаціями Мадейри (ліс Фанал, чорний пляж Сейшал, прибережні скелі або гірські хребти) із легальною 4K-аерозйомкою.',
        bullets: [
          'Час виїзду та порядок точок під реальну погоду й світло',
          'Легкі підказки по природному руху — без скутого позування',
          'Усі сирі вертикальні й горизонтальні 4K-кадри наступного дня',
        ],
      },
      {
        title: 'Пропозиція руки / Love Story / Монтаж Reels під ключ',
        meta: 'Індивідуальний таймінг · Світанок або золота година',
        price: 'За запитом',
        summary: 'Таємна організація пропозиції руки над хмарами чи у Фаналі, парна зйомка на кількох локаціях або кольорокорекція та монтаж Reels/4K.',
        bullets: [
          'Підбір тихої точки без туристів і точний розрахунок світла',
          'Опційний монтаж і кольорокорекція Reels або 4K-фільму',
          '9-місний мінівен Mercedes для великої компанії чи команди',
        ],
      },
    ],
    whyTitle: 'Чому гід + оператор дрону вигідніше за звичайну фотосесію',
    whyPoints: [
      { title: 'Ловимо справжній туман у Фаналі', text: 'Ліс Фанал виглядає магічно в димці й пласко в полудень. За живими камерами ми приїжджаємо саме у правильне атмосферне вікно.' },
      { title: 'Легальні польоти за правилами ANAC/AAN', text: 'На Мадейрі є суворі заборонені зони біля аеропорту й заповідників. Я беру на себе всі перевірки повітряного простору.' },
      { title: 'Транспорт + гід + 4K зйомка в одному', text: 'Замість окремих витрат на водія, гіда й оператора ви отримуєте спокійний приватний день за €450 загалом.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Культова фотолокація',
      title: 'Подивитись гід по лавровому лісу Фанал',
      text: 'Координати, поради щодо туману та сусідні оглядові північного узбережжя перед вашим фотоднем.',
      href: '/explore/fanal-forest',
      cta: 'Відкрити гід Фанал →',
    },
    faqTitle: 'Часті питання про фототур і дрон-зйомку',
    faqs: [
      {
        q: 'Чи знімаєте вертикальне відео для Instagram Reels / TikTok?',
        a: 'Так! DJI Mini 4 Pro повертає камеру фізично і знімає чесне вертикальне 4K без втрати якості, а також класичне горизонтальне 4K.',
      },
      {
        q: 'Чи допоможете організувати сюрприз-пропозицію руки на Мадейрі?',
        a: 'Так, допоможу обрати тихий хребет або галявину у Фаналі, підказати ідеальний час світла і непомітно зняти момент із повітря.',
      },
      {
        q: 'Коли ми отримаємо відзняті матеріали?',
        a: 'Посилання на всі сирі 4K-відео та фото ви отримуєте вже наступного дня. Монтаж і кольорокорекція можливі додатково.',
      },
    ],
    ctaTitle: 'Забронюйте фототур та 4K дрон-зйомку на Мадейрі',
    ctaSubtitle: 'Напишіть Алексу у WhatsApp або Telegram ваші дати та ідею зйомки (пара, пропозиція руки, Фанал чи світанок).',
    whatsappText: 'Привіт, Алексе! Цікавить фототур і 4K дрон-зйомка на Мадейрі.',
  },

  'west-madeira': {
    slug: 'west-madeira',
    navTitle: 'Екскурсія Західна Мадейра',
    cardTag: 'Захід · Фанал · Сейшал · Порту-Моніш',
    cardSummary: 'Приватний тур Західною Мадейрою (8 год): Кабу-Жиран, лавровий ліс Фанал, чорний пляж Сейшал і лавові басейни Порту-Моніш.',
    seoTitle: 'Західна Мадейра з гідом: Фанал, Сейшал і Порту-Моніш',
    seoDescription: 'Індивідуальна екскурсія Західною Мадейрою (8 год) із Фуншала: Камара-ді-Лобуш, Кабу-Жиран, ліс Фанал, чорний пляж Сейшал і природні басейни Порту-Моніш. Від €350 за авто.',
    breadcrumbPage: 'Західна Мадейра',
    heroEyebrow: 'Мадейра · Класичний Західний маршрут',
    heroTitle: 'Приватна екскурсія Західною Мадейрою — Фанал, Сейшал і басейни Порту-Моніш',
    heroSubtitle: 'Найрізноманітніший маршрут острова на 1 день: океанські урвища, реліктовий ліс Фанал ЮНЕСКО, чорний вулканічний пісок Сейшала, водоспади півночі та лавові басейни Порту-Моніш — приватно й під живу погоду.',
    heroImage: IMAGES.west,
    heroImageAlt: 'Чорний пляж Сейшал і зелені скелі під час приватної екскурсії Західною Мадейрою',
    primaryCta: 'Забронювати Західний маршрут →',
    secondaryCta: 'Жива камера Порту-Моніш',
    secondaryHref: '/cameras/porto-moniz',
    highlights: [
      { value: '8 год приватно', label: 'У вашому темпі · зустріч у готелі, FNC або порту' },
      { value: 'Усі топи Заходу', label: 'Фанал, чорний пляж Сейшал, Порту-Моніш і Кабу-Жиран' },
      { value: '€350 / €450', label: 'За все авто (1–4 гостя) · опція 4K дрон-зйомки' },
      { value: 'Без натовпів', label: 'Змінюємо порядок зупинок, щоб розминутися з автобусами' },
    ],
    optionsTitle: 'Варіанти приватної екскурсії Західною Мадейрою',
    optionsSubtitle: 'Фіксована ціна за весь автомобіль — не з людини.',
    options: [
      {
        title: 'Велика подорож Західною Мадейрою (1–4 гостя)',
        meta: '8 годин · Приватне авто · Пальне включено',
        price: '€350',
        summary: 'Камара-ді-Лобуш, скляний балкон Кабу-Жиран, лавровий ліс Фанал, скелі Рібейра-да-Жанела, басейни Порту-Моніш і чорний пляж Сейшал.',
        bullets: [
          'Порядок точок підлаштовуємо під туман у Фаналі й сонце на півночі',
          'Смачний традиційний обід (ешпетада або свіжа риба)',
          '9-місний мінівен Mercedes для компаній 5–8 гостей',
        ],
      },
      {
        title: 'Західна Мадейра + 4K дрон-зйомка',
        meta: '8 годин · Приватне авто + DJI Mini 4 Pro',
        price: '€450',
        summary: 'Повний Західний маршрут плюс плавні 4K-прольоти дрону над лісом Фанал, скелями Сейшала та океанськими оглядовими (сирі файли наступного дня).',
        bullets: [
          'Аерозйомка вас у найвідоміших локаціях Заходу Мадейри',
          'Вертикальні Reels і горизонтальне 4K протягом 24 годин',
          'Без поспіху — більше часу там, де вам найбільше подобається',
        ],
      },
    ],
    whyTitle: 'Чому Західну Мадейру варто дивитись із приватним гідом?',
    whyPoints: [
      { title: 'Без хвилі туристичних автобусів об 11:00', text: 'Групові автобуси їздять одним і тим самим колом. Ми змінюємо порядок зупинок, щоб у Фаналі й Сейшалі було спокійно.' },
      { title: 'Купайтеся скільки захочете', text: 'Хочете годину поплавати в лавових басейнах Порту-Моніш чи довше погуляти в лісі Фанал? Графік повністю під вас.' },
      { title: 'Секретні оглядові північного узбережжя', text: 'Окрім головних локацій, заїжджаємо на тихі скелі та прибережні водоспади, куди великі автобуси не заїжджають.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Погода на Заході наживо',
      title: 'Дивитись живу вебкамеру Порту-Моніш',
      text: 'Перевірте хвилі Атлантики, сонце та стан вулканічних басейнів на північному заході острова просто зараз.',
      href: '/cameras/porto-moniz',
      cta: 'Відкрити камеру Порту-Моніш →',
    },
    faqTitle: 'Питання про екскурсію Західною Мадейрою',
    faqs: [
      {
        q: 'Чи зможемо ми покупатися в природних басейнах Порту-Моніш?',
        a: 'Так! Беріть купальники й рушник — ми залишаємо комфортний час для купання, коли океан спокійний.',
      },
      {
        q: 'Чи завжди в лісі Фанал є туман?',
        a: 'Ні, туман залежить від висоти хмар. Ми дивимось живу погоду й підбираємо найкращий час для візиту у Фанал.',
      },
      {
        q: 'Чи включені квитки на Кабу-Жиран або в басейни Порту-Моніш?',
        a: 'Невеликі офіційні входи (€2–€3) та ваш обід оплачуються окремо на місці, щоб ви платили лише за те, що оберете.',
      },
    ],
    ctaTitle: 'Забронюйте приватну екскурсію Західною Мадейрою',
    ctaSubtitle: 'Напишіть Алексу у WhatsApp або Telegram ваші дати й кількість гостей — погодимо ідеальний день.',
    whatsappText: 'Привіт, Алексе! Хочу забронювати приватну екскурсію Західною Мадейрою (Фанал, Сейшал, Порту-Моніш).',
  },

  'east-madeira': {
    slug: 'east-madeira',
    navTitle: 'Екскурсія Східна Мадейра',
    cardTag: 'Схід · Гори · Сантана · Сан-Лоренсу',
    cardSummary: 'Приватний тур Східною Мадейрою (8 год): Піку-ду-Аріейру, прогулянка до Балкоеш, трикутні будиночки Сантани та мис Сан-Лоренсу.',
    seoTitle: 'Східна Мадейра з гідом: Піку-ду-Аріейру та Сантана',
    seoDescription: 'Індивідуальна екскурсія Східною Мадейрою (8 год) із Фуншала: Піку-ду-Аріейру (1818 м), Рібейру-Фріу та Балкоеш, Сантана, Порту-да-Круш і мис Понта-де-Сан-Лоренсу. Від €350.',
    breadcrumbPage: 'Східна Мадейра',
    heroEyebrow: 'Мадейра · Східний маршрут і гірські вершини',
    heroTitle: 'Приватна екскурсія Східною Мадейрою — Піку-ду-Аріейру, Сантана та вулканічний мис',
    heroSubtitle: 'Від гірського хребта на висоті 1818 м над хмарами до лаврових долин, знаменитих трикутних будиночків Сантани, рому в Порту-да-Круш та драматичних вулканічних скель Понта-де-Сан-Лоренсу.',
    heroImage: IMAGES.east,
    heroImageAlt: 'Вулканічний півострів Понта-де-Сан-Лоренсу під час екскурсії Східною Мадейрою',
    primaryCta: 'Забронювати Східний маршрут →',
    secondaryCta: 'Гід по Понта-де-Сан-Лоренсу',
    secondaryHref: '/explore/ponta-de-sao-lourenco',
    highlights: [
      { value: 'Від 1818 м до океану', label: 'Піку-ду-Аріейру, лавровий ліс і вулканічний східний мис' },
      { value: 'Легка левада Балкоеш', label: 'Опційна рівна прогулянка 45 хв до панорамного балкону' },
      { value: '€350 / €450', label: 'Фіксована ціна за авто (1–4 гостя) · опція 4K дрону' },
      { value: '1–8 гостей', label: 'Авто або 9-місний мінівен Mercedes · готель або порт' },
    ],
    optionsTitle: 'Варіанти приватної екскурсії Східною Мадейрою',
    optionsSubtitle: 'Приватно, гнучко і з урахуванням реальної видимості в горах.',
    options: [
      {
        title: 'Класичний Схід Мадейри та вершини (1–4 гостя)',
        meta: '8 годин · Приватне авто · Пальне включено',
        price: '€350',
        summary: 'Піку-ду-Аріейру, Рібейру-Фріу та Балкоеш, традиційні будиночки Сантани, скляна платформа Гіндаште, Порту-да-Круш і мис Сан-Лоренсу.',
        bullets: [
          'Час підйому на Піку-ду-Аріейру підбираємо за живою вебкамерою',
          'За бажанням — дегустація місцевого рому на фабриці North Mills',
          'Автентичний обід подалі від автобусних груп',
        ],
      },
      {
        title: 'Східна Мадейра + 4K дрон-зйомка',
        meta: '8 годин · Приватне авто + DJI Mini 4 Pro',
        price: '€450',
        summary: 'Весь маршрут Сходу та гір плюс кінематографічні 4K-кадри з дрону в дозволених видових локаціях, із сирими файлами наступного дня.',
        bullets: [
          '4K аерозйомка вас на тлі скель сходу та гірських хребтів',
          'Сирі вертикальні й горизонтальні відео протягом 24 годин',
          'За бажанням можемо стартувати на світанку з Піку-ду-Аріейру',
        ],
      },
    ],
    whyTitle: 'Чому варто обрати приватний тур Східною Мадейрою?',
    whyPoints: [
      { title: 'Приїжджаємо на Піку-ду-Аріейру в чисте вікно', text: 'Хмари в горах рухаються швидко. За живими камерами ми заїжджаємо на вершину саме тоді, коли відкривається панорама.' },
      { title: 'Легкий хайкінг + авто-екскурсія в один день', text: 'Прогулянка рівною левадою до Балкоеш займає 45 хв і дарує краєвид на найвищі піки острова без фізичного перевантаження.' },
      { title: 'Два контрастні світи за один день', text: 'Зранку — соковиті зелені гори й ліс Лаурісільва, а після обіду — суворі марсіанські скелі півострова Понта-де-Сан-Лоренсу.' },
    ],
    relatedLiveLink: {
      eyebrow: 'Гід по східному мису',
      title: 'Подивитись гід по Понта-де-Сан-Лоренсу',
      text: 'Координати, прогноз вітру та поради щодо прогулянки на східному півострові Мадейри.',
      href: '/explore/ponta-de-sao-lourenco',
      cta: 'Відкрити гід Сан-Лоренсу →',
    },
    faqTitle: 'Питання про екскурсію Східною Мадейрою',
    faqs: [
      {
        q: 'Наскільки складна прогулянка до Балкоеш під час туру?',
        a: 'Це один із найлегших маршрутів на Мадейрі — рівна широка стежка крізь лавровий ліс, близько 40–45 хвилин туди й назад.',
      },
      {
        q: 'Чи можна почати Східний маршрут зі світанку на Піку-ду-Аріейру?',
        a: 'Так! Старт на світанку з Піку-ду-Аріейру і продовження Сходом Мадейри — одна з найпопулярніших комбінацій.',
      },
      {
        q: 'Чи підходить Східна Мадейра для сімей із дітьми або літніх гостей?',
        a: 'Так, більшість оглядових доступні прямо біля авто, а пішохідні відрізки на кшталт Балкоеш — за вашим бажанням.',
      },
    ],
    ctaTitle: 'Забронюйте приватну екскурсію Східною Мадейрою',
    ctaSubtitle: 'Напишіть Алексу у WhatsApp або Telegram ваші дати й готель — сплануємо ідеальний день Сходом острова.',
    whatsappText: 'Привіт, Алексе! Хочу забронювати приватну екскурсію Східною Мадейрою (Піку-ду-Аріейру, Сантана, Сан-Лоренсу).',
  },
};

export const privateGuideSubpages: Record<Locale, Record<GuideSubpageSlug, GuideSubpageCopy>> = {
  en: EN_SUBPAGES,
  uk: UK_SUBPAGES,
  pt: PT_SUBPAGES,
  de: DE_SUBPAGES,
  fr: FR_SUBPAGES,
  es: ES_SUBPAGES,
  pl: PL_SUBPAGES,
  ru: {
    'sunrise-tour': {
      slug: 'sunrise-tour',
      navTitle: 'Рассвет на Пику-ду-Ариейру',
      cardTag: 'Рассвет · 1818 м',
      cardSummary: 'Индивидуальный ранний выезд с проверкой инверсии облаков по живым камерам, смотровые без толп и опция 4K-дрона.',
      seoTitle: 'Рассвет на Пику-ду-Ариейру — частный тур на Мадейре',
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
      seoTitle: 'Экскурсии из круизного порта Фуншала — гид Мадейра',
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
      seoTitle: 'Частный водитель-гид на Мадейре — тур без аренды авто',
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
    'photo-drone-tour': {
      slug: 'photo-drone-tour',
      navTitle: 'Фототур и 4K съемка с дрона на Мадейре',
      cardTag: 'Фото · Дрон 4K · Предложение руки',
      cardSummary: 'Индивидуальный фототур и 4K-съемка с дрона в лесу Фанал, на черном пляже Сейшал и горных хребтах — для пар, блогов и предложений руки.',
      seoTitle: 'Фототур и 4K-дрон на Мадейре — Фанал, Сейшал и скалы',
      seoDescription: 'Индивидуальный фототур и 4K съемка с дрона на Мадейре с Алексом: туман в лесу Фанал, черный песок Сейшала, золотой свет на утесах. Исходники 4K на следующий день · €450.',
      breadcrumbPage: 'Фототур и 4K дрон-съемка',
      heroEyebrow: 'Мадейра · Фототур, Reels и 4K дрон-съемка',
      heroTitle: 'Индивидуальный фототур и 4K дрон-съемка на Мадейре — Фанал, скалы и золотой свет',
      heroSubtitle: 'Без штативов на ветру и приезда в Фанал в жесткое полуденное солнце. Ловим правильный туман и золотой час по живым вебкамерам, снимая вас на 4K DJI Mini 4 Pro и в живых естественных кадрах.',
      heroImage: IMAGES.photoDrone,
      heroImageAlt: 'Лавровый лес Фанал в мягком золотом тумане во время фототура по Мадейре',
      primaryCta: 'Спланировать фото- и дрон-день →',
      secondaryCta: 'Гид по лесу Фанал',
      secondaryHref: '/explore/fanal-forest',
      highlights: [
        { value: 'DJI Mini 4 Pro', label: 'Нативное 4K 60fps вертикально для Reels и горизонтально' },
        { value: 'Файлы завтра', label: 'Все исходные 4K-видео и фото присылаю уже через 24 часа' },
        { value: 'Маршрут под свет', label: 'Туман в Фанале, волны Сейшала и скалы по вебкамерам' },
        { value: '€450 за весь день', label: '8 часов личного авто + гид + 4K дрон (1–4 гостя)' },
      ],
      optionsTitle: 'Форматы фото- и дрон-тура на Мадейре',
      optionsSubtitle: 'Идеально для пар, предложения руки, соло-путешественников и блогеров, которым нужен кинематографичный результат.',
      options: [
        {
          title: 'Полный день: Фототур + 4K дрон-съемка (8 ч)',
          meta: 'Личное авто (1–4 гостя) · Исходники завтра',
          price: '€450',
          summary: '8 часов по самым фотогеничным локациям Мадейры (лес Фанал, черный пляж Сейшал, прибрежные скалы или горные хребты) с легальной 4K-аэросъемкой.',
          bullets: [
            'Время выезда и порядок точек под реальную погоду и свет',
            'Легкие подсказки по естественному движению — без скованного позирования',
            'Все исходные вертикальные и горизонтальные 4K-кадры на следующий день',
          ],
        },
        {
          title: 'Предложение руки / Love Story / Монтаж Reels под ключ',
          meta: 'Индивидуальный тайминг · Рассвет или золотой час',
          price: 'По запросу',
          summary: 'Тайная организация предложения руки над облаками или в Фанале, парная съемка на нескольких локациях или цветокоррекция и монтаж Reels/4K.',
          bullets: [
            'Подбор тихой точки без туристов и точный расчет света',
            'Опциональный монтаж и цветокоррекция Reels или 4K-фильма',
            '9-местный минивэн Mercedes для большой компании или команды',
          ],
        },
      ],
      whyTitle: 'Почему гид + оператор дрона выгоднее обычной фотосессии',
      whyPoints: [
        { title: 'Ловим настоящий туман в Фанале', text: 'Лес Фанал выглядит магически в дымке и плоско в полдень. По живым камерам мы приезжаем именно в правильное атмосферное окно.' },
        { title: 'Легальные полеты по правилам ANAC/AAN', text: 'На Мадейре есть строгие запретные зоны возле аэропорта и заповедников. Я беру на себя все проверки воздушного пространства.' },
        { title: 'Транспорт + гид + 4K съемка в одном', text: 'Вместо отдельных расходов на водителя, гида и оператора вы получаете спокойный приватный день за €450 всего.' },
      ],
      relatedLiveLink: {
        eyebrow: 'Культовая фотолокация',
        title: 'Посмотреть гид по лавровому лесу Фанал',
        text: 'Координаты, советы по туману и соседние смотровые северного побережья перед вашим фотоднем.',
        href: '/explore/fanal-forest',
        cta: 'Открыть гид Фанал →',
      },
      faqTitle: 'Частые вопросы о фототуре и дрон-съемке',
      faqs: [
        {
          q: 'Снимаете ли вертикальное видео для Instagram Reels / TikTok?',
          a: 'Да! DJI Mini 4 Pro поворачивает камеру физически и снимает честное вертикальное 4K без потери качества, а также классическое горизонтальное 4K.',
        },
        {
          q: 'Поможете ли организовать сюрприз-предложение руки на Мадейре?',
          a: 'Да, помогу выбрать тихий хребет или поляну в Фанале, подсказать идеальное время света и незаметно снять момент с воздуха.',
        },
        {
          q: 'Когда мы получим отснятые материалы?',
          a: 'Ссылку на все исходные 4K-видео и фото вы получаете уже на следующий день. Монтаж и цветокоррекция возможны дополнительно.',
        },
      ],
      ctaTitle: 'Забронируйте фототур и 4K дрон-съемку на Мадейре',
      ctaSubtitle: 'Напишите Алексу в WhatsApp или Telegram ваши даты и идею съемки (пара, предложение руки, Фанал или рассвет).',
      whatsappText: 'Привет, Алекс! Интересует фототур и 4K дрон-съемка на Мадейре.',
    },
    'west-madeira': {
      slug: 'west-madeira',
      navTitle: 'Экскурсия Западная Мадейра',
      cardTag: 'Запад · Фанал · Сейшал · Порту-Мониш',
      cardSummary: 'Индивидуальный тур по Западной Мадейре (8 ч): Кабу-Жиран, лавровый лес Фанал, черный пляж Сейшал и лавовые бассейны Порту-Мониш.',
      seoTitle: 'Западная Мадейра с гидом: Фанал, Сейшал, Порту-Мониш',
      seoDescription: 'Индивидуальная экскурсия по Западной Мадейре (8 ч) из Фуншала: Камара-ди-Лобуш, Кабу-Жиран, лес Фанал, черный пляж Сейшал и природные бассейны Порту-Мониш. От €350 за авто.',
      breadcrumbPage: 'Западная Мадейра',
      heroEyebrow: 'Мадейра · Классический Западный маршрут',
      heroTitle: 'Индивидуальная экскурсия по Западной Мадейре — Фанал, Сейшал и бассейны Порту-Мониш',
      heroSubtitle: 'Самый разнообразный маршрут острова на 1 день: океанские обрывы, реликтовый лес Фанал ЮНЕСКО, черный вулканический песок Сейшала, водопады севера и лавовые бассейны Порту-Мониш — приватно и под живую погоду.',
      heroImage: IMAGES.west,
      heroImageAlt: 'Черный пляж Сейшал и зеленые скалы во время индивидуальной экскурсии по Западной Мадейре',
      primaryCta: 'Забронировать Западный маршрут →',
      secondaryCta: 'Живая камера Порту-Мониш',
      secondaryHref: '/cameras/porto-moniz',
      highlights: [
        { value: '8 ч приватно', label: 'В вашем темпе · встреча в отеле, FNC или порту' },
        { value: 'Все топы Запада', label: 'Фанал, черный пляж Сейшал, Порту-Мониш и Кабу-Жиран' },
        { value: '€350 / €450', label: 'За все авто (1–4 гостя) · опция 4K дрон-съемки' },
        { value: 'Без толп', label: 'Меняем порядок остановок, чтобы разминуться с автобусами' },
      ],
      optionsTitle: 'Варианты индивидуальной экскурсии по Западной Мадейре',
      optionsSubtitle: 'Фиксированная цена за весь автомобиль — не с человека.',
      options: [
        {
          title: 'Большое путешествие по Западной Мадейре (1–4 гостя)',
          meta: '8 часов · Личное авто · Топливо включено',
          price: '€350',
          summary: 'Камара-ди-Лобуш, стеклянный балкон Кабу-Жиран, лавровый лес Фанал, скалы Рибейра-да-Жанела, бассейны Порту-Мониш и черный пляж Сейшал.',
          bullets: [
            'Порядок точек подстраиваем под туман в Фанале и солнце на севере',
            'Вкусный традиционный обед (эшпетада или свежая рыба)',
            '9-местный минивэн Mercedes для компаний 5–8 гостей',
          ],
        },
        {
          title: 'Западная Мадейра + 4K дрон-съемка',
          meta: '8 часов · Личное авто + DJI Mini 4 Pro',
          price: '€450',
          summary: 'Полный Западный маршрут плюс плавные 4K-пролеты дрона над лесом Фанал, утесами Сейшала и океанскими смотровыми (исходники на следующий день).',
          bullets: [
            'Аэросъемка вас в самых известных локациях Запада Мадейры',
            'Вертикальные Reels и горизонтальное 4K в течение 24 часов',
            'Без спешки — больше времени там, где вам больше всего нравится',
          ],
        },
      ],
      whyTitle: 'Почему Западную Мадейру стоит смотреть с частным гидом?',
      whyPoints: [
        { title: 'Без волны туристических автобусов в 11:00', text: 'Групповые автобусы ездят по одному и тому же кругу. Мы меняем порядок остановок, чтобы в Фанале и Сейшале было спокойно.' },
        { title: 'Купайтесь сколько захотите', text: 'Хотите час поплавать в лавовых бассейнах Порту-Мониш или дольше погулять в лесу Фанал? График полностью под вас.' },
        { title: 'Секретные смотровые северного побережья', text: 'Кроме главных локаций, заезжаем на тихие скалы и прибрежные водопады, куда большие автобусы не заезжают.' },
      ],
      relatedLiveLink: {
        eyebrow: 'Погода на Западе в прямом эфире',
        title: 'Смотреть живую вебкамеру Порту-Мониш',
        text: 'Проверьте волны Атлантики, солнце и состояние вулканических бассейнов на северо-западе острова прямо сейчас.',
        href: '/cameras/porto-moniz',
        cta: 'Открыть камеру Порту-Мониш →',
      },
      faqTitle: 'Вопросы об экскурсии по Западной Мадейре',
      faqs: [
        {
          q: 'Сможем ли мы искупаться в природных бассейнах Порту-Мониш?',
          a: 'Да! Берите купальники и полотенце — мы оставляем комфортное время для купания, когда океан спокойный.',
        },
        {
          q: 'Всегда ли в лесу Фанал есть туман?',
          a: 'Нет, туман зависит от высоты облаков. Мы смотрим живую погоду и подбираем лучшее время для визита в Фанал.',
        },
        {
          q: 'Включены ли билеты на Кабу-Жиран или в бассейны Порту-Мониш?',
          a: 'Небольшие официальные входы (€2–€3) и ваш обед оплачиваются отдельно на месте, чтобы вы платили только за то, что выберете.',
        },
      ],
      ctaTitle: 'Забронируйте индивидуальную экскурсию по Западной Мадейре',
      ctaSubtitle: 'Напишите Алексу в WhatsApp или Telegram ваши даты и количество гостей — согласуем идеальный день.',
      whatsappText: 'Привет, Алекс! Хочу забронировать индивидуальную экскурсию по Западной Мадейре (Фанал, Сейшал, Порту-Мониш).',
    },
    'east-madeira': {
      slug: 'east-madeira',
      navTitle: 'Экскурсия Восточная Мадейра',
      cardTag: 'Восток · Горы · Сантана · Сан-Лоренсу',
      cardSummary: 'Индивидуальный тур по Восточной Мадейре (8 ч): Пику-ду-Ариейру, прогулка к Балкоеш, треугольные домики Сантаны и мыс Сан-Лоренсу.',
      seoTitle: 'Восточная Мадейра с гидом: Пику-ду-Ариейру и Сантана',
      seoDescription: 'Индивидуальная экскурсия по Восточной Мадейре (8 ч) из Фуншала: Пику-ду-Ариейру (1818 м), Рибейру-Фриу и Балкоеш, Сантана, Порту-да-Круш и мыс Понта-де-Сан-Лоренсу. От €350.',
      breadcrumbPage: 'Восточная Мадейра',
      heroEyebrow: 'Мадейра · Восточный маршрут и горные вершины',
      heroTitle: 'Индивидуальная экскурсия по Восточной Мадейре — Пику-ду-Ариейру, Сантана и мыс',
      heroSubtitle: 'От горного хребта на высоте 1818 м над облаками до лавровых долин, знаменитых треугольных домиков Сантаны, рома в Порту-да-Круш и драматичных вулканических утесов Понта-де-Сан-Лоренсу.',
      heroImage: IMAGES.east,
      heroImageAlt: 'Вулканический полуостров Понта-де-Сан-Лоренсу во время экскурсии по Восточной Мадейре',
      primaryCta: 'Забронировать Восточный маршрут →',
      secondaryCta: 'Гид по Понта-де-Сан-Лоренсу',
      secondaryHref: '/explore/ponta-de-sao-lourenco',
      highlights: [
        { value: 'От 1818 м к океану', label: 'Пику-ду-Ариейру, лавровый лес и вулканический восточный мыс' },
        { value: 'Легкая левада Балкоеш', label: 'Опциональная ровная прогулка 45 мин к панорамному балкону' },
        { value: '€350 / €450', label: 'Фиксированная цена за авто (1–4 гостя) · опция 4K дрона' },
        { value: '1–8 гостей', label: 'Авто или 9-местный минивэн Mercedes · отель или порт' },
      ],
      optionsTitle: 'Варианты индивидуальной экскурсии по Восточной Мадейре',
      optionsSubtitle: 'Приватно, гибко и с учетом реальной видимости в горах.',
      options: [
        {
          title: 'Классический Восток Мадейры и вершины (1–4 гостя)',
          meta: '8 часов · Личное авто · Топливо включено',
          price: '€350',
          summary: 'Пику-ду-Ариейру, Рибейру-Фриу и Балкоеш, традиционные домики Сантаны, стеклянная платформа Гиндаште, Порту-да-Круш и мыс Сан-Лоренсу.',
          bullets: [
            'Время подъема на Пику-ду-Ариейру подбираем по живой вебкамере',
            'По желанию — дегустация местного рома на фабрике North Mills',
            'Аутентичный обед вдали от автобусных групп',
          ],
        },
        {
          title: 'Восточная Мадейра + 4K дрон-съемка',
          meta: '8 часов · Личное авто + DJI Mini 4 Pro',
          price: '€450',
          summary: 'Весь маршрут Востока и гор плюс кинематографичные 4K-кадры с дрона в разрешенных видовых локациях, с исходниками на следующий день.',
          bullets: [
            '4K аэросъемка вас на фоне скал востока и горных хребтов',
            'Исходные вертикальные и горизонтальные видео в течение 24 часов',
            'По желанию можем стартовать на рассвете с Пику-ду-Ариейру',
          ],
        },
      ],
      whyTitle: 'Почему стоит выбрать индивидуальный тур по Восточной Мадейре?',
      whyPoints: [
        { title: 'Приезжаем на Пику-ду-Ариейру в чистое окно', text: 'Облака в горах движутся быстро. По живым камерам мы заезжаем на вершину именно тогда, когда открывается панорама.' },
        { title: 'Легкий хайкинг + авто-экскурсия в один день', text: 'Прогулка по ровной леваде к Балкоеш занимает 45 мин и дарит вид на высочайшие пики острова без физической перегрузки.' },
        { title: 'Два контрастных мира за один день', text: 'Утром — сочные зеленые горы и лес Лаурисильва, а после обеда — суровые марсианские скалы полуострова Понта-де-Сан-Лоренсу.' },
      ],
      relatedLiveLink: {
        eyebrow: 'Гид по восточному мысу',
        title: 'Посмотреть гид по Понта-де-Сан-Лоренсу',
        text: 'Координаты, прогноз ветра и советы по прогулке на восточном полуострове Мадейры.',
        href: '/explore/ponta-de-sao-lourenco',
        cta: 'Открыть гид Сан-Лоренсу →',
      },
      faqTitle: 'Вопросы об экскурсии по Восточной Мадейре',
      faqs: [
        {
          q: 'Насколько сложная прогулка к Балкоеш во время тура?',
          a: 'Это один из самых легких маршрутов на Мадейре — ровная широкая тропа сквозь лавровый лес, около 40–45 минут туда и обратно.',
        },
        {
          q: 'Можно ли начать Восточный маршрут с рассвета на Пику-ду-Ариейру?',
          a: 'Да! Старт на рассвете с Пику-ду-Ариейру и продолжение по Востоку Мадейры — одна из самых популярных комбинаций.',
        },
        {
          q: 'Подходит ли Восточная Мадейра для семей с детьми или пожилых гостей?',
          a: 'Да, большинство смотровых доступны прямо у авто, а пешие отрезки вроде Балкоеш — по вашему желанию.',
        },
      ],
      ctaTitle: 'Забронируйте индивидуальную экскурсию по Восточной Мадейре',
      ctaSubtitle: 'Напишите Алексу в WhatsApp или Telegram ваши даты и отель — спланируем идеальный день по Востоку острова.',
      whatsappText: 'Привет, Алекс! Хочу забронировать индивидуальную экскурсию по Восточной Мадейре (Пику-ду-Ариейру, Сантана, Сан-Лоренсу).',
    },
  },
};
