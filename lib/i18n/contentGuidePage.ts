import type { Locale } from './config';

export type PackageId = 'day-tour' | 'drone-tour' | 'custom';

export type RouteCardCopy = {
  id: string;
  region: string;
  duration: string;
  recommended?: string;
  title: string;
  summary: string;
  stops: string[];
  priceLabel: string;
  priceSub: string;
  cta: string;
  image: string;
  alt: string;
};

export type GuidePackageCopy = {
  id: PackageId;
  badge?: string;
  name: string;
  durationTag: string;
  price: string;
  priceNote: string;
  audience: string;
  features: string[];
  cta: string;
  inquiryLabel: string;
};

export type ShowcaseSpotCopy = {
  id: string;
  telemetry: string;
  title: string;
  description: string;
  poster: string;
  videoSrc: string;
  alt: string;
};

export type EquipmentCardCopy = {
  id: 'nissan' | 'mercedes' | 'drone';
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type ContentGuideCopy = {
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  breadcrumbHome: string;
  breadcrumbPage: string;
  hero: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    pauseLabel: string;
    playLabel: string;
    imageAlt: string;
    trustItems: Array<{ value: string; label: string; href?: string }>;
  };
  about: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    paragraphs: string[];
    accordions: Array<{ title: string; body: string }>;
    mediaCaption: string;
    portraitAlt: string;
    whatsappCta: string;
    telegramCta: string;
  };
  routesSection: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    items: RouteCardCopy[];
    customBanner: {
      title: string;
      text: string;
      primaryCta: string;
      plannerCta: string;
    };
  };
  reelsSection: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    note: string;
    spots: ShowcaseSpotCopy[];
  };
  comfortSection: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    showcase: EquipmentCardCopy[];
    items: Array<{ num: string; title: string; text: string }>;
  };
  liveToolsSection: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    tools: Array<{ href: string; tag: string; title: string; text: string; cta: string }>;
  };
  pricingSection: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    mathExplainer: string;
    transportNote: string;
    items: GuidePackageCopy[];
    included: string[];
  };
  faqSection: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    showMore: string;
    showLess: string;
    items: Array<{ q: string; a: string }>;
  };
  booking: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    routeLabel: string;
    routeAny: string;
    formatLabel: string;
    guestsLabel: string;
    guestsOptions: Array<{ value: string; label: string }>;
    dateLabel: string;
    datePlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    whatsappCta: string;
    telegramCta: string;
    directHint: string;
    stickyCta: string;
    messageIntro: string;
    messageRoutePrefix: string;
    messageFormatPrefix: string;
    messageGuestsPrefix: string;
    messageDatePrefix: string;
    messageNotePrefix: string;
    messageOutro: string;
  };
};

const REEL_MEDIA = {
  pico: {
    poster: '/videos/content-guide/pico-sunrise-poster.webp',
    video: '/videos/content-guide/pico-sunrise.mp4',
  },
  fanal: {
    poster: '/videos/content-guide/fanal-mist-poster.webp',
    video: '/videos/content-guide/fanal-mist.mp4',
  },
  seixal: {
    poster: '/videos/content-guide/seixal-sunrise-poster.webp',
    video: '/videos/content-guide/seixal-sunrise.mp4',
  },
  droneRun: {
    poster: '/videos/content-guide/drone-fanal-run-poster.webp',
    video: '/videos/content-guide/drone-fanal-run.mp4',
  },
} as const;

const ROUTE_IMAGES = {
  west: '/images/optimized/explore/porto-moniz-pools-9d5f599245-720.webp',
  east: '/images/optimized/explore/ponta-de-sao-lourenco-c4c319a9bf-960.webp',
  mountains: '/images/optimized/explore/pico-do-arieiro-5cf02fe1bb-720.webp',
  north: '/images/optimized/explore/praia-do-porto-do-seixal-bef3da2414-960.webp',
  southwest: '/images/optimized/explore/anjos-waterfall-a3a56eeae7-960.webp',
  content: '/images/optimized/explore/fanal-forest-15d2c180fa-960.webp',
} as const;

const GEAR_IMAGES = {
  nissan: '/images/content-guide/nissan-qashqai.webp',
  mercedes: '/images/content-guide/mercedes-minivan.webp',
  drone: '/images/content-guide/dji-mini-4-pro.webp',
} as const;

export const contentGuideCopy: Record<Locale, ContentGuideCopy> = {
  uk: {
    navLabel: 'Гід і дрон-зйомка',
    seoTitle: 'Приватний контент-гід і дрон-зйомка на Мадейрі — Алекс',
    seoDescription:
      'Індивідуальні маршрути Мадейрою під живі вебкамери та правильне світло з Алексом: 8 годин — €200, зі зйомкою з дрону — €300 (сирі кадри наступного дня). До 8 гостей.',
    breadcrumbHome: 'Головна',
    breadcrumbPage: 'Гід і дрон-зйомка',
    hero: {
      eyebrow: 'Мадейра · Приватний контент-гід і дрон 4K',
      titleLead: 'Індивідуальні поїздки та дрон-зйомка — ',
      titleAccent: 'у правильний час на Мадейрі',
      subtitle:
        'Авторські маршрути без натовпів і поспіху під живу погоду за вебкамерами острова. Забираю біля готелю (до 8 гостей) і за бажанням знімаю вас із дрону.',
      primaryCta: 'Перевірити вільні дати →',
      secondaryCta: 'Дивитись маршрути →',
      pauseLabel: 'Пауза фонового відео',
      playLabel: 'Відтворити фонове відео',
      imageAlt: 'Світанок і узбережжя Мадейри в м’якому світлі',
      trustItems: [
        { value: '€200 / €300', label: 'За весь день (8 год) для вашої компанії, а не з людини', href: '#pricing' },
        { value: 'Live-камери', label: 'Маршрут під живу погоду, хмари й чисте світло', href: '#live-tools' },
        { value: '4K Дрон', label: 'Аерозйомка вас у локаціях + сирі кадри наступного дня', href: '#reels' },
        { value: '1–8 гостей', label: 'Моє 5-місне авто або 9-місний мінівен в оренду', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'Про гіда',
      titleLead: 'Радий знайомству! Я — ',
      titleAccent: 'Алекс',
      paragraphs: [
        'Я живу на Мадейрі і створив Madeira Live Cams саме тому, що тут за 15 хвилин їзди погода може змінитись із суцільного туману на ідеальне сонце. Щодня відстежую живі камери, вітер і хмарність по всьому острову.',
        'Я не проводжу шаблонних екскурсій «по 5 хвилин на зупинку». Мій підхід — привести вас у найкращу точку острова саме в правильну годину і зафіксувати це з висоти дрону, щоб ви привезли додому живі кадри рівня кіно.',
      ],
      accordions: [
        {
          title: 'Маршрут за живими камерами, а не навмання',
          body: 'Напередодні та вранці перед виїздом перевіряю інверсію хмар, туман у Фаналі та вітер на вершинах. Якщо на півночі дощить — змінюємо порядок зупинок так, щоб зловити найкраще світло.',
        },
        {
          title: 'Зйомка з дрону 4K + сирі кадри вже завтра',
          body: 'Знаю безпечні й дозволені зони для польотів на Мадейрі. Знімаю вас у русі без незручного позування, передаю всі сирі фото й відео наступного дня, а монтаж Reels/4K можемо додати за домовленістю.',
        },
        {
          title: 'Ваш день — у вашому темпі',
          body: 'Тільки ви та ваша компанія. Хочете затриматись на світанку, випити кави з видом на океан чи зробити додатковий дубль з дрону — підлаштовуємо день під вас.',
        },
        {
          title: 'Зручний трансфер для 1–8 гостей',
          body: 'Забираю та повертаю до вашого готелю чи апартаментів. До 4 гостей їдемо на моєму 5-місному авто; для компанії 5–8 людей організую оренду 9-місного мінівена.',
        },
      ],
      mediaCaption: 'Алекс · автор Madeira Live Cams · Мадейра',
      portraitAlt: 'Алекс — приватний контент-гід на Мадейрі на фоні бананової плантації',
      whatsappCta: 'Написати у WhatsApp →',
      telegramCta: 'Написати в Telegram →',
    },
    routesSection: {
      eyebrow: 'Напрямки та маршрути',
      titleLead: 'Авторські маршрути Мадейрою — ',
      titleAccent: 'у вашому темпі',
      subtitle:
        'Кожен напрямок — основа на 8 годин. Перед виїздом адаптуємо порядок точок під реальну погоду й світло, щоб ви побачили максимум без натовпів.',
      items: [
        {
          id: 'west',
          region: 'Захід',
          duration: '8 год',
          recommended: 'Рекомендую',
          title: 'Велика подорож Західною Мадейрою',
          summary: 'Оглядові над океаном, містичний лавровий ліс Фанал у правильній димці, чорний пляж Сейшал і лавові басейни Порту-Моніш.',
          stops: ['Фанал', 'Сейшал', 'Порту-Моніш'],
          priceLabel: '€200 · €300 з дроном',
          priceSub: 'за весь день · приватно',
          cta: 'Обрати маршрут →',
          image: ROUTE_IMAGES.west,
          alt: 'Природні басейни Порту-Моніш на заході Мадейри',
        },
        {
          id: 'east',
          region: 'Схід',
          duration: '8 год',
          recommended: 'Рекомендую',
          title: 'Схід Мадейри: вершини та вулканічний мис',
          summary: 'Піку-ду-Аріейру над хмарами, драматичні скелі Понта-де-Сан-Лоренсу, оглядові північного сходу та Порту-да-Круш.',
          stops: ['Піку-ду-Аріейру', 'Сан-Лоренсу', 'Порту-да-Круш'],
          priceLabel: '€200 · €300 з дроном',
          priceSub: 'за весь день · приватно',
          cta: 'Обрати маршрут →',
          image: ROUTE_IMAGES.east,
          alt: 'Півострів Понта-де-Сан-Лоренсу на сході Мадейри',
        },
        {
          id: 'mountains',
          region: 'Гори · Світанок',
          duration: '8 год',
          title: 'Світанок над хмарами та гірські хребти',
          summary: 'Ранній виїзд на Піку-ду-Аріейру під чисту інверсію хмар, оглядові високогір’я та спокійна прогулянка до Балкоеш.',
          stops: ['Піку-ду-Аріейру', 'Балкоеш', 'Гірські перевали'],
          priceLabel: '€200 · €300 з дроном',
          priceSub: 'за весь день · приватно',
          cta: 'Обрати маршрут →',
          image: ROUTE_IMAGES.mountains,
          alt: 'Гірський хребет Піку-ду-Аріейру над хмарами',
        },
        {
          id: 'north',
          region: 'Північ',
          duration: '8 год',
          title: 'Дикий північ: скелі, океан і водоспади',
          summary: 'Зелені урвища Сейшала та Сан-Вісенте, прибережні водоспади й панорамні майданчики без перевантажених зупинок.',
          stops: ['Сейшал', 'Сан-Вісенте', 'Водоспади півночі'],
          priceLabel: '€200 · €300 з дроном',
          priceSub: 'за весь день · приватно',
          cta: 'Обрати маршрут →',
          image: ROUTE_IMAGES.north,
          alt: 'Чорний пляж Сейшал і зелені скелі півночі Мадейри',
        },
        {
          id: 'southwest',
          region: 'Південний захід',
          duration: '8 год',
          title: 'Сонячний південний захід та захід сонця',
          summary: 'Понта-ду-Сол, водоспад Анжуш, спокійне узбережжя й тепле вечірнє світло на західних скелях острова.',
          stops: ['Понта-ду-Сол', 'Водоспад Анжуш', 'Західні скелі'],
          priceLabel: '€200 · €300 з дроном',
          priceSub: 'за весь день · приватно',
          cta: 'Обрати маршрут →',
          image: ROUTE_IMAGES.southwest,
          alt: 'Водоспад Анжуш на південному узбережжі Мадейри',
        },
        {
          id: 'content-day',
          region: 'Контент · Дрон',
          duration: 'Гнучко',
          title: 'Індивідуальний контент-день (пари, блог, бренд)',
          summary: 'Будуємо день виключно під найкраще світло й ваші ідеї: пропозиція руки, love story, відео для блогу чи монтаж Reels/4K.',
          stops: ['Сценарій під світло', 'Дрон 4K', 'Сирі + монтаж'],
          priceLabel: 'За запитом',
          priceSub: '1–8 гостей · авто або мінівен',
          cta: 'Обговорити ідею →',
          image: ROUTE_IMAGES.content,
          alt: 'Лавровий ліс Фанал у м’якому світлі на Мадейрі',
        },
      ],
      customBanner: {
        title: 'Хочете свій власний маршрут по Мадейрі?',
        text: 'Оберіть цікаві точки у нашому інтерактивному планувальнику або просто напишіть мені — я зберу оптимальний день під ваші дати й погоду.',
        primaryCta: 'Зібрати маршрут з Алексом →',
        plannerCta: 'Відкрити планувальник поїздки',
      },
    },
    reelsSection: {
      eyebrow: 'Живий шоуріл',
      titleLead: 'Кадри, зняті на Мадейрі — ',
      titleAccent: 'коли приїжджаєш вчасно',
      subtitle:
        'Одне й те саме місце о 07:00 і о 13:00 — це дві різні планети. Нижче реальні відео з острова: світанок над хмарами, промені у Фаналі, золоті хвилі Сейшала та живий кадр із дрону.',
      note: 'Усі відео вище зняті на Мадейрі — жодного стокового кадру.',
      spots: [
        {
          id: 'pico',
          telemetry: '06:40 · 1771 М · НАД ХМАРАМИ',
          title: 'Світанок над морем хмар із людьми',
          description: 'Перевіряємо інверсію хмар по камерах до виїзду, щоб зустріти чистий світанок на гірському хребті без натовпів.',
          poster: REEL_MEDIA.pico.poster,
          videoSrc: REEL_MEDIA.pico.video,
          alt: 'Люди зустрічають світанок над морем хмар на Піку-ду-Аріейру на Мадейрі',
        },
        {
          id: 'fanal',
          telemetry: '09:15 · 1145 М · ПРОМЕНІ В ТУМАНІ',
          title: 'Лавровий ліс Фанал у живій димці',
          description: 'Ловимо вікно з туманом і променями сонця крізь вікові дерева, поки парковка ще вільна.',
          poster: REEL_MEDIA.fanal.poster,
          videoSrc: REEL_MEDIA.fanal.video,
          alt: 'Древній лавровий ліс Фанал у сонячному тумані на Мадейрі',
        },
        {
          id: 'seixal',
          telemetry: '07:30 · ПІВНІЧ · ЗОЛОТІ ХВИЛІ',
          title: 'Чорний пісок Сейшала на світанку',
          description: 'Золоте віддзеркалення сонця на мокрому вулканічному піску та м’які хвилі Атлантики.',
          poster: REEL_MEDIA.seixal.poster,
          videoSrc: REEL_MEDIA.seixal.video,
          alt: 'Золотий світанок на чорному пляжі Сейшал на Мадейрі',
        },
        {
          id: 'drone-run',
          telemetry: 'DJI MINI 4 PRO · ФАНАЛ · ВИ В РУСІ',
          title: 'Живий проліт дрону над галявиною Фанал',
          description: 'Плавний 4K-проліт із вами в центрі кадру: легкий природний рух без незручного позування та штативів.',
          poster: REEL_MEDIA.droneRun.poster,
          videoSrc: REEL_MEDIA.droneRun.video,
          alt: 'Аерозйомка з дрону DJI Mini 4 Pro — дівчата біжать сонячною галявиною Фанал на Мадейрі',
        },
      ],
    },
    comfortSection: {
      eyebrow: 'Логістика і комфорт',
      titleLead: 'Усе продумано, щоб ви ',
      titleAccent: 'просто насолоджувались днем',
      subtitle:
        'Гірські серпантини, пошук парковок, мінливі хмари й налаштування дрону я беру на себе — вам лишається прожити день і забрати круті кадри.',
      showcase: [
        {
          id: 'nissan',
          tag: '1–4 ГОСТЯ · ВЛАСНЕ АВТО',
          title: 'Nissan Qashqai e-Power',
          description: 'Тихий сучасний кросовер із панорамним дахом — м’який хід на гірських серпантинах і достатньо простору для вашої компанії.',
          image: GEAR_IMAGES.nissan,
          alt: 'Білий Nissan Qashqai e-Power для приватних поїздок Мадейрою',
        },
        {
          id: 'mercedes',
          tag: '5–8 ГОСТЕЙ · 9 МІСЦЬ',
          title: 'Mercedes-Benz Minivan',
          description: 'Для великої компанії або двох сімей організую просторий 9-місний Mercedes-Benz в оренду на день маршруту.',
          image: GEAR_IMAGES.mercedes,
          alt: 'Білий 9-місний мінівен Mercedes-Benz на Мадейрі',
        },
        {
          id: 'drone',
          tag: '4K 60FPS · ВЕРТИКАЛЬ І ГОРИЗОНТАЛЬ',
          title: 'DJI Mini 4 Pro',
          description: 'Компактний і тихий дрон із нативною вертикальною зйомкою для Reels та чітким 4K-відео над скелями й хмарами.',
          image: GEAR_IMAGES.drone,
          alt: 'Дрон DJI Mini 4 Pro у польоті над скелями Мадейри',
        },
      ],
      items: [
        { num: '01', title: 'Зустріч і повернення біля житла', text: 'Забираю біля вашого готелю чи апартаментів і привожу назад після завершення дня.' },
        { num: '02', title: 'Авто для 1–4 або мінівен для 5–8 гостей', text: 'Для невеликих компаній їдемо на моєму 5-місному авто; для 5–8 людей організую оренду 9-місного мінівена.' },
        { num: '03', title: 'Живий контроль погоди й світла', text: 'Стежу за камерами острова в реальному часі — їдемо туди, де зараз ясно, комфортно і найкращий кадр.' },
        { num: '04', title: 'Безпечна й легальна робота дрону', text: 'Дотримуюсь правил Португалії (ANAC/AAN) і знаю дозволені локації для виразної аерозйомки.' },
        { num: '05', title: 'Природна зйомка без напруги', text: 'Не треба вміти позувати — підкажу прості живі рухи, які з висоти дрону виглядають як кіно.' },
        { num: '06', title: 'Сирі файли вже завтра', text: 'Наступного дня надсилаю посилання на всі сирі фото й відео; за бажанням додатково монтуємо Reels або 4K.' },
      ],
    },
    liveToolsSection: {
      eyebrow: 'Живі інструменти Madeira Live Cams',
      titleLead: 'Подивіться прямо зараз, ',
      titleAccent: 'де на острові сонце',
      subtitle:
        'Саме цими інструментами я користуюсь щоранку перед виїздом, щоб не возити гостей у глухий туман.',
      tools: [
        {
          href: '/live-cams',
          tag: 'LIVE',
          title: 'Живі вебкамери Мадейри',
          text: 'Реальна картинка з узбережжя, гірських перевалів і популярних оглядових просто зараз.',
          cta: 'Відкрити камери →',
        },
        {
          href: '/#weather-map',
          tag: 'СВІТАНОК · ХМАРИ',
          title: 'Прогноз світанків і погоди',
          text: 'Оцінка видимості, хмарності та вітру на ключових вершинах і узбережжі острова.',
          cta: 'Перевірити погоду →',
        },
        {
          href: '/trip-plan',
          tag: 'МАРШРУТ',
          title: 'Планувальник поїздки',
          text: 'Зберіть точки, які хочете побачити, і надішліть мені — перетворимо їх на готовий день.',
          cta: 'Спланувати точки →',
        },
      ],
    },
    pricingSection: {
      eyebrow: 'Вартість і умови',
      titleLead: 'Прозорі ціни — ',
      titleAccent: 'що входить у вартість',
      mathExplainer:
        'Вартість вказана за весь 8-годинний день і всю вашу компанію (до 4 гостей у моєму авто), а не з людини. Приклад для 4 гостей: €200 ÷ 4 = €50 з людини; з дрон-зйомкою: €300 ÷ 4 = €75 з людини. Обід та платні входи/збори троп оплачуються окремо.',
      transportNote:
        'Для компанії від 5 до 8 гостей я організую оренду 9-місного мінівена на день поїздки — повну суму узгоджуємо прозоро ще до бронювання.',
      items: [
        {
          id: 'day-tour',
          name: 'Маршрут у правильний час',
          durationTag: '8 годин · приватно',
          price: '€200',
          priceNote: 'за всю компанію · 1–4 гостя у моєму авто',
          audience: 'Повний день найкращими локаціями острова під живу погоду та світло без натовпів.',
          features: [
            '8 годин приватної поїздки у вашому темпі',
            'Динамічний маршрут за вебкамерами та прогнозом',
            'Зустріч і повернення біля вашого готелю',
            'Локальні поради щодо ресторанів і оглядових',
          ],
          cta: 'Обрати дату →',
          inquiryLabel: 'Маршрут у правильний час (8 год, €200)',
        },
        {
          id: 'drone-tour',
          badge: 'Рекомендую',
          name: 'Маршрут + зйомка з дрону',
          durationTag: '8 годин · сирі файли завтра',
          price: '€300',
          priceNote: 'за всю компанію · 1–4 гостя у моєму авто',
          audience: 'Ідеальний день по острову + аерозйомка вас із дрону в топових локаціях.',
          features: [
            'Усе з формату «Маршрут у правильний час» (8 год)',
            'Зйомка вас із дрону в дозволених видових точках',
            'Підказки по природному руху без напруженого позування',
            'Усі сирі фото та відео передаю вже наступного дня',
            'Монтаж готових Reels / 4K-ролика — за домовленістю',
          ],
          cta: 'Обрати тур із дроном →',
          inquiryLabel: 'Маршрут + зйомка з дрону (8 год, €300)',
        },
        {
          id: 'custom',
          name: 'Індивідуальний запит',
          durationTag: 'Гнучкий формат',
          price: 'За запитом',
          priceNote: '5–8 гостей · мінівен · спецзйомка · монтаж',
          audience: 'Компанії 5–8 людей, пропозиція руки, світанки, зйомка для блогу чи монтаж під ключ.',
          features: [
            'Оренда 9-місного мінівена для компанії 5–8 гостей',
            'Окремий виїзд на світанок/захід сонця або кілька днів',
            'Сценарій під love story, блог або особистий бренд',
            'Кольорокорекція та монтаж вертикальних Reels і 4K-відео',
          ],
          cta: 'Обговорити запит →',
          inquiryLabel: 'Індивідуальний запит',
        },
      ],
      included: [
        'Зустріч біля готелю чи апартаментів і повернення назад',
        '8 годин приватного дня лише для вашої компанії',
        'Гнучкий маршрут за живими вебкамерами Мадейри',
        'Сирі фото/відео з дрону наступного дня (у пакеті €300)',
      ],
    },
    faqSection: {
      eyebrow: 'Запитання та відповіді',
      titleLead: 'Що найчастіше запитують ',
      titleAccent: 'перед поїздкою',
      showMore: 'Показати ще запитання',
      showLess: 'Згорнути додаткові запитання',
      items: [
        {
          q: '€200 або €300 — це ціна з однієї людини чи за всю компанію?',
          a: 'Це ціна за весь 8-годинний день і всю вашу компанію (до 4 гостей у моєму 5-місному авто). Наприклад, якщо вас четверо, день без дрону виходить €50 з людини, а зі зйомкою з дрону — €75 з людини.',
        },
        {
          q: 'Чи можна поїхати одному або вдвох? Чи будуть у машині інші туристи?',
          a: 'Звісно, можна одному або вдвох — це 100% приватна поїздка, жодних сторонніх людей у машині не буде.',
        },
        {
          q: 'Що робимо, якщо в день туру сильний вітер або дощ і дрон не може летіти?',
          a: 'На Мадейрі мікроклімати змінюються кожні 20 хвилин їзди — саме тому ми дивимось живі вебкамери й їдемо туди, де ясно й спокійно. Якщо сильний вітер зробить польоти небезпечними по всьому острову, ми перенесемо дату або перейдемо на формат €200 без дрону.',
        },
        {
          q: 'Чи легально літати дроном на Мадейрі?',
          a: 'Так, за дотримання правил Португалії (ANAC/AAN) та зон обмежень біля аеропорту й заповідників. Я знаю дозволені й безпечні точки — вам не потрібно розбиратися в картах повітряного простору.',
        },
        {
          q: 'Ми ніколи не позували на камеру — чи виглядатиме відео природно?',
          a: 'З висоти дрону найкраще виглядають живі рухи: ви йдете стежкою, тримаєтесь за руки, дивитись на океан. Я підкажу прості природні дії, без незручного позування.',
        },
        {
          q: 'Які саме файли входять у €300 і чи можна замовити готовий монтаж Reels?',
          a: 'У €300 входять усі вдалі сирі фото та відео з дрону — я надсилаю їх посиланням вже наступного дня. Якщо потрібен готовий змонтований ролик із кольорокорекцією (вертикальний Reels або горизонтальне 4K-відео), узгодимо це додатково.',
        },
        {
          q: 'Як працює поїздка, якщо нас від 5 до 8 людей?',
          a: 'У моєму авто поміщається до 4 гостей. Якщо ваша компанія 5–8 людей, я беру в оренду 9-місний мінівен на день туру — заздалегідь узгодимо фінальну вартість разом з орендою авто.',
        },
        {
          q: 'Ви забираєте з готелю? Що оплачується окремо?',
          a: 'Так, забираю й повертаю до вашого готелю чи апартаментів. Окремо оплачуються лише ваші обіди/кава та платні вхідні квитки або збори на офіційні тропи, якщо вони є на маршруті.',
        },
      ],
    },
    booking: {
      eyebrow: 'Зв’язок напряму з Алексом',
      titleLead: 'Зберемо ваш маршрут ',
      titleAccent: 'по Мадейрі',
      subtitle:
        'Оберіть напрямок і формат або просто напишіть мені в месенджер — підкажу вільні дати та допоможу спланувати найкращий день під погоду.',
      routeLabel: 'Цікавий напрямок',
      routeAny: 'Ще не обрав — підберемо разом за погодою',
      formatLabel: 'Формат дня',
      guestsLabel: 'Кількість людей',
      guestsOptions: [
        { value: '1–2 людини (моє 5-місне авто)', label: '1–2 людини (моє 5-місне авто)' },
        { value: '3–4 людини (моє 5-місне авто)', label: '3–4 людини (моє 5-місне авто)' },
        { value: '5–8 людей (оренда 9-місного мінівена)', label: '5–8 людей (оренда 9-місного мінівена)' },
      ],
      dateLabel: 'Орієнтовні дати (необов’язково)',
      datePlaceholder: 'Наприклад, 18–22 травня',
      noteLabel: 'Побажання (необов’язково)',
      notePlaceholder: 'Світанок, Фанал, пара, монтаж Reels, готель у Фуншалі...',
      whatsappCta: 'Написати у WhatsApp →',
      telegramCta: 'Написати в Telegram →',
      directHint: 'Українською або англійською · відповідаю особисто',
      stickyCta: 'Перевірити дати · від €200',
      messageIntro: 'Привіт, Алексе! Цікавить приватна поїздка Мадейрою.',
      messageRoutePrefix: 'Маршрут:',
      messageFormatPrefix: 'Формат:',
      messageGuestsPrefix: 'Компанія:',
      messageDatePrefix: 'Дати:',
      messageNotePrefix: 'Побажання:',
      messageOutro: 'Підкажи, будь ласка, вільні дати та як краще спланувати день.',
    },
  },

  en: {
    navLabel: 'Content Guide & Drone',
    seoTitle: 'Private Content Guide & Drone Filming in Madeira — Alex',
    seoDescription:
      'Private weather-timed Madeira routes with Alex, creator of Madeira Live Cams. 8h day €200, with 4K drone filming €300 (raw files next day). Up to 8 guests.',
    breadcrumbHome: 'Home',
    breadcrumbPage: 'Content Guide & Drone',
    hero: {
      eyebrow: 'Madeira · Private Content Guide & 4K Drone',
      titleLead: 'Private island tours & drone filming — ',
      titleAccent: 'at the right moment in Madeira',
      subtitle:
        'Custom routes without crowds or rushing, guided by Madeira’s live webcams and light windows. Hotel pickup up to 8 guests, with optional 4K drone filming of you.',
      primaryCta: 'Check available dates →',
      secondaryCta: 'Explore routes →',
      pauseLabel: 'Pause background video',
      playLabel: 'Play background video',
      imageAlt: 'Madeira coastline and golden sunrise light',
      trustItems: [
        { value: '€200 / €300', label: 'Flat rate per 8-hour private day — not per person', href: '#pricing' },
        { value: 'Live cams', label: 'Dynamic routing around real-time clouds & light', href: '#live-tools' },
        { value: '4K Drone', label: 'Aerial filming of you + raw photo/video next day', href: '#reels' },
        { value: '1–8 guests', label: 'My 5-seat car or rented 9-seat minivan for groups', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'About the guide',
      titleLead: 'Nice to meet you! I’m ',
      titleAccent: 'Alex',
      paragraphs: [
        'I live in Madeira and built Madeira Live Cams because weather 15 minutes apart here can shift from dense fog to clear sunshine. I watch the island’s cameras, clouds, and wind every single day.',
        'I don’t run rushed 5-minute checklist stops. My approach is getting you to the right spot at the right hour — and capturing cinematic drone footage of you there so you go home with visuals you actually want to replay.',
      ],
      accordions: [
        {
          title: 'Live-webcam routing instead of guessing',
          body: 'Before departure I check cloud inversions, Fanal mist, and peak wind. If one coast is socked in, we reorder the day to chase the best light and visibility.',
        },
        {
          title: '4K drone filming + raw files the next day',
          body: 'I fly safely in permitted Madeira zones, guide simple natural movement without awkward posing, send all raw photos/videos the very next day, and can add edited Reels/4K on request.',
        },
        {
          title: 'Your day, at your pace',
          body: '100% private for your group only. Stay longer for sunrise, stop for local coffee, or take an extra drone pass whenever the light turns golden.',
        },
        {
          title: 'Easy pickup for 1–8 guests',
          body: 'Hotel or apartment pickup and drop-off included when needed. Up to 4 guests travel in my 5-seat car; for 5–8 guests I arrange a 9-seat minivan rental.',
        },
      ],
      mediaCaption: 'Alex · Creator of Madeira Live Cams · Madeira',
      portraitAlt: 'Alex, private Madeira content guide standing in front of a Madeira banana plantation',
      whatsappCta: 'Message on WhatsApp →',
      telegramCta: 'Message on Telegram →',
    },
    routesSection: {
      eyebrow: 'Curated Madeira routes',
      titleLead: 'Author routes across the island — ',
      titleAccent: 'at your pace',
      subtitle:
        'Each route is an 8-hour foundation. Before we head out, we fine-tune the stop order around real-time weather and light.',
      items: [
        {
          id: 'west',
          region: 'West',
          duration: '8 hrs',
          recommended: 'Recommended',
          title: 'Grand Western Madeira Journey',
          summary: 'Ocean viewpoints, mystical Fanal laurel forest in soft mist, Seixal black sand beach, and Porto Moniz lava pools.',
          stops: ['Fanal Forest', 'Seixal', 'Porto Moniz'],
          priceLabel: '€200 · €300 with drone',
          priceSub: 'full private day',
          cta: 'Select route →',
          image: ROUTE_IMAGES.west,
          alt: 'Porto Moniz natural lava pools in western Madeira',
        },
        {
          id: 'east',
          region: 'East',
          duration: '8 hrs',
          recommended: 'Recommended',
          title: 'Eastern Madeira: Peaks & Volcanic Cape',
          summary: 'Pico do Arieiro above the clouds, dramatic Ponta de São Lourenço cliffs, north-east overlooks, and Porto da Cruz.',
          stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'],
          priceLabel: '€200 · €300 with drone',
          priceSub: 'full private day',
          cta: 'Select route →',
          image: ROUTE_IMAGES.east,
          alt: 'Ponta de São Lourenço peninsula in eastern Madeira',
        },
        {
          id: 'mountains',
          region: 'Mountains · Sunrise',
          duration: '8 hrs',
          title: 'Sunrise Above the Clouds & High Ridges',
          summary: 'Early start at Pico do Arieiro timed for a clean cloud sea, high-mountain passes, and an unhurried walk to Balcões.',
          stops: ['Pico do Arieiro', 'Balcões', 'Mountain passes'],
          priceLabel: '€200 · €300 with drone',
          priceSub: 'full private day',
          cta: 'Select route →',
          image: ROUTE_IMAGES.mountains,
          alt: 'Pico do Arieiro ridge above the clouds in Madeira',
        },
        {
          id: 'north',
          region: 'North',
          duration: '8 hrs',
          title: 'Wild North Coast: Cliffs & Waterfalls',
          summary: 'Vertical green cliffs of Seixal and São Vicente, coastal waterfalls, and quiet viewpoints away from tour-bus rush.',
          stops: ['Seixal', 'São Vicente', 'North waterfalls'],
          priceLabel: '€200 · €300 with drone',
          priceSub: 'full private day',
          cta: 'Select route →',
          image: ROUTE_IMAGES.north,
          alt: 'Seixal black sand beach and cliffs on Madeira north coast',
        },
        {
          id: 'southwest',
          region: 'Southwest',
          duration: '8 hrs',
          title: 'Sunny Southwest & Golden Sunset',
          summary: 'Ponta do Sol, Anjos Waterfall, relaxed coastal stops, and warm golden light along Madeira’s western cliffs.',
          stops: ['Ponta do Sol', 'Anjos Waterfall', 'West cliffs'],
          priceLabel: '€200 · €300 with drone',
          priceSub: 'full private day',
          cta: 'Select route →',
          image: ROUTE_IMAGES.southwest,
          alt: 'Anjos Waterfall on Madeira’s sunny southwest coast',
        },
        {
          id: 'content-day',
          region: 'Content · Drone',
          duration: 'Flexible',
          title: 'Custom Content Day (Couples, Creators, Brands)',
          summary: 'Built purely around golden light and your vision: proposals, love stories, travel vlogs, or turnkey Reels/4K edits.',
          stops: ['Light-first plan', '4K Drone', 'Raw + Edit'],
          priceLabel: 'Custom quote',
          priceSub: '1–8 guests · car or minivan',
          cta: 'Discuss your idea →',
          image: ROUTE_IMAGES.content,
          alt: 'Fanal laurel forest in soft sunlight in Madeira',
        },
      ],
      customBanner: {
        title: 'Want to design your own Madeira route?',
        text: 'Pick your favorite spots in our interactive Trip Planner or message me directly — I’ll build a realistic, weather-smart day around your dates.',
        primaryCta: 'Build my route with Alex →',
        plannerCta: 'Open Trip Planner',
      },
    },
    reelsSection: {
      eyebrow: 'Real showreel',
      titleLead: 'Real Madeira clips — ',
      titleAccent: 'when timing is right',
      subtitle:
        'The same viewpoint at 07:00 and 13:00 feels like two different planets. Real clips filmed across Madeira: sunrise above clouds, sunlit Fanal mist, Seixal golden surf, and smooth DJI Mini 4 Pro aerial tracking.',
      note: 'Every clip above was filmed in Madeira — zero stock footage.',
      spots: [
        {
          id: 'pico',
          telemetry: '06:40 · 1771 M · ABOVE THE CLOUDS',
          title: 'Sunrise above the clouds on the ridge',
          description: 'We verify cloud inversion on live cams before heading up so you watch a clear sunrise above the clouds without tour crowds.',
          poster: REEL_MEDIA.pico.poster,
          videoSrc: REEL_MEDIA.pico.video,
          alt: 'Travelers watching sunrise above a sea of clouds on a Madeira mountain ridge',
        },
        {
          id: 'fanal',
          telemetry: '09:15 · 1145 M · SUNLIT MIST',
          title: 'Fanal Forest in sunlit fog',
          description: 'Timed for atmospheric mist and sunbeams through ancient laurel trees before tour buses arrive.',
          poster: REEL_MEDIA.fanal.poster,
          videoSrc: REEL_MEDIA.fanal.video,
          alt: 'Sunbeams cutting through misty Fanal laurel forest in Madeira',
        },
        {
          id: 'seixal',
          telemetry: '07:30 · NORTH COAST · GOLDEN SURF',
          title: 'Seixal black sand at sunrise',
          description: 'Golden morning reflections on wet volcanic sand and calm Atlantic waves.',
          poster: REEL_MEDIA.seixal.poster,
          videoSrc: REEL_MEDIA.seixal.video,
          alt: 'Golden sunrise over Seixal black sand beach in Madeira',
        },
        {
          id: 'drone-run',
          telemetry: 'DJI MINI 4 PRO · FANAL · YOU IN MOTION',
          title: 'Smooth drone tracking across Fanal meadow',
          description: 'Real 4K aerial tracking with you in natural motion — effortless cinema without stiff posing or tripods.',
          poster: REEL_MEDIA.droneRun.poster,
          videoSrc: REEL_MEDIA.droneRun.video,
          alt: 'DJI Mini 4 Pro aerial shot of women running across the sunny Fanal laurel meadow in Madeira',
        },
      ],
    },
    comfortSection: {
      eyebrow: 'Comfort & logistics',
      titleLead: 'Everything handled so you ',
      titleAccent: 'just enjoy the day',
      subtitle:
        'Steep mountain roads, parking, shifting clouds, and drone setup are on me — you stay present in the moment and take home epic footage.',
      showcase: [
        {
          id: 'nissan',
          tag: '1–4 GUESTS · OWN CAR',
          title: 'Nissan Qashqai e-Power',
          description: 'Quiet modern hybrid SUV with panoramic roof — smooth and comfortable across Madeira’s steep mountain roads.',
          image: GEAR_IMAGES.nissan,
          alt: 'White Nissan Qashqai e-Power SUV for private Madeira tours',
        },
        {
          id: 'mercedes',
          tag: '5–8 GUESTS · 9 SEATS',
          title: 'Mercedes-Benz Minivan',
          description: 'For larger groups or families, I arrange a spacious 9-seat Mercedes-Benz minivan rental for your tour day.',
          image: GEAR_IMAGES.mercedes,
          alt: 'White 9-seat Mercedes-Benz minivan in Madeira',
        },
        {
          id: 'drone',
          tag: '4K 60FPS · VERTICAL & HORIZONTAL',
          title: 'DJI Mini 4 Pro',
          description: 'Compact, quiet pro-grade drone with true vertical shooting for Reels and crisp 4K aerial footage over cliffs and clouds.',
          image: GEAR_IMAGES.drone,
          alt: 'DJI Mini 4 Pro drone hovering above Madeira coastal cliffs',
        },
      ],
      items: [
        { num: '01', title: 'Hotel & apartment pickup', text: 'Pick-up and drop-off right at your accommodation when needed.' },
        { num: '02', title: '5-seat car or 9-seat minivan', text: 'Up to 4 guests ride in my own 5-seat car; for 5–8 guests I arrange a 9-seat minivan rental.' },
        { num: '03', title: 'Live weather & light tracking', text: 'I check the island’s cameras in real time so we go where skies are clear and light is best.' },
        { num: '04', title: 'Legal, safe drone operation', text: 'Flown within Portuguese ANAC/AAN rules in permitted scenic areas.' },
        { num: '05', title: 'Natural filming, zero awkward posing', text: 'Simple walking and movement cues that look effortless and cinematic from the air.' },
        { num: '06', title: 'Raw files delivered next day', text: 'Cloud link with all raw photos and video clips the next day, plus optional Reels/4K editing.' },
      ],
    },
    liveToolsSection: {
      eyebrow: 'Madeira Live Cams tools',
      titleLead: 'Check right now ',
      titleAccent: 'where the sun is shining',
      subtitle:
        'These are the exact live tools I use every morning before departure so my guests never drive into blank fog.',
      tools: [
        { href: '/live-cams', tag: 'LIVE', title: 'Madeira Live Webcams', text: 'Real-time feeds from coastal towns, mountain passes, and iconic viewpoints right now.', cta: 'Open webcams →' },
        { href: '/#weather-map', tag: 'SUNRISE · CLOUDS', title: 'Sunrise & Weather Guide', text: 'Visibility, cloud layers, and wind outlook across the peaks and coast.', cta: 'Check weather →' },
        { href: '/trip-plan', tag: 'ITINERARY', title: 'Interactive Trip Planner', text: 'Pick the spots you love and send them over — we’ll turn them into a smooth day.', cta: 'Plan your spots →' },
      ],
    },
    pricingSection: {
      eyebrow: 'Pricing & inclusions',
      titleLead: 'Transparent day rates — ',
      titleAccent: 'what’s included',
      mathExplainer:
        'Prices are flat per 8-hour private day for your entire group (up to 4 guests in my car) — never per person. Example for 4 guests: €200 ÷ 4 = €50/person; with drone filming: €300 ÷ 4 = €75/person. Lunch and paid trail/entry tickets are separate.',
      transportNote:
        'For 5–8 guests, I arrange a 9-seat minivan rental for the day and confirm the full total transparently before booking.',
      items: [
        {
          id: 'day-tour',
          name: 'Right-Time Island Tour',
          durationTag: '8 hours · private',
          price: '€200',
          priceNote: 'entire group · 1–4 guests in my car',
          audience: 'A full private day across Madeira’s best locations timed for clear weather and great light.',
          features: [
            '8-hour private tour completely at your pace',
            'Dynamic route guided by live webcams and forecast',
            'Hotel or apartment pickup and drop-off',
            'Local food and viewpoint recommendations',
          ],
          cta: 'Choose a date →',
          inquiryLabel: 'Right-Time Island Tour (8h, €200)',
        },
        {
          id: 'drone-tour',
          badge: 'Recommended',
          name: 'Tour + Drone Filming',
          durationTag: '8 hours · raw files next day',
          price: '€300',
          priceNote: 'entire group · 1–4 guests in my car',
          audience: 'An unforgettable weather-timed day plus cinematic aerial drone footage starring you.',
          features: [
            'Everything in the 8-hour Right-Time Island Tour',
            'Aerial drone filming of you in permitted scenic spots',
            'Relaxed movement direction — no stiff posing',
            'All raw drone photos & videos sent the very next day',
            'Edited vertical Reels / 4K clip available on request',
          ],
          cta: 'Choose tour + drone →',
          inquiryLabel: 'Tour + Drone Filming (8h, €300)',
        },
        {
          id: 'custom',
          name: 'Custom Request',
          durationTag: 'Flexible format',
          price: 'Custom',
          priceNote: '5–8 guests · minivan · special shoot · edit',
          audience: 'Groups of 5–8, proposals, sunrise sessions, creator vlogs, or turnkey video edits.',
          features: [
            '9-seat minivan arrangement for 5–8 guests',
            'Dedicated sunrise/sunset or multi-day coverage',
            'Custom plan for proposals, love stories, or brands',
            'Color-graded vertical Reels and horizontal 4K edits',
          ],
          cta: 'Discuss your request →',
          inquiryLabel: 'Custom Request',
        },
      ],
      included: [
        'Hotel or apartment pickup and drop-off',
        '8 private hours exclusively for your group',
        'Live-webcam route adjustments all day',
        'Next-day raw drone photos & videos (€300 package)',
      ],
    },
    faqSection: {
      eyebrow: 'FAQ',
      titleLead: 'Common questions ',
      titleAccent: 'before your trip',
      showMore: 'Show more questions',
      showLess: 'Show fewer questions',
      items: [
        { q: 'Is €200 or €300 per person or for the whole group?', a: 'It’s for the entire 8-hour private day and your whole group (up to 4 guests in my 5-seat car). For 4 guests that works out to €50/person without drone or €75/person with drone filming.' },
        { q: 'Can we book for 1 or 2 people? Will strangers join?', a: 'Yes, solo travelers and couples are very welcome — it is 100% private with nobody else in the car.' },
        { q: 'What if strong wind or rain prevents flying the drone?', a: 'Madeira microclimates change every 20 minutes of driving, so we route toward calm, clear areas using live webcams. If island-wide wind makes flying unsafe, we can reschedule or switch to the €200 tour-only format.' },
        { q: 'Is flying a drone legal in Madeira?', a: 'Yes, within Portuguese ANAC/AAN rules and airspace restrictions. I know permitted, safe areas so you don’t have to research drone maps.' },
        { q: 'We have never posed on camera — will it look natural?', a: 'Drone footage looks best with natural motion: walking, holding hands, taking in the view. I give easy cues so it feels effortless.' },
        { q: 'What files come with €300, and can we add edited Reels?', a: 'All selected raw drone photos and videos are sent by download link the very next day. Ready-to-post color-graded Reels or a 4K highlight edit can be added by arrangement.' },
        { q: 'How does transport work for 5–8 guests?', a: 'Up to 4 guests travel in my 5-seat car. For 5–8 guests I rent a 9-seat minivan for the day and confirm the full price up front.' },
        { q: 'Is pickup included? What is paid separately?', a: 'Yes, pickup and drop-off at your stay are included when needed. Only personal meals/coffee and any paid entrance or official trail fees are separate.' },
      ],
    },
    booking: {
      eyebrow: 'Direct contact with Alex',
      titleLead: 'Let’s plan your Madeira ',
      titleAccent: 'route together',
      subtitle:
        'Pick a route and format below to open a pre-filled WhatsApp or Telegram message — fast, personal, and no deposit required to ask.',
      routeLabel: 'Preferred route',
      routeAny: 'Not sure yet — let’s decide by live weather',
      formatLabel: 'Format',
      guestsLabel: 'Group size',
      guestsOptions: [
        { value: '1–2 guests (5-seat car)', label: '1–2 guests (my 5-seat car)' },
        { value: '3–4 guests (5-seat car)', label: '3–4 guests (my 5-seat car)' },
        { value: '5–8 guests (9-seat minivan rental)', label: '5–8 guests (9-seat minivan rental)' },
      ],
      dateLabel: 'Approximate dates (optional)',
      datePlaceholder: 'e.g., May 18–22',
      noteLabel: 'Notes (optional)',
      notePlaceholder: 'Sunrise, Fanal, couple shoot, Reels edit, pickup in Funchal...',
      whatsappCta: 'Message on WhatsApp →',
      telegramCta: 'Message on Telegram →',
      directHint: 'English or Ukrainian · personal reply from Alex',
      stickyCta: 'Check dates · from €200',
      messageIntro: 'Hi Alex! I’m interested in a private Madeira content tour.',
      messageRoutePrefix: 'Route:',
      messageFormatPrefix: 'Format:',
      messageGuestsPrefix: 'Group:',
      messageDatePrefix: 'Dates:',
      messageNotePrefix: 'Notes:',
      messageOutro: 'Could you share your availability and how we could plan the day?',
    },
  },

  pt: {
    navLabel: 'Guia & Drone',
    seoTitle: 'Guia Privado e Filmagem com Drone na Madeira — Alex',
    seoDescription:
      'Rotas privadas na Madeira guiadas por webcams e luz com Alex: 8h por €200, com drone 4K €300 (ficheiros em bruto no dia seguinte). Até 8 pessoas.',
    breadcrumbHome: 'Início',
    breadcrumbPage: 'Guia & Drone',
    hero: {
      eyebrow: 'Madeira · Guia de Conteúdo Privado & Drone 4K',
      titleLead: 'Tours privados e filmagem com drone — ',
      titleAccent: 'na hora certa na Madeira',
      subtitle:
        'Rotas de autor sem multidões nem pressas, guiadas pelas webcams em direto e pela melhor luz. Recolha no hotel até 8 pessoas e filmagem aérea opcional consigo.',
      primaryCta: 'Verificar datas disponíveis →',
      secondaryCta: 'Ver rotas →',
      pauseLabel: 'Pausar vídeo de fundo',
      playLabel: 'Reproduzir vídeo de fundo',
      imageAlt: 'Falésias e nascer do sol na Madeira',
      trustItems: [
        { value: '€200 / €300', label: 'Valor fixo por dia privado (8h) — não por pessoa', href: '#pricing' },
        { value: 'Webcams', label: 'Rota flexível ajustada às nuvens e luz em direto', href: '#live-tools' },
        { value: 'Drone 4K', label: 'Filmagem aérea consigo + ficheiros no dia seguinte', href: '#reels' },
        { value: '1–8 pessoas', label: 'Carro próprio de 5 lugares ou carrinha de 9 lugares', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'Sobre o guia',
      titleLead: 'Prazer em conhecê-lo! Sou o ',
      titleAccent: 'Alex',
      paragraphs: [
        'Vivo na Madeira e criei o Madeira Live Cams porque aqui o tempo muda em 15 minutos de viagem. Acompanho câmaras em direto, vento e nuvens na ilha todos os dias.',
        'Não faço excursões apressadas de 5 minutos por paragem. O meu foco é levá-lo ao lugar certo na hora certa e registar tudo com drone para levar imagens memoráveis.',
      ],
      accordions: [
        { title: 'Rota pelas câmaras em direto', body: 'Confirmo nuvens, nevoeiro no Fanal e vento antes de sair para apanharmos a melhor luz.' },
        { title: 'Filmagem drone 4K + ficheiros amanhã', body: 'Voo seguro em zonas permitidas (ANAC/AAN), indicações naturais e entrega dos ficheiros em bruto já no dia seguinte; edição Reels/4K mediante acordo.' },
        { title: 'O seu dia ao seu ritmo', body: '100% privado para o seu grupo, com tempo para café, miradouros e mais um plano de drone.' },
        { title: 'Transfer cómodo para 1–8 pessoas', body: 'Recolha no alojamento incluída. Até 4 pessoas no meu carro de 5 lugares; para 5–8 pessoas organizo carrinha de 9 lugares.' },
      ],
      mediaCaption: 'Alex · Criador do Madeira Live Cams · Madeira',
      portraitAlt: 'Alex, guia privado na Madeira junto a bananeiras',
      whatsappCta: 'Escrever no WhatsApp →',
      telegramCta: 'Escrever no Telegram →',
    },
    routesSection: {
      eyebrow: 'Rotas de autor',
      titleLead: 'Rotas pela Madeira — ',
      titleAccent: 'ao seu ritmo',
      subtitle: 'Cada rota serve de base para 8 horas e é ajustada no próprio dia às webcams e à luz.',
      items: [
        { id: 'west', region: 'Oeste', duration: '8 h', recommended: 'Recomendo', title: 'Grande Viagem pela Madeira Ocidental', summary: 'Miradouros sobre o oceano, Floresta do Fanal na névoa certa, areia negra do Seixal e piscinas do Porto Moniz.', stops: ['Fanal', 'Seixal', 'Porto Moniz'], priceLabel: '€200 · €300 com drone', priceSub: 'dia privado completo', cta: 'Escolher rota →', image: ROUTE_IMAGES.west, alt: 'Piscinas naturais do Porto Moniz' },
        { id: 'east', region: 'Leste', duration: '8 h', recommended: 'Recomendo', title: 'Madeira Oriental: Picos e Cabo Vulcânico', summary: 'Pico do Arieiro acima das nuvens, falésias da Ponta de São Lourenço e miradouros do Porto da Cruz.', stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'], priceLabel: '€200 · €300 com drone', priceSub: 'dia privado completo', cta: 'Escolher rota →', image: ROUTE_IMAGES.east, alt: 'Ponta de São Lourenço na Madeira' },
        { id: 'mountains', region: 'Montanhas · Alba', duration: '8 h', title: 'Nascer do Sol Acima das Nuvens', summary: 'Saída cedo para o Pico do Arieiro com inversão térmica confirmada, miradouros de altitude e passeio tranquilo nos Balcões.', stops: ['Pico do Arieiro', 'Balcões', 'Cumes'], priceLabel: '€200 · €300 com drone', priceSub: 'dia privado completo', cta: 'Escolher rota →', image: ROUTE_IMAGES.mountains, alt: 'Pico do Arieiro acima das nuvens' },
        { id: 'north', region: 'Norte', duration: '8 h', title: 'Costa Norte Selvagem e Cascatas', summary: 'Falésias verdes do Seixal e São Vicente, cascatas costeiras e paragens calmas fora das horas de ponta.', stops: ['Seixal', 'São Vicente', 'Cascatas'], priceLabel: '€200 · €300 com drone', priceSub: 'dia privado completo', cta: 'Escolher rota →', image: ROUTE_IMAGES.north, alt: 'Praia do Seixal na costa norte da Madeira' },
        { id: 'southwest', region: 'Sudoeste', duration: '8 h', title: 'Sudoeste Soalheiro e Pôr do Sol', summary: 'Ponta do Sol, Cascata dos Anjos, costa calma e luz dourada de fim de tarde.', stops: ['Ponta do Sol', 'Cascata dos Anjos', 'Falésias oeste'], priceLabel: '€200 · €300 com drone', priceSub: 'dia privado completo', cta: 'Escolher rota →', image: ROUTE_IMAGES.southwest, alt: 'Cascata dos Anjos na Madeira' },
        { id: 'content-day', region: 'Conteúdo · Drone', duration: 'Flexível', title: 'Dia de Conteúdo à Medida (Casais, Blog, Marca)', summary: 'Planeado em torno da melhor luz: pedidos de casamento, love stories, vlogs ou edição completa Reels/4K.', stops: ['Plano pela luz', 'Drone 4K', 'Bruto + Edição'], priceLabel: 'Sob consulta', priceSub: '1–8 pessoas · carro ou carrinha', cta: 'Falar sobre a ideia →', image: ROUTE_IMAGES.content, alt: 'Floresta do Fanal na Madeira' },
      ],
      customBanner: {
        title: 'Quer montar a sua própria rota?',
        text: 'Escolha os seus pontos favoritos no nosso planeador ou escreva-me diretamente — organizo o dia perfeito consoante o tempo.',
        primaryCta: 'Criar rota com o Alex →',
        plannerCta: 'Abrir planeador de viagem',
      },
    },
    reelsSection: {
      eyebrow: 'Vídeos reais',
      titleLead: 'Imagens reais da Madeira — ',
      titleAccent: 'na hora exata',
      subtitle: 'O mesmo local às 07:00 e às 13:00 parece outro planeta. Exemplos reais gravados na ilha.',
      note: 'Todos os vídeos acima foram gravados na Madeira — sem imagens de stock.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · ACIMA DAS NUVENS', title: 'Nascer do sol acima das nuvens', description: 'Confirmamos o mar de nuvens nas câmaras para assistir ao amanhecer na crista sem multidões.', poster: REEL_MEDIA.pico.poster, videoSrc: REEL_MEDIA.pico.video, alt: 'Viajantes a ver o nascer do sol acima das nuvens na Madeira' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · RAIOS NA NÉVOA', title: 'Floresta do Fanal na névoa certa', description: 'Raios de sol entre árvores centenárias antes dos autocarros.', poster: REEL_MEDIA.fanal.poster, videoSrc: REEL_MEDIA.fanal.video, alt: 'Floresta do Fanal' },
        { id: 'seixal', telemetry: '07:30 · COSTA NORTE · ONDAS DOURADAS', title: 'Areia negra do Seixal ao amanhecer', description: 'Reflexos dourados na areia vulcânica molhada e ondas suaves.', poster: REEL_MEDIA.seixal.poster, videoSrc: REEL_MEDIA.seixal.video, alt: 'Praia do Seixal ao amanhecer' },
        { id: 'drone-run', telemetry: 'DJI MINI 4 PRO · FANAL · EM MOVIMENTO', title: 'Plano aéreo suave no prado do Fanal', description: 'Seguimento 4K real consigo em movimento natural, sem poses forçadas.', poster: REEL_MEDIA.droneRun.poster, videoSrc: REEL_MEDIA.droneRun.video, alt: 'Drone DJI Mini 4 Pro a seguir movimento no prado do Fanal na Madeira' },
      ],
    },
    comfortSection: {
      eyebrow: 'Conforto e logística',
      titleLead: 'Tudo tratado para ',
      titleAccent: 'aproveitar sem stress',
      subtitle: 'Estradas de montanha, estacionamento, clima e drone ficam comigo.',
      showcase: [
        { id: 'nissan', tag: '1–4 PESSOAS · CARRO PRÓPRIO', title: 'Nissan Qashqai e-Power', description: 'SUV híbrido moderno e silencioso com teto panorâmico para estradas de montanha.', image: GEAR_IMAGES.nissan, alt: 'Nissan Qashqai e-Power branco' },
        { id: 'mercedes', tag: '5–8 PESSOAS · 9 LUGARES', title: 'Mercedes-Benz Minivan', description: 'Para grupos maiores, trato do aluguer de uma carrinha Mercedes-Benz de 9 lugares.', image: GEAR_IMAGES.mercedes, alt: 'Carrinha Mercedes-Benz de 9 lugares na Madeira' },
        { id: 'drone', tag: '4K 60FPS · VERTICAL E HORIZONTAL', title: 'DJI Mini 4 Pro', description: 'Drone compacto e silencioso com vídeo vertical nativo para Reels e 4K nítido.', image: GEAR_IMAGES.drone, alt: 'Drone DJI Mini 4 Pro sobre falésias da Madeira' },
      ],
      items: [
        { num: '01', title: 'Recolha no alojamento', text: 'Recolha e regresso à porta do hotel ou apartamento.' },
        { num: '02', title: 'Carro 5 lugares ou carrinha 9 lugares', text: 'Até 4 pessoas no meu carro; para 5–8 trato de carrinha de 9 lugares.' },
        { num: '03', title: 'Controlo meteorológico em direto', text: 'Acompanho as webcams para irmos onde está limpo e bonito.' },
        { num: '04', title: 'Voo de drone legal e seguro', text: 'Cumprimento das normas portuguesas ANAC/AAN.' },
        { num: '05', title: 'Movimento natural, sem poses forçadas', text: 'Indicações descontraídas que ficam cinematográficas do ar.' },
        { num: '06', title: 'Ficheiros em bruto no dia seguinte', text: 'Link no dia seguinte + edição Reels/4K opcional.' },
      ],
    },
    liveToolsSection: {
      eyebrow: 'Ferramentas Madeira Live Cams',
      titleLead: 'Veja agora mesmo ',
      titleAccent: 'onde há sol na ilha',
      subtitle: 'As mesmas ferramentas em direto que uso todas as manhãs antes dos passeios.',
      tools: [
        { href: '/live-cams', tag: 'LIVE', title: 'Webcams em direto', text: 'Veja a visibilidade real na costa e nas montanhas neste momento.', cta: 'Ver câmaras →' },
        { href: '/#weather-map', tag: 'ALBA · NUVENS', title: 'Guia do tempo e amanhecer', text: 'Previsão de nuvens, vento e visibilidade nos pontos principais.', cta: 'Ver meteorologia →' },
        { href: '/trip-plan', tag: 'ROTA', title: 'Planeador de viagem', text: 'Escolha os seus locais favoritos e envie-me para montar o dia.', cta: 'Planear pontos →' },
      ],
    },
    pricingSection: {
      eyebrow: 'Preços e o que está incluído',
      titleLead: 'Preços transparentes — ',
      titleAccent: 'o que inclui',
      mathExplainer:
        'Preço fixo por dia privado de 8 horas para todo o grupo (até 4 pessoas no meu carro). Exemplo para 4 pessoas: €200 ÷ 4 = €50/pessoa; com drone: €300 ÷ 4 = €75/pessoa. Almoço e bilhetes/taxas de trilhos pagos à parte.',
      transportNote: 'Para 5–8 pessoas organizo aluguer de carrinha de 9 lugares com total confirmado antes da reserva.',
      items: [
        { id: 'day-tour', name: 'Rota na Hora Certa', durationTag: '8 horas · privado', price: '€200', priceNote: 'grupo todo · 1–4 pessoas no meu carro', audience: 'Dia privado pelos melhores locais com boa luz e sem multidões.', features: ['8 horas privadas ao seu ritmo', 'Rota dinâmica por webcams', 'Recolha e regresso no hotel', 'Dicas locais de gastronomia'], cta: 'Escolher data →', inquiryLabel: 'Rota na Hora Certa (8h, €200)' },
        { id: 'drone-tour', badge: 'Recomendo', name: 'Rota + Filmagem Drone', durationTag: '8 horas · bruto amanhã', price: '€300', priceNote: 'grupo todo · 1–4 pessoas no meu carro', audience: 'Um dia inesquecível + filmagem aérea consigo nos melhores cenários.', features: ['Tudo incluído na rota de 8h', 'Filmagem aérea consigo com drone', 'Orientação natural sem poses forçadas', 'Todas as fotos e vídeos em bruto no dia seguinte', 'Edição Reels / 4K mediante acordo'], cta: 'Escolher tour + drone →', inquiryLabel: 'Rota + Filmagem Drone (8h, €300)' },
        { id: 'custom', name: 'Pedido Personalizado', durationTag: 'Formato flexível', price: 'Sob consulta', priceNote: '5–8 pessoas · carrinha · edição', audience: 'Grupos de 5–8, pedidos de casamento, sessões ao amanhecer ou marcas.', features: ['Carrinha de 9 lugares para 5–8 pessoas', 'Sessões nascer/pôr do sol ou vários dias', 'Roteiro personalizado para vlogs ou marcas', 'Edição final de Reels e vídeo 4K'], cta: 'Falar sobre pedido →', inquiryLabel: 'Pedido Personalizado' },
      ],
      included: ['Recolha e regresso ao alojamento', '8 horas privadas só para o seu grupo', 'Ajuste da rota pelas webcams em direto', 'Ficheiros em bruto no dia seguinte (pacote €300)'],
    },
    faqSection: {
      eyebrow: 'Perguntas frequentes',
      titleLead: 'Dúvidas comuns ',
      titleAccent: 'antes de reservar',
      showMore: 'Ver mais perguntas',
      showLess: 'Mostrar menos',
      items: [
        { q: '€200 ou €300 é por pessoa ou pelo grupo todo?', a: 'É pelo dia privado de 8 horas para todo o grupo (até 4 pessoas no meu carro). Para 4 pessoas fica a €50 ou €75 por pessoa.' },
        { q: 'Podemos ir 1 ou 2 pessoas? Vão outros turistas?', a: 'Claro — o tour é 100% privado, apenas o seu grupo.' },
        { q: 'E se houver vento forte ou chuva para o drone?', a: 'Adaptamos a rota pelas webcams para zonas calmas. Se o vento impedir voos em toda a ilha, reagendamos ou passamos ao formato de €200.' },
        { q: 'É legal voar drone na Madeira?', a: 'Sim, respeitando as regras portuguesas ANAC/AAN e zonas autorizadas.' },
        { q: 'Nunca posámos para vídeo — fica natural?', a: 'Sim, movimento natural funciona muito melhor em planos aéreos. Eu oriento de forma descontraída.' },
        { q: 'Que ficheiros vêm nos €300?', a: 'Todas as fotos e vídeos em bruto por link no dia seguinte. Edição de Reels/4K disponível mediante acordo.' },
        { q: 'Como funciona para 5–8 pessoas?', a: 'Organizo uma carrinha de 9 lugares e confirmamos o total antecipadamente.' },
        { q: 'A recolha está incluída? O que é pago à parte?', a: 'Sim, recolha incluída. Apenas refeições e bilhetes/taxas de trilhos são pagos à parte.' },
      ],
    },
    booking: {
      eyebrow: 'Contacto direto com o Alex',
      titleLead: 'Vamos planear a sua ',
      titleAccent: 'rota na Madeira',
      subtitle: 'Escolha a rota e o formato para abrir uma mensagem pronta no WhatsApp ou Telegram.',
      routeLabel: 'Rota de interesse',
      routeAny: 'Ainda não decidi — escolhemos pelo tempo',
      formatLabel: 'Formato',
      guestsLabel: 'Grupo',
      guestsOptions: [
        { value: '1–2 pessoas (carro 5 lugares)', label: '1–2 pessoas (carro 5 lugares)' },
        { value: '3–4 pessoas (carro 5 lugares)', label: '3–4 pessoas (carro 5 lugares)' },
        { value: '5–8 pessoas (carrinha 9 lugares)', label: '5–8 pessoas (aluguer carrinha 9 lugares)' },
      ],
      dateLabel: 'Datas aproximadas (opcional)',
      datePlaceholder: 'Ex.: 18–22 de maio',
      noteLabel: 'Notas (opcional)',
      notePlaceholder: 'Nascer do sol, Fanal, casal, edição Reels, hotel no Funchal...',
      whatsappCta: 'Escrever no WhatsApp →',
      telegramCta: 'Escrever no Telegram →',
      directHint: 'Inglês ou ucraniano · resposta pessoal do Alex',
      stickyCta: 'Ver datas · desde €200',
      messageIntro: 'Olá Alex! Tenho interesse num tour privado na Madeira.',
      messageRoutePrefix: 'Rota:',
      messageFormatPrefix: 'Formato:',
      messageGuestsPrefix: 'Grupo:',
      messageDatePrefix: 'Datas:',
      messageNotePrefix: 'Notas:',
      messageOutro: 'Podes confirmar disponibilidade e sugerir o melhor plano?',
    },
  },

  de: {
    navLabel: 'Content-Guide & Drohne',
    seoTitle: 'Privater Content-Guide & Drohnenaufnahmen auf Madeira — Alex',
    seoDescription:
      'Private Madeira-Routen nach Live-Webcams & Licht mit Alex: 8 Std. €200, mit 4K-Drohne €300 (Rohdaten am nächsten Tag). Bis 8 Personen.',
    breadcrumbHome: 'Startseite',
    breadcrumbPage: 'Content-Guide & Drohne',
    hero: {
      eyebrow: 'Madeira · Privater Content-Guide & 4K-Drohne',
      titleLead: 'Private Insel-Touren & Drohnenaufnahmen — ',
      titleAccent: 'zur perfekten Zeit auf Madeira',
      subtitle:
        'Individuelle Routen ohne Gedränge nach Live-Webcams und Licht. Hotelabholung bis 8 Gäste und auf Wunsch filmreife 4K-Drohnenaufnahmen von Ihnen.',
      primaryCta: 'Freie Termine prüfen →',
      secondaryCta: 'Routen ansehen →',
      pauseLabel: 'Hintergrundvideo pausieren',
      playLabel: 'Hintergrundvideo abspielen',
      imageAlt: 'Küstenklippen auf Madeira im Morgenlicht',
      trustItems: [
        { value: '€200 / €300', label: 'Festpreis pro privatem 8-Std.-Tag — nicht pro Person', href: '#pricing' },
        { value: 'Live-Cams', label: 'Dynamische Route nach aktuellem Wetter & Licht', href: '#live-tools' },
        { value: '4K-Drohne', label: 'Luftaufnahmen von Ihnen + Rohdaten am nächsten Tag', href: '#reels' },
        { value: '1–8 Gäste', label: 'Mein 5-Sitzer oder gemieteter 9-Sitzer-Minivan', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'Über mich',
      titleLead: 'Schön, Sie kennenzulernen! Ich bin ',
      titleAccent: 'Alex',
      paragraphs: [
        'Ich lebe auf Madeira und habe Madeira Live Cams entwickelt, weil das Wetter hier 15 Autominuten entfernt komplett anders sein kann. Ich prüfe Kameras, Wolken und Wind jeden Tag.',
        'Statt gehetzter 5-Minuten-Stopps bringe ich Sie zur richtigen Stunde an die besten Orte — und halte Ihr Erlebnis aus der Luft fest.',
      ],
      accordions: [
        { title: 'Route nach Live-Webcams statt Glücksspiel', body: 'Vor der Abfahrt prüfe ich Wolkengrenzen, Nebel im Fanal und Wind an den Gipfeln.' },
        { title: '4K-Drohne + Rohdateien am nächsten Tag', body: 'Legale Flüge in erlaubten Zonen (ANAC/AAN), entspannte Bewegungs-Tipps und Rohdaten schon am nächsten Tag; Reels/4K-Schnitt nach Absprache.' },
        { title: 'Ihr Tag in Ihrem Tempo', body: '100 % privat nur für Ihre Gruppe — genug Zeit für Aussicht, Kaffee und extra Drohnen-Takes.' },
        { title: 'Bequeme Abholung für 1–8 Gäste', body: 'Abholung direkt an der Unterkunft. Bis 4 Gäste im 5-Sitzer; für 5–8 Gäste organisiere ich einen 9-Sitzer-Minivan.' },
      ],
      mediaCaption: 'Alex · Gründer von Madeira Live Cams · Madeira',
      portraitAlt: 'Alex, privater Content-Guide auf Madeira vor Bananenpflanzen',
      whatsappCta: 'Auf WhatsApp schreiben →',
      telegramCta: 'Auf Telegram schreiben →',
    },
    routesSection: {
      eyebrow: 'Kuratierte Routen',
      titleLead: 'Autoren-Routen auf Madeira — ',
      titleAccent: 'in Ihrem Tempo',
      subtitle: 'Jede Route ist eine 8-Stunden-Basis, die wir am Tag selbst nach Live-Wetter und Licht optimieren.',
      items: [
        { id: 'west', region: 'Westen', duration: '8 Std.', recommended: 'Empfohlen', title: 'Große West-Madeira-Tour', summary: 'Steilküsten, mystischer Fanal-Lorbeerwald, schwarzer Strand von Seixal und Lavapools in Porto Moniz.', stops: ['Fanal', 'Seixal', 'Porto Moniz'], priceLabel: '€200 · €300 mit Drohne', priceSub: 'ganzer privater Tag', cta: 'Route wählen →', image: ROUTE_IMAGES.west, alt: 'Naturpools Porto Moniz' },
        { id: 'east', region: 'Osten', duration: '8 Std.', recommended: 'Empfohlen', title: 'Ost-Madeira: Gipfel & Vulkankap', summary: 'Pico do Arieiro über den Wolken, dramatische Klippen von Ponta de São Lourenço und Porto da Cruz.', stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'], priceLabel: '€200 · €300 mit Drohne', priceSub: 'ganzer privater Tag', cta: 'Route wählen →', image: ROUTE_IMAGES.east, alt: 'Ponta de São Lourenço' },
        { id: 'mountains', region: 'Berge · Sunrise', duration: '8 Std.', title: 'Sonnenaufgang über dem Wolkenmeer', summary: 'Früher Start am Pico do Arieiro bei geprüfter Wolkeninversion, Bergpässe und entspannter Spaziergang zu den Balcões.', stops: ['Pico do Arieiro', 'Balcões', 'Bergpässe'], priceLabel: '€200 · €300 mit Drohne', priceSub: 'ganzer privater Tag', cta: 'Route wählen →', image: ROUTE_IMAGES.mountains, alt: 'Pico do Arieiro über Wolken' },
        { id: 'north', region: 'Norden', duration: '8 Std.', title: 'Wilder Norden: Klippen & Wasserfälle', summary: 'Grüne Steilwände von Seixal und São Vicente, Küstenwasserfälle und ruhige Aussichtspunkte.', stops: ['Seixal', 'São Vicente', 'Wasserfälle'], priceLabel: '€200 · €300 mit Drohne', priceSub: 'ganzer privater Tag', cta: 'Route wählen →', image: ROUTE_IMAGES.north, alt: 'Seixal Nordküste' },
        { id: 'southwest', region: 'Südwesten', duration: '8 Std.', title: 'Sonniger Südwesten & Sonnenuntergang', summary: 'Ponta do Sol, Anjos-Wasserfall, ruhige Küste und warmes Abendlicht an den Westklippen.', stops: ['Ponta do Sol', 'Anjos-Wasserfall', 'Westklippen'], priceLabel: '€200 · €300 mit Drohne', priceSub: 'ganzer privater Tag', cta: 'Route wählen →', image: ROUTE_IMAGES.southwest, alt: 'Anjos Wasserfall Madeira' },
        { id: 'content-day', region: 'Content · Drohne', duration: 'Flexibel', title: 'Individueller Content-Tag (Paare, Creator, Brand)', summary: 'Komplett nach Licht geplant: Heiratsantrag, Love Story, Vlog oder fertiger Reels-/4K-Schnitt.', stops: ['Licht-Plan', '4K-Drohne', 'Roh + Schnitt'], priceLabel: 'Auf Anfrage', priceSub: '1–8 Gäste · Auto oder Minivan', cta: 'Idee besprechen →', image: ROUTE_IMAGES.content, alt: 'Fanal Wald Madeira' },
      ],
      customBanner: {
        title: 'Eigene Route auf Madeira zusammenstellen?',
        text: 'Markieren Sie Ihre Wunschorte im Routenplaner oder schreiben Sie mir direkt — ich baue den passenden Tag nach Wetterlage.',
        primaryCta: 'Route mit Alex planen →',
        plannerCta: 'Routenplaner öffnen',
      },
    },
    reelsSection: {
      eyebrow: 'Echtes Showreel',
      titleLead: 'Echte Aufnahmen von Madeira — ',
      titleAccent: 'wenn das Timing stimmt',
      subtitle: 'Derselbe Ort um 07:00 und 13:00 wirkt völlig anders. Echte Clips direkt von der Insel.',
      note: 'Alle Clips oben wurden auf Madeira gefilmt — kein Stockmaterial.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · ÜBER DEN WOLKEN', title: 'Sonnenaufgang über dem Wolkenmeer', description: 'Live-Cam-Check vor Abfahrt für einen klaren Sonnenaufgang am Grat ohne Menschenmassen.', poster: REEL_MEDIA.pico.poster, videoSrc: REEL_MEDIA.pico.video, alt: 'Reisende beim Sonnenaufgang über den Wolken auf Madeira' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · SONNENSTRAHLEN', title: 'Fanal-Lorbeerwald im Morgennebel', description: 'Lichtstrahlen zwischen alten Bäumen vor den Bussen.', poster: REEL_MEDIA.fanal.poster, videoSrc: REEL_MEDIA.fanal.video, alt: 'Fanal Wald Nebel' },
        { id: 'seixal', telemetry: '07:30 · NORDKÜSTE · GOLDENE WELLEN', title: 'Seixal-Strand im Morgenlicht', description: 'Goldene Spiegelungen auf schwarzem Vulkansand.', poster: REEL_MEDIA.seixal.poster, videoSrc: REEL_MEDIA.seixal.video, alt: 'Seixal Sonnenaufgang' },
        { id: 'drone-run', telemetry: 'DJI MINI 4 PRO · FANAL · IN BEWEGUNG', title: 'Ruhiger Drohnenflug über Fanal', description: 'Echte 4K-Luftaufnahme mit Ihnen in natürlicher Bewegung – ganz ohne steifes Posieren.', poster: REEL_MEDIA.droneRun.poster, videoSrc: REEL_MEDIA.droneRun.video, alt: 'DJI Mini 4 Pro Drohnenaufnahme im sonnigen Fanal-Wald auf Madeira' },
      ],
    },
    comfortSection: {
      eyebrow: 'Komfort & Logistik',
      titleLead: 'Alles geregelt, damit Sie ',
      titleAccent: 'den Tag einfach genießen',
      subtitle: 'Bergstraßen, Parken, Wetterwechsel und Drohne übernehme ich.',
      showcase: [
        { id: 'nissan', tag: '1–4 GÄSTE · EIGENES AUTO', title: 'Nissan Qashqai e-Power', description: 'Leiser moderner Hybrid-SUV mit Panoramadach für entspannte Bergfahrten.', image: GEAR_IMAGES.nissan, alt: 'Weißer Nissan Qashqai e-Power' },
        { id: 'mercedes', tag: '5–8 GÄSTE · 9 SITZE', title: 'Mercedes-Benz Minivan', description: 'Für größere Gruppen organisiere ich einen geräumigen 9-Sitzer Mercedes-Benz Minivan.', image: GEAR_IMAGES.mercedes, alt: 'Weißer 9-Sitzer Mercedes-Benz Minivan auf Madeira' },
        { id: 'drone', tag: '4K 60FPS · VERTIKAL & HORIZONTAL', title: 'DJI Mini 4 Pro', description: 'Kompakte, leise Drohne mit echtem Hochformat für Reels und gestochen scharfem 4K.', image: GEAR_IMAGES.drone, alt: 'DJI Mini 4 Pro Drohne über Klippen auf Madeira' },
      ],
      items: [
        { num: '01', title: 'Hotelabholung & Rückfahrt', text: 'Abholung direkt an Ihrer Unterkunft.' },
        { num: '02', title: '5-Sitzer oder 9-Sitzer-Minivan', text: 'Bis 4 Gäste im eigenen Auto; für 5–8 Gäste organisiere ich einen 9-Sitzer.' },
        { num: '03', title: 'Live-Wetter- & Licht-Check', text: 'Echtzeit-Anpassung über unsere Insel-Webcams.' },
        { num: '04', title: 'Legale, sichere Drohnenflüge', text: 'Konform mit portugiesischen ANAC/AAN-Regeln.' },
        { num: '05', title: 'Natürlich ohne steifes Posen', text: 'Lockere Hinweise für filmreife Bewegungen.' },
        { num: '06', title: 'Rohdaten am nächsten Tag', text: 'Download-Link am Folgetag + optionaler Schnitt.' },
      ],
    },
    liveToolsSection: {
      eyebrow: 'Madeira Live Cams Tools',
      titleLead: 'Prüfen Sie live, ',
      titleAccent: 'wo gerade die Sonne scheint',
      subtitle: 'Genau diese Tools nutze ich jeden Morgen vor der Abfahrt.',
      tools: [
        { href: '/live-cams', tag: 'LIVE', title: 'Madeira Live-Webcams', text: 'Aktuelle Sicht an Küsten, Pässen und Aussichtspunkten.', cta: 'Kameras öffnen →' },
        { href: '/#weather-map', tag: 'SUNRISE · WOLKEN', title: 'Sonnenaufgangs- & Wetterguide', text: 'Sicht, Wolkenlagen und Wind für die Top-Spots.', cta: 'Wetter prüfen →' },
        { href: '/trip-plan', tag: 'ROUTE', title: 'Interaktiver Routenplaner', text: 'Wunschorte wählen und direkt an mich senden.', cta: 'Route planen →' },
      ],
    },
    pricingSection: {
      eyebrow: 'Preise & Leistungen',
      titleLead: 'Klare Tagespreise — ',
      titleAccent: 'was enthalten ist',
      mathExplainer:
        'Festpreis für den gesamten 8-Stunden-Tag und Ihre Gruppe (bis 4 Gäste in meinem Auto). Beispiel für 4 Gäste: €200 ÷ 4 = €50/Person; mit Drohne: €300 ÷ 4 = €75/Person. Essen und Eintritts-/Wandergebühren separat.',
      transportNote: 'Für 5–8 Gäste miete ich einen 9-Sitzer-Minivan und bestätige den Gesamtpreis vorab.',
      items: [
        { id: 'day-tour', name: 'Insel-Tour zur besten Zeit', durationTag: '8 Std. · privat', price: '€200', priceNote: 'ganze Gruppe · 1–4 Gäste im Auto', audience: 'Privater Tag an den schönsten Orten bei klarem Licht ohne Massen.', features: ['8 Stunden privat in Ihrem Tempo', 'Dynamische Route per Live-Webcams', 'Abholung & Rückfahrt am Hotel', 'Lokale Restaurant-Tipps'], cta: 'Termin wählen →', inquiryLabel: 'Insel-Tour zur besten Zeit (8 Std., €200)' },
        { id: 'drone-tour', badge: 'Empfohlen', name: 'Tour + Drohnenaufnahmen', durationTag: '8 Std. · Rohdaten morgen', price: '€300', priceNote: 'ganze Gruppe · 1–4 Gäste im Auto', audience: 'Perfekter Tag + filmreife Drohnenaufnahmen mit Ihnen.', features: ['Alles aus der 8-Std.-Tour', 'Drohnenaufnahmen an erlaubten Top-Spots', 'Natürliche Tipps ohne steifes Posen', 'Alle Rohfotos & -videos am nächsten Tag', 'Reels-/4K-Schnitt nach Absprache'], cta: 'Tour + Drohne wählen →', inquiryLabel: 'Tour + Drohnenaufnahmen (8 Std., €300)' },
        { id: 'custom', name: 'Individuelle Anfrage', durationTag: 'Flexibles Format', price: 'Auf Anfrage', priceNote: '5–8 Gäste · Minivan · Schnitt', audience: 'Gruppen 5–8, Heiratsanträge, Sunrise-Sessions oder Brand-Content.', features: ['9-Sitzer-Minivan für 5–8 Gäste', 'Sonnenaufgangs- oder Mehrtagestouren', 'Individueller Plan für Vlogs & Marken', 'Fertiger Schnitt für Reels & 4K'], cta: 'Anfrage besprechen →', inquiryLabel: 'Individuelle Anfrage' },
      ],
      included: ['Abholung & Rückfahrt an Ihrer Unterkunft', '8 private Stunden nur für Ihre Gruppe', 'Live-Webcam-Routenanpassung', 'Rohdaten am nächsten Tag (Paket €300)'],
    },
    faqSection: {
      eyebrow: 'Häufige Fragen',
      titleLead: 'Was vor der Tour ',
      titleAccent: 'oft gefragt wird',
      showMore: 'Mehr Fragen anzeigen',
      showLess: 'Weniger anzeigen',
      items: [
        { q: 'Gilt €200 oder €300 pro Person oder für alle?', a: 'Für den gesamten 8-Stunden-Tag und Ihre Gruppe (bis 4 Gäste in meinem Auto) — bei 4 Personen also €50 bzw. €75 pro Person.' },
        { q: 'Kann man allein oder zu zweit buchen?', a: 'Ja, 100 % privat — keine fremden Mitfahrer.' },
        { q: 'Was passiert bei starkem Wind oder Regen?', a: 'Wir weichen per Live-Cams auf ruhige, sonnige Regionen aus. Ist Fliegen inselweit unsicher, verschieben wir oder wechseln zum €200-Paket.' },
        { q: 'Ist Drohnenfliegen auf Madeira legal?', a: 'Ja, im Rahmen der portugiesischen ANAC/AAN-Regeln.' },
        { q: 'Wir haben noch nie posiert — wirkt es natürlich?', a: 'Aus der Luft wirken natürliche Bewegungen am besten; ich gebe entspannte Hinweise.' },
        { q: 'Welche Dateien sind in €300 enthalten?', a: 'Alle gelungenen Rohfotos und -videos am nächsten Tag; Reels-/4K-Schnitt nach Absprache.' },
        { q: 'Wie läuft es bei 5–8 Personen?', a: 'Ich organisiere einen 9-Sitzer-Minivan und nenne den Gesamtpreis vorab.' },
        { q: 'Ist Abholung inklusive? Was kostet extra?', a: 'Ja, Abholung inklusive. Nur Verpflegung und eventuelle Eintritts-/Trailgebühren sind separat.' },
      ],
    },
    booking: {
      eyebrow: 'Direktkontakt zu Alex',
      titleLead: 'Planen wir Ihre ',
      titleAccent: 'Madeira-Route',
      subtitle: 'Route und Format wählen — Ihre Nachricht für WhatsApp oder Telegram wird direkt vorbereitet.',
      routeLabel: 'Wunschroute',
      routeAny: 'Noch offen — gemeinsam nach Wetter wählen',
      formatLabel: 'Format',
      guestsLabel: 'Personen',
      guestsOptions: [
        { value: '1–2 Personen (5-Sitzer)', label: '1–2 Personen (mein 5-Sitzer)' },
        { value: '3–4 Personen (5-Sitzer)', label: '3–4 Personen (mein 5-Sitzer)' },
        { value: '5–8 Personen (9-Sitzer-Minivan)', label: '5–8 Personen (9-Sitzer-Minivan)' },
      ],
      dateLabel: 'Ungefähre Daten (optional)',
      datePlaceholder: 'z. B. 18.–22. Mai',
      noteLabel: 'Wünsche (optional)',
      notePlaceholder: 'Sonnenaufgang, Fanal, Paar-Shooting, Reels-Schnitt, Hotel in Funchal...',
      whatsappCta: 'Auf WhatsApp schreiben →',
      telegramCta: 'Auf Telegram schreiben →',
      directHint: 'Englisch oder Ukrainisch · persönliche Antwort von Alex',
      stickyCta: 'Termine prüfen · ab €200',
      messageIntro: 'Hi Alex! Ich interessiere mich für eine private Madeira-Tour.',
      messageRoutePrefix: 'Route:',
      messageFormatPrefix: 'Format:',
      messageGuestsPrefix: 'Gruppe:',
      messageDatePrefix: 'Daten:',
      messageNotePrefix: 'Wünsche:',
      messageOutro: 'Hast du freie Termine und wie könnten wir den Tag planen?',
    },
  },

  fr: {
    navLabel: 'Guide & Drone',
    seoTitle: 'Guide Privé & Film Drone à Madère — Alex',
    seoDescription:
      'Itinéraires privés à Madère guidés par les webcams et la lumière avec Alex : 8h €200, avec drone 4K €300 (rushs le lendemain). Jusqu’à 8 pers.',
    breadcrumbHome: 'Accueil',
    breadcrumbPage: 'Guide & Drone',
    hero: {
      eyebrow: 'Madère · Guide Contenu Privé & Drone 4K',
      titleLead: 'Excursions privées & film drone — ',
      titleAccent: 'au bon moment à Madère',
      subtitle:
        'Itinéraires sur mesure sans foule, guidés par les webcams en direct et la lumière. Prise en charge jusqu’à 8 personnes et prises de vue drone 4K en option.',
      primaryCta: 'Vérifier les disponibilités →',
      secondaryCta: 'Voir les itinéraires →',
      pauseLabel: 'Mettre la vidéo en pause',
      playLabel: 'Lire la vidéo',
      imageAlt: 'Falaises de Madère au lever du soleil',
      trustItems: [
        { value: '€200 / €300', label: 'Forfait journée privée (8h) — pas par personne', href: '#pricing' },
        { value: 'Webcams', label: 'Parcours adapté aux nuages et à la lumière en direct', href: '#live-tools' },
        { value: 'Drone 4K', label: 'Prises aériennes de vous + rushs le lendemain', href: '#reels' },
        { value: '1–8 pers.', label: 'Voiture 5 places ou minivan 9 places en location', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'Votre guide',
      titleLead: 'Ravi de vous rencontrer ! Je suis ',
      titleAccent: 'Alex',
      paragraphs: [
        'Je vis à Madère et j’ai créé Madeira Live Cams car la météo change radicalement à 15 minutes de route. Je surveille les caméras, les nuages et le vent chaque jour.',
        'Pas d’arrêts express de 5 minutes : je vous emmène au bon endroit au bon moment et je capture votre journée au drone pour des images dignes du cinéma.',
      ],
      accordions: [
        { title: 'Itinéraire guidé par les webcams', body: 'Contrôle des nuages, de la brume à Fanal et du vent avant de partir.' },
        { title: 'Drone 4K + rushs dès le lendemain', body: 'Vols légaux (ANAC/AAN), indications naturelles et livraison des rushs dès le lendemain ; montage Reels/4K sur demande.' },
        { title: 'Votre journée à votre rythme', body: '100 % privé pour votre groupe, sans stress ni foule.' },
        { title: 'Transfert pour 1 à 8 personnes', body: 'Prise en charge au logement. Jusqu’à 4 pers. en voiture 5 places ; minivan 9 places pour 5–8 pers.' },
      ],
      mediaCaption: 'Alex · Créateur de Madeira Live Cams · Madère',
      portraitAlt: 'Alex, guide privé à Madère devant une bananeraie',
      whatsappCta: 'Écrire sur WhatsApp →',
      telegramCta: 'Écrire sur Telegram →',
    },
    routesSection: {
      eyebrow: 'Itinéraires d’auteur',
      titleLead: 'Itinéraires à Madère — ',
      titleAccent: 'à votre rythme',
      subtitle: 'Chaque itinéraire est une base de 8 heures ajustée le matin même selon la météo en direct.',
      items: [
        { id: 'west', region: 'Ouest', duration: '8 h', recommended: 'Recommandé', title: 'Grand Tour de l’Ouest de Madère', summary: 'Belvédères océaniques, forêt de Fanal dans la brume, sable noir de Seixal et piscines de Porto Moniz.', stops: ['Fanal', 'Seixal', 'Porto Moniz'], priceLabel: '€200 · €300 avec drone', priceSub: 'journée privée', cta: 'Choisir l’itinéraire →', image: ROUTE_IMAGES.west, alt: 'Piscines naturelles de Porto Moniz' },
        { id: 'east', region: 'Est', duration: '8 h', recommended: 'Recommandé', title: 'Est de Madère : Sommets & Cap Volcanique', summary: 'Pico do Arieiro au-dessus des nuages, falaises de Ponta de São Lourenço et Porto da Cruz.', stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'], priceLabel: '€200 · €300 avec drone', priceSub: 'journée privée', cta: 'Choisir l’itinéraire →', image: ROUTE_IMAGES.east, alt: 'Ponta de São Lourenço' },
        { id: 'mountains', region: 'Montagnes · Aube', duration: '8 h', title: 'Lever du Soleil au-dessus des Nuages', summary: 'Départ matinal au Pico do Arieiro avec mer de nuages confirmée et balade calme aux Balcões.', stops: ['Pico do Arieiro', 'Balcões', 'Cols alpins'], priceLabel: '€200 · €300 avec drone', priceSub: 'journée privée', cta: 'Choisir l’itinéraire →', image: ROUTE_IMAGES.mountains, alt: 'Pico do Arieiro' },
        { id: 'north', region: 'Nord', duration: '8 h', title: 'Côte Nord Sauvage & Cascades', summary: 'Falaises vertes de Seixal et São Vicente, cascades côtières et spots paisibles.', stops: ['Seixal', 'São Vicente', 'Cascades'], priceLabel: '€200 · €300 avec drone', priceSub: 'journée privée', cta: 'Choisir l’itinéraire →', image: ROUTE_IMAGES.north, alt: 'Seixal côte nord' },
        { id: 'southwest', region: 'Sud-Ouest', duration: '8 h', title: 'Sud-Ouest Ensoleillé & Coucher de Soleil', summary: 'Ponta do Sol, cascade dos Anjos, côte douce et lumière dorée du soir.', stops: ['Ponta do Sol', 'Cascade Anjos', 'Falaises ouest'], priceLabel: '€200 · €300 avec drone', priceSub: 'journée privée', cta: 'Choisir l’itinéraire →', image: ROUTE_IMAGES.southwest, alt: 'Cascade dos Anjos' },
        { id: 'content-day', region: 'Contenu · Drone', duration: 'Flexible', title: 'Journée Contenu Sur Mesure (Couples, Créateurs)', summary: 'Pensée pour la lumière : demande en mariage, vlog ou montage Reels/4K clé en main.', stops: ['Plan lumière', 'Drone 4K', 'Rushs + Montage'], priceLabel: 'Sur devis', priceSub: '1–8 pers. · voiture ou minivan', cta: 'Discuter du projet →', image: ROUTE_IMAGES.content, alt: 'Forêt de Fanal' },
      ],
      customBanner: {
        title: 'Envie de composer votre propre itinéraire ?',
        text: 'Sélectionnez vos lieux préférés dans notre planificateur ou écrivez-moi directement.',
        primaryCta: 'Créer mon itinéraire →',
        plannerCta: 'Ouvrir le planificateur',
      },
    },
    reelsSection: {
      eyebrow: 'Showreel réel',
      titleLead: 'Images réelles de Madère — ',
      titleAccent: 'au bon créneau',
      subtitle: 'Le même lieu à 07h00 et 13h00 change du tout au tout. Extraits réels tournés sur l’île.',
      note: 'Toutes les vidéos ci-dessus ont été filmées à Madère — aucun stock.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · AU-DESSUS DES NUAGES', title: 'Lever de soleil au-dessus des nuages', description: 'Vérification des webcams pour admirer l’aube sur la crête sans foule.', poster: REEL_MEDIA.pico.poster, videoSrc: REEL_MEDIA.pico.video, alt: 'Voyageurs devant le lever du soleil au-dessus des nuages à Madère' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · RAYONS DANS LA BRUME', title: 'Forêt de Fanal dans la brume dorée', description: 'Rayons de soleil entre arbres centenaires avant les cars.', poster: REEL_MEDIA.fanal.poster, videoSrc: REEL_MEDIA.fanal.video, alt: 'Forêt de Fanal' },
        { id: 'seixal', telemetry: '07:30 · CÔTE NORD · VAGUES DORÉES', title: 'Sable noir de Seixal à l’aube', description: 'Reflets dorés sur le sable volcanique humide.', poster: REEL_MEDIA.seixal.poster, videoSrc: REEL_MEDIA.seixal.video, alt: 'Plage de Seixal' },
        { id: 'drone-run', telemetry: 'DJI MINI 4 PRO · FANAL · EN MOUVEMENT', title: 'Suivi drone fluide sur la prairie de Fanal', description: 'Plan aérien 4K réel avec vous en mouvement naturel, sans poses figées.', poster: REEL_MEDIA.droneRun.poster, videoSrc: REEL_MEDIA.droneRun.video, alt: 'Plan drone DJI Mini 4 Pro sur la prairie ensoleillée de Fanal à Madère' },
      ],
    },
    comfortSection: {
      eyebrow: 'Confort & logistique',
      titleLead: 'Tout est pensé pour ',
      titleAccent: 'profiter sereinement',
      subtitle: 'Routes de montagne, stationnement, météo et drone sont gérés pour vous.',
      showcase: [
        { id: 'nissan', tag: '1–4 PERS. · VOITURE PROPRE', title: 'Nissan Qashqai e-Power', description: 'SUV hybride moderne et silencieux avec toit panoramique pour les routes de montagne.', image: GEAR_IMAGES.nissan, alt: 'Nissan Qashqai e-Power blanc' },
        { id: 'mercedes', tag: '5–8 PERS. · 9 PLACES', title: 'Mercedes-Benz Minivan', description: 'Pour les grands groupes, je loue un spacieux minivan Mercedes-Benz 9 places.', image: GEAR_IMAGES.mercedes, alt: 'Minivan Mercedes-Benz 9 places blanc à Madère' },
        { id: 'drone', tag: '4K 60FPS · VERTICAL & HORIZONTAL', title: 'DJI Mini 4 Pro', description: 'Drone compact et discret avec cadrage vertical natif pour Reels et vidéo 4K nette.', image: GEAR_IMAGES.drone, alt: 'Drone DJI Mini 4 Pro au-dessus des falaises de Madère' },
      ],
      items: [
        { num: '01', title: 'Prise en charge au logement', text: 'Aller et retour devant votre hôtel ou appartement.' },
        { num: '02', title: 'Voiture 5 places ou minivan 9 places', text: 'Jusqu’à 4 pers. en voiture ; minivan 9 places pour 5–8 pers.' },
        { num: '03', title: 'Suivi météo en direct', text: 'Adaptation temps réel grâce aux webcams de l’île.' },
        { num: '04', title: 'Vols drone légaux et sûrs', text: 'Respect des règles portugaises ANAC/AAN.' },
        { num: '05', title: 'Naturel, sans pose figée', text: 'Indications simples pour un rendu fluide et cinéma.' },
        { num: '06', title: 'Rushs livrés le lendemain', text: 'Lien dès le lendemain + montage Reels/4K en option.' },
      ],
    },
    liveToolsSection: {
      eyebrow: 'Outils Madeira Live Cams',
      titleLead: 'Vérifiez en direct ',
      titleAccent: 'où brille le soleil',
      subtitle: 'Les outils exacts que j’utilise chaque matin avant nos sorties.',
      tools: [
        { href: '/live-cams', tag: 'LIVE', title: 'Webcams en direct', text: 'Visibilité réelle sur les côtes et sommets en ce moment.', cta: 'Voir les caméras →' },
        { href: '/#weather-map', tag: 'AUBE · NUAGES', title: 'Guide météo & levers de soleil', text: 'Nuages, vent et visibilité sur les spots clés.', cta: 'Voir la météo →' },
        { href: '/trip-plan', tag: 'ITINÉRAIRE', title: 'Planificateur de voyage', text: 'Choisissez vos points d’intérêt et envoyez-les moi.', cta: 'Planifier →' },
      ],
    },
    pricingSection: {
      eyebrow: 'Tarifs & inclus',
      titleLead: 'Tarifs clairs par journée — ',
      titleAccent: 'ce qui est inclus',
      mathExplainer:
        'Forfait pour la journée privée de 8h et tout votre groupe (jusqu’à 4 pers. en voiture). Exemple pour 4 pers. : €200 ÷ 4 = €50/pers. ; avec drone : €300 ÷ 4 = €75/pers. Repas et billets/taxes de sentiers en sus.',
      transportNote: 'Pour 5–8 personnes, je loue un minivan 9 places et confirme le total avant réservation.',
      items: [
        { id: 'day-tour', name: 'Itinéraire au Bon Moment', durationTag: '8 h · privé', price: '€200', priceNote: 'tout le groupe · 1–4 pers.', audience: 'Journée privée vers les meilleurs spots sous la bonne lumière.', features: ['8 heures privées à votre rythme', 'Parcours ajusté par webcams', 'Prise en charge au logement', 'Bonnes adresses locales'], cta: 'Choisir une date →', inquiryLabel: 'Itinéraire au Bon Moment (8h, €200)' },
        { id: 'drone-tour', badge: 'Recommandé', name: 'Itinéraire + Film Drone', durationTag: '8 h · rushs demain', price: '€300', priceNote: 'tout le groupe · 1–4 pers.', audience: 'Superbe journée + prises aériennes de vous au drone.', features: ['Tout le contenu de la journée 8h', 'Prises de vue drone dans les zones autorisées', 'Direction naturelle sans pose figée', 'Tous les rushs livrés le lendemain', 'Montage Reels / 4K sur demande'], cta: 'Choisir tour + drone →', inquiryLabel: 'Itinéraire + Film Drone (8h, €300)' },
        { id: 'custom', name: 'Demande Sur Mesure', durationTag: 'Format flexible', price: 'Sur devis', priceNote: '5–8 pers. · minivan · montage', audience: 'Groupes 5–8, demandes en mariage, levers du soleil ou marques.', features: ['Minivan 9 places pour 5–8 pers.', 'Sessions aube/crépuscule ou plusieurs jours', 'Scénario sur mesure vlog ou marque', 'Montage clé en main Reels & 4K'], cta: 'Discuter de la demande →', inquiryLabel: 'Demande Sur Mesure' },
      ],
      included: ['Prise en charge et retour au logement', '8 heures privées pour votre groupe', 'Adaptation en direct via webcams', 'Rushs drone le lendemain (formule €300)'],
    },
    faqSection: {
      eyebrow: 'FAQ',
      titleLead: 'Questions fréquentes ',
      titleAccent: 'avant le départ',
      showMore: 'Afficher plus de questions',
      showLess: 'Afficher moins',
      items: [
        { q: '€200 ou €300, est-ce par personne ou pour le groupe ?', a: 'C’est pour toute la journée privée de 8h et votre groupe (jusqu’à 4 pers.) — soit €50 ou €75 par personne à 4.' },
        { q: 'Peut-on réserver à 1 ou 2 personnes ?', a: 'Bien sûr, c’est 100 % privé sans autres voyageurs.' },
        { q: 'Et s’il y a trop de vent ou de pluie ?', a: 'Nous adaptons la route via les webcams vers les zones dégagées. Si le vol est impossible partout, nous reportons ou passons à €200.' },
        { q: 'Le drone est-il légal à Madère ?', a: 'Oui, dans le respect des règles ANAC/AAN.' },
        { q: 'Nous ne savons pas poser — sera-ce naturel ?', a: 'Oui, au drone les mouvements naturels rendent le mieux.' },
        { q: 'Quels fichiers sont inclus dans €300 ?', a: 'Toutes les photos et vidéos brutes le lendemain ; montage Reels/4K sur demande.' },
        { q: 'Comment faire pour 5–8 personnes ?', a: 'Je loue un minivan 9 places et confirme le prix total avant réservation.' },
        { q: 'Le transfert est-il inclus ?', a: 'Oui. Seuls les repas et billets/taxes de sentiers restent à part.' },
      ],
    },
    booking: {
      eyebrow: 'Contact direct avec Alex',
      titleLead: 'Construisons votre ',
      titleAccent: 'journée à Madère',
      subtitle: 'Choisissez itinéraire et formule pour ouvrir un message prêt sur WhatsApp ou Telegram.',
      routeLabel: 'Itinéraire souhaité',
      routeAny: 'Pas encore décidé — selon la météo',
      formatLabel: 'Formule',
      guestsLabel: 'Groupe',
      guestsOptions: [
        { value: '1–2 personnes (voiture 5 places)', label: '1–2 personnes (voiture 5 places)' },
        { value: '3–4 personnes (voiture 5 places)', label: '3–4 personnes (voiture 5 places)' },
        { value: '5–8 personnes (minivan 9 places)', label: '5–8 personnes (location minivan 9 places)' },
      ],
      dateLabel: 'Dates approximatives (optionnel)',
      datePlaceholder: 'Ex. : 18–22 mai',
      noteLabel: 'Notes (optionnel)',
      notePlaceholder: 'Lever du soleil, Fanal, couple, montage Reels, hôtel à Funchal...',
      whatsappCta: 'Écrire sur WhatsApp →',
      telegramCta: 'Écrire sur Telegram →',
      directHint: 'Anglais ou ukrainien · réponse personnelle d’Alex',
      stickyCta: 'Voir dates · dès €200',
      messageIntro: 'Bonjour Alex ! Je suis intéressé(e) par une journée privée à Madère.',
      messageRoutePrefix: 'Itinéraire :',
      messageFormatPrefix: 'Formule :',
      messageGuestsPrefix: 'Groupe :',
      messageDatePrefix: 'Dates :',
      messageNotePrefix: 'Notes :',
      messageOutro: 'Peux-tu me confirmer tes disponibilités et comment organiser le parcours ?',
    },
  },

  es: {
    navLabel: 'Guía y Dron',
    seoTitle: 'Guía Privado y Grabación con Dron en Madeira — Alex',
    seoDescription:
      'Rutas privadas en Madeira guiadas por webcams y luz con Alex: 8h €200, con dron 4K €300 (archivos en bruto al día siguiente). Hasta 8 personas.',
    breadcrumbHome: 'Inicio',
    breadcrumbPage: 'Guía y Dron',
    hero: {
      eyebrow: 'Madeira · Guía de Contenido Privado y Dron 4K',
      titleLead: 'Rutas privadas y grabación con dron — ',
      titleAccent: 'en el momento justo en Madeira',
      subtitle:
        'Rutas de autor sin multitudes ni prisas, guiadas por webcams en directo y la mejor luz. Recogida en hotel hasta 8 personas y vídeo aéreo 4K opcional contigo.',
      primaryCta: 'Consultar fechas libres →',
      secondaryCta: 'Ver rutas →',
      pauseLabel: 'Pausar vídeo de fondo',
      playLabel: 'Reproducir vídeo de fondo',
      imageAlt: 'Acantilados de Madeira al amanecer',
      trustItems: [
        { value: '€200 / €300', label: 'Precio fijo por día privado (8h) — no por persona', href: '#pricing' },
        { value: 'Webcams', label: 'Ruta flexible según nubes y luz en tiempo real', href: '#live-tools' },
        { value: 'Dron 4K', label: 'Tomas aéreas contigo + archivos al día siguiente', href: '#reels' },
        { value: '1–8 pers.', label: 'Mi coche de 5 plazas o minivan de 9 plazas', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'Sobre el guía',
      titleLead: '¡Encantado! Soy ',
      titleAccent: 'Alex',
      paragraphs: [
        'Vivo en Madeira y creé Madeira Live Cams porque aquí el tiempo cambia por completo a 15 minutos en coche. Sigo las cámaras, las nubes y el viento cada día.',
        'No hago paradas apresuradas de 5 minutos: te llevo al lugar adecuado a la hora exacta y lo capturo desde el aire con dron.',
      ],
      accordions: [
        { title: 'Ruta por webcams en directo', body: 'Reviso nubes, niebla en Fanal y viento antes de salir para buscar la mejor luz.' },
        { title: 'Dron 4K + archivos en bruto mañana', body: 'Vuelo legal en zonas permitidas (ANAC/AAN), movimiento natural y archivos en bruto al día siguiente; edición Reels/4K bajo acuerdo.' },
        { title: 'Tu día a tu ritmo', body: '100 % privado para tu grupo, sin prisas ni desconocidos.' },
        { title: 'Traslado cómodo para 1–8 personas', body: 'Recogida en alojamiento. Hasta 4 personas en mi coche; para 5–8 organizo minivan de 9 plazas.' },
      ],
      mediaCaption: 'Alex · Creador de Madeira Live Cams · Madeira',
      portraitAlt: 'Alex, guía privado en Madeira junto a una plantación de plátanos',
      whatsappCta: 'Escribir por WhatsApp →',
      telegramCta: 'Escribir por Telegram →',
    },
    routesSection: {
      eyebrow: 'Rutas de autor',
      titleLead: 'Rutas por Madeira — ',
      titleAccent: 'a tu ritmo',
      subtitle: 'Cada ruta es una base de 8 horas que adaptamos ese día según el clima en directo.',
      items: [
        { id: 'west', region: 'Oeste', duration: '8 h', recommended: 'Recomendado', title: 'Gran Viaje por el Oeste de Madeira', summary: 'Miradores sobre el océano, bosque de Fanal con niebla, playa negra de Seixal y piscinas de Porto Moniz.', stops: ['Fanal', 'Seixal', 'Porto Moniz'], priceLabel: '€200 · €300 con dron', priceSub: 'día privado completo', cta: 'Elegir ruta →', image: ROUTE_IMAGES.west, alt: 'Piscinas naturales Porto Moniz' },
        { id: 'east', region: 'Este', duration: '8 h', recommended: 'Recomendado', title: 'Este de Madeira: Cumbres y Cabo Volcánico', summary: 'Pico do Arieiro sobre las nubes, acantilados de Ponta de São Lourenço y Porto da Cruz.', stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'], priceLabel: '€200 · €300 con dron', priceSub: 'día privado completo', cta: 'Elegir ruta →', image: ROUTE_IMAGES.east, alt: 'Ponta de São Lourenço' },
        { id: 'mountains', region: 'Montañas · Alba', duration: '8 h', title: 'Amanecer sobre el Mar de Nubes', summary: 'Salida temprana a Pico do Arieiro con inversión confirmada y paseo tranquilo a Balcões.', stops: ['Pico do Arieiro', 'Balcões', 'Cumbres'], priceLabel: '€200 · €300 con dron', priceSub: 'día privado completo', cta: 'Elegir ruta →', image: ROUTE_IMAGES.mountains, alt: 'Pico do Arieiro' },
        { id: 'north', region: 'Norte', duration: '8 h', title: 'Costa Norte Salvaje y Cascadas', summary: 'Acantilados verdes de Seixal y São Vicente, cascadas costeras y miradores tranquilos.', stops: ['Seixal', 'São Vicente', 'Cascadas'], priceLabel: '€200 · €300 con dron', priceSub: 'día privado completo', cta: 'Elegir ruta →', image: ROUTE_IMAGES.north, alt: 'Playa de Seixal' },
        { id: 'southwest', region: 'Suroeste', duration: '8 h', title: 'Suroeste Soleado y Atardecer', summary: 'Ponta do Sol, Cascada dos Anjos, costa tranquila y luz dorada de tarde.', stops: ['Ponta do Sol', 'Cascada Anjos', 'Acantilados oeste'], priceLabel: '€200 · €300 con dron', priceSub: 'día privado completo', cta: 'Elegir ruta →', image: ROUTE_IMAGES.southwest, alt: 'Cascada dos Anjos' },
        { id: 'content-day', region: 'Contenido · Dron', duration: 'Flexible', title: 'Día de Contenido a Medida (Parejas, Creadores)', summary: 'Diseñado alrededor de la luz: pedidas, vlogs o edición Reels/4K llave en mano.', stops: ['Plan por luz', 'Dron 4K', 'Bruto + Edición'], priceLabel: 'A consultar', priceSub: '1–8 pers. · coche o minivan', cta: 'Hablar de la idea →', image: ROUTE_IMAGES.content, alt: 'Bosque de Fanal' },
      ],
      customBanner: {
        title: '¿Quieres crear tu propia ruta?',
        text: 'Elige tus puntos favoritos en nuestro planificador o escríbeme directamente.',
        primaryCta: 'Crear ruta con Alex →',
        plannerCta: 'Abrir planificador',
      },
    },
    reelsSection: {
      eyebrow: 'Showreel real',
      titleLead: 'Tomas reales de Madeira — ',
      titleAccent: 'llegando a tiempo',
      subtitle: 'El mismo lugar a las 07:00 y a las 13:00 es otro mundo. Vídeos reales grabados en la isla.',
      note: 'Todos los vídeos de arriba están grabados en Madeira — cero stock.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · SOBRE LAS NUBES', title: 'Amanecer sobre el mar de nubes', description: 'Revisamos el mar de nubes en las webcams para vivir el amanecer en la cresta sin multitudes.', poster: REEL_MEDIA.pico.poster, videoSrc: REEL_MEDIA.pico.video, alt: 'Viajeros viendo el amanecer sobre el mar de nubes en Madeira' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · RAYOS EN LA NIEBLA', title: 'Bosque de Fanal en niebla soleada', description: 'Rayos de sol entre árboles centenarios antes de los autobuses.', poster: REEL_MEDIA.fanal.poster, videoSrc: REEL_MEDIA.fanal.video, alt: 'Bosque de Fanal' },
        { id: 'seixal', telemetry: '07:30 · COSTA NORTE · OLAS DORADAS', title: 'Arena negra de Seixal al alba', description: 'Reflejos dorados en la arena volcánica húmeda.', poster: REEL_MEDIA.seixal.poster, videoSrc: REEL_MEDIA.seixal.video, alt: 'Playa de Seixal' },
        { id: 'drone-run', telemetry: 'DJI MINI 4 PRO · FANAL · EN MOVIMIENTO', title: 'Vuelo suave con dron en Fanal', description: 'Toma aérea 4K real contigo en movimiento natural, sin poses forzadas.', poster: REEL_MEDIA.droneRun.poster, videoSrc: REEL_MEDIA.droneRun.video, alt: 'Grabación con dron DJI Mini 4 Pro en la pradera soleada de Fanal en Madeira' },
      ],
    },
    comfortSection: {
      eyebrow: 'Comodidad y logística',
      titleLead: 'Todo resuelto para que ',
      titleAccent: 'solo disfrutes el día',
      subtitle: 'Carreteras de montaña, aparcamiento, clima y dron van por mi cuenta.',
      showcase: [
        { id: 'nissan', tag: '1–4 PERS. · COCHE PROPIO', title: 'Nissan Qashqai e-Power', description: 'SUV híbrido moderno y silencioso con techo panorámico para carreteras de montaña.', image: GEAR_IMAGES.nissan, alt: 'Nissan Qashqai e-Power blanco' },
        { id: 'mercedes', tag: '5–8 PERS. · 9 PLAZAS', title: 'Mercedes-Benz Minivan', description: 'Para grupos grandes organizo una espaciosa minivan Mercedes-Benz de 9 plazas.', image: GEAR_IMAGES.mercedes, alt: 'Minivan Mercedes-Benz de 9 plazas en Madeira' },
        { id: 'drone', tag: '4K 60FPS · VERTICAL Y HORIZONTAL', title: 'DJI Mini 4 Pro', description: 'Dron compacto y silencioso con vídeo vertical nativo para Reels y 4K nítido.', image: GEAR_IMAGES.drone, alt: 'Dron DJI Mini 4 Pro sobre acantilados de Madeira' },
      ],
      items: [
        { num: '01', title: 'Recogida en tu alojamiento', text: 'Recogida y regreso en la puerta de tu hotel o apartamento.' },
        { num: '02', title: 'Coche 5 plazas o minivan 9 plazas', text: 'Hasta 4 personas en mi coche; minivan de 9 plazas para 5–8.' },
        { num: '03', title: 'Control meteorológico en directo', text: 'Ajuste en tiempo real con nuestras webcams.' },
        { num: '04', title: 'Vuelo legal y seguro de dron', text: 'Cumpliendo la normativa portuguesa ANAC/AAN.' },
        { num: '05', title: 'Natural, sin poses forzadas', text: 'Indicaciones sencillas para tomas cinematográficas.' },
        { num: '06', title: 'Archivos en bruto al día siguiente', text: 'Enlace al día siguiente + edición Reels/4K opcional.' },
      ],
    },
    liveToolsSection: {
      eyebrow: 'Herramientas Madeira Live Cams',
      titleLead: 'Mira ahora mismo ',
      titleAccent: 'dónde brilla el sol',
      subtitle: 'Las mismas herramientas que reviso cada mañana antes de salir.',
      tools: [
        { href: '/live-cams', tag: 'LIVE', title: 'Webcams en directo', text: 'Visibilidad real en costas, pasos y miradores ahora mismo.', cta: 'Ver cámaras →' },
        { href: '/#weather-map', tag: 'ALBA · NUBES', title: 'Guía del tiempo y amanecer', text: 'Nubes, viento y visibilidad en los puntos clave.', cta: 'Ver clima →' },
        { href: '/trip-plan', tag: 'RUTA', title: 'Planificador de viaje', text: 'Elige tus puntos y envíamelos para armar el día.', cta: 'Planificar →' },
      ],
    },
    pricingSection: {
      eyebrow: 'Precios e incluidos',
      titleLead: 'Precios claros por día — ',
      titleAccent: 'qué incluye',
      mathExplainer:
        'Precio fijo por 8 horas privadas para todo tu grupo (hasta 4 personas en mi coche). Ejemplo para 4 personas: €200 ÷ 4 = €50/persona; con dron: €300 ÷ 4 = €75/persona. Comida y entradas/tasas de senderos aparte.',
      transportNote: 'Para 5–8 personas alquilo una minivan de 9 plazas y confirmo el total antes de reservar.',
      items: [
        { id: 'day-tour', name: 'Ruta en el Momento Justo', durationTag: '8 h · privado', price: '€200', priceNote: 'todo el grupo · 1–4 pers.', audience: 'Día privado por los mejores lugares con buena luz y sin multitudes.', features: ['8 horas privadas a tu ritmo', 'Ruta dinámica con webcams', 'Recogida y regreso en hotel', 'Recomendaciones locales'], cta: 'Elegir fecha →', inquiryLabel: 'Ruta en el Momento Justo (8h, €200)' },
        { id: 'drone-tour', badge: 'Recomendado', name: 'Ruta + Grabación Dron', durationTag: '8 h · bruto mañana', price: '€300', priceNote: 'todo el grupo · 1–4 pers.', audience: 'Un gran día + tomas aéreas de dron contigo en los mejores paisajes.', features: ['Todo lo de la ruta de 8h', 'Grabación con dron en zonas permitidas', 'Indicaciones naturales sin poses rígidas', 'Todas las fotos y vídeos en bruto al día siguiente', 'Edición Reels / 4K bajo acuerdo'], cta: 'Elegir tour + dron →', inquiryLabel: 'Ruta + Grabación Dron (8h, €300)' },
        { id: 'custom', name: 'Solicitud a Medida', durationTag: 'Formato flexible', price: 'A consultar', priceNote: '5–8 pers. · minivan · edición', audience: 'Grupos 5–8, pedidas, amaneceres o contenido de marca.', features: ['Minivan 9 plazas para 5–8 pers.', 'Sesiones de amanecer o varios días', 'Guion a medida para vlog o marca', 'Edición completa Reels y 4K'], cta: 'Hablar de la idea →', inquiryLabel: 'Solicitud a Medida' },
      ],
      included: ['Recogida y regreso en tu alojamiento', '8 horas privadas solo para tu grupo', 'Ajustes en directo con webcams', 'Archivos en bruto al día siguiente (paquete €300)'],
    },
    faqSection: {
      eyebrow: 'Preguntas frecuentes',
      titleLead: 'Dudas habituales ',
      titleAccent: 'antes del viaje',
      showMore: 'Ver más preguntas',
      showLess: 'Ver menos',
      items: [
        { q: '¿€200 o €300 es por persona o por todo el grupo?', a: 'Es por el día privado de 8 horas y todo tu grupo (hasta 4 personas) — €50 o €75 por persona si sois 4.' },
        { q: '¿Podemos reservar para 1 o 2 personas?', a: 'Sí, 100 % privado sin desconocidos.' },
        { q: '¿Qué pasa si hay viento fuerte o lluvia?', a: 'Adaptamos la ruta por webcams hacia zonas despejadas. Si no es seguro volar en toda la isla, movemos la fecha o pasamos al formato €200.' },
        { q: '¿Es legal volar dron en Madeira?', a: 'Sí, cumpliendo las normas portuguesas ANAC/AAN.' },
        { q: 'Nunca hemos posado — ¿quedará natural?', a: 'Sí, desde el aire el movimiento natural luce mejor que posar.' },
        { q: '¿Qué archivos incluye €300?', a: 'Todas las fotos y vídeos en bruto al día siguiente; edición Reels/4K bajo acuerdo.' },
        { q: '¿Cómo funciona para 5–8 personas?', a: 'Alquilo una minivan de 9 plazas y confirmamos el precio total antes.' },
        { q: '¿Incluye recogida? ¿Qué va aparte?', a: 'Sí, recogida incluida. Solo comidas y entradas/tasas de senderos van aparte.' },
      ],
    },
    booking: {
      eyebrow: 'Contacto directo con Alex',
      titleLead: 'Armemos tu ruta ',
      titleAccent: 'por Madeira',
      subtitle: 'Elige ruta y formato para abrir un mensaje listo en WhatsApp o Telegram.',
      routeLabel: 'Ruta preferida',
      routeAny: 'Aún no lo sé — elegimos según el tiempo',
      formatLabel: 'Formato',
      guestsLabel: 'Personas',
      guestsOptions: [
        { value: '1–2 personas (coche 5 plazas)', label: '1–2 personas (coche 5 plazas)' },
        { value: '3–4 personas (coche 5 plazas)', label: '3–4 personas (coche 5 plazas)' },
        { value: '5–8 personas (minivan 9 plazas)', label: '5–8 personas (alquiler minivan 9 plazas)' },
      ],
      dateLabel: 'Fechas aproximadas (opcional)',
      datePlaceholder: 'Ej.: 18–22 de mayo',
      noteLabel: 'Detalles (opcional)',
      notePlaceholder: 'Amanecer, Fanal, pareja, edición Reels, hotel en Funchal...',
      whatsappCta: 'Escribir por WhatsApp →',
      telegramCta: 'Escribir por Telegram →',
      directHint: 'Inglés o ucraniano · respuesta personal de Alex',
      stickyCta: 'Ver fechas · desde €200',
      messageIntro: '¡Hola Alex! Me interesa una ruta privada por Madeira.',
      messageRoutePrefix: 'Ruta:',
      messageFormatPrefix: 'Formato:',
      messageGuestsPrefix: 'Grupo:',
      messageDatePrefix: 'Fechas:',
      messageNotePrefix: 'Detalles:',
      messageOutro: '¿Me confirmas disponibilidad y cómo planificar el día?',
    },
  },

  pl: {
    navLabel: 'Przewodnik i Dron',
    seoTitle: 'Prywatny Przewodnik i Filmowanie Dronem na Maderze — Alex',
    seoDescription:
      'Prywatne trasy po Maderze według kamer na żywo i światła z Alexem: 8 godz. €200, z dronem 4K €300 (surowe pliki następnego dnia). Do 8 osób.',
    breadcrumbHome: 'Strona główna',
    breadcrumbPage: 'Przewodnik i Dron',
    hero: {
      eyebrow: 'Madera · Prywatny Content-Guide & Dron 4K',
      titleLead: 'Prywatne trasy i filmowanie dronem — ',
      titleAccent: 'o właściwej porze na Maderze',
      subtitle:
        'Autorskie trasy bez tłumów i pośpiechu według kamer na żywo i światła. Odbiór spod hotelu (do 8 osób) i opcjonalne ujęcia 4K z drona z wami w roli głównej.',
      primaryCta: 'Sprawdź wolne terminy →',
      secondaryCta: 'Zobacz trasy →',
      pauseLabel: 'Wstrzymaj wideo w tle',
      playLabel: 'Odtwórz wideo w tle',
      imageAlt: 'Klify Madery o wschodzie słońca',
      trustItems: [
        { value: '€200 / €300', label: 'Stała cena za cały dzień (8 godz.) — nie od osoby', href: '#pricing' },
        { value: 'Kamery', label: 'Elastyczna trasa pod chmury i światło na żywo', href: '#live-tools' },
        { value: 'Dron 4K', label: 'Ujęcia z powietrza + surowe pliki następnego dnia', href: '#reels' },
        { value: '1–8 osób', label: 'Moje auto 5-osobowe lub minivan 9-osobowy', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'O przewodniku',
      titleLead: 'Miło was poznać! Jestem ',
      titleAccent: 'Alex',
      paragraphs: [
        'Mieszkam na Maderze i stworzyłem Madeira Live Cams, bo tutaj 15 minut jazdy potrafi zmienić mgłę w pełne słońce. Codziennie śledzę kamery, chmury i wiatr.',
        'Nie robię 5-minutowych postojów z zegarkiem w ręku. Zabieram was we właściwe miejsce o idealnej porze i utrwalam to z drona.',
      ],
      accordions: [
        { title: 'Trasa według kamer na żywo', body: 'Przed wyjazdem sprawdzam chmury, mgłę w Fanal i wiatr na szczytach.' },
        { title: 'Dron 4K + surowe pliki już jutro', body: 'Legalne loty (ANAC/AAN), naturalny ruch i wszystkie surowe pliki następnego dnia; montaż Reels/4K po uzgodnieniu.' },
        { title: 'Wasz dzień w waszym tempie', body: '100% prywatnie tylko dla waszej ekipy.' },
        { title: 'Wygodny transport dla 1–8 osób', body: 'Odbiór spod hotelu. Do 4 osób moim autem; dla 5–8 osób organizuję wynajem minivana 9-osobowego.' },
      ],
      mediaCaption: 'Alex · Twórca Madeira Live Cams · Madera',
      portraitAlt: 'Alex, prywatny przewodnik na Maderze na tle bananowców',
      whatsappCta: 'Napisz na WhatsApp →',
      telegramCta: 'Napisz na Telegram →',
    },
    routesSection: {
      eyebrow: 'Autorskie trasy',
      titleLead: 'Trasy po Maderze — ',
      titleAccent: 'w waszym tempie',
      subtitle: 'Każda trasa to 8-godzinna baza dopasowywana rano pod realne kamery i światło.',
      items: [
        { id: 'west', region: 'Zachód', duration: '8 godz.', recommended: 'Polecam', title: 'Wielka Podróż po Zachodniej Maderze', summary: 'Punkty widokowe, mistyczny las Fanal we mgle, czarny piasek Seixal i baseny Porto Moniz.', stops: ['Fanal', 'Seixal', 'Porto Moniz'], priceLabel: '€200 · €300 z dronem', priceSub: 'cały prywatny dzień', cta: 'Wybierz trasę →', image: ROUTE_IMAGES.west, alt: 'Baseny Porto Moniz' },
        { id: 'east', region: 'Wschód', duration: '8 godz.', recommended: 'Polecam', title: 'Wschód Madery: Szczyty i Półwysep', summary: 'Pico do Arieiro ponad chmurami, klify Ponta de São Lourenço i Porto da Cruz.', stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'], priceLabel: '€200 · €300 z dronem', priceSub: 'cały prywatny dzień', cta: 'Wybierz trasę →', image: ROUTE_IMAGES.east, alt: 'Ponta de São Lourenço' },
        { id: 'mountains', region: 'Góry · Świt', duration: '8 godz.', title: 'Wschód Słońca Ponad Chmurami', summary: 'Poranny wyjazd na Pico do Arieiro przy sprawdzonej inwersji i spokojny spacer na Balcões.', stops: ['Pico do Arieiro', 'Balcões', 'Przełęcze'], priceLabel: '€200 · €300 z dronem', priceSub: 'cały prywatny dzień', cta: 'Wybierz trasę →', image: ROUTE_IMAGES.mountains, alt: 'Pico do Arieiro' },
        { id: 'north', region: 'Północ', duration: '8 godz.', title: 'Dzika Północ: Klify i Wodospady', summary: 'Zielone urwiska Seixal i São Vicente, nadmorskie wodospady i spokojne punkty widokowe.', stops: ['Seixal', 'São Vicente', 'Wodospady'], priceLabel: '€200 · €300 z dronem', priceSub: 'cały prywatny dzień', cta: 'Wybierz trasę →', image: ROUTE_IMAGES.north, alt: 'Plaża Seixal' },
        { id: 'southwest', region: 'Południowy zachód', duration: '8 godz.', title: 'Słoneczny Południowy Zachód i Zachód Słońca', summary: 'Ponta do Sol, wodospad Anjos, spokojne wybrzeże i złote światło wieczorem.', stops: ['Ponta do Sol', 'Wodospad Anjos', 'Klify zachodu'], priceLabel: '€200 · €300 z dronem', priceSub: 'cały prywatny dzień', cta: 'Wybierz trasę →', image: ROUTE_IMAGES.southwest, alt: 'Wodospad Anjos' },
        { id: 'content-day', region: 'Content · Dron', duration: 'Elastycznie', title: 'Indywidualny Dzień Contentowy (Pary, Twórcy)', summary: 'Ułożony pod światło: zaręczyny, vlog lub gotowy montaż Reels/4K.', stops: ['Plan pod światło', 'Dron 4K', 'Surowe + Montaż'], priceLabel: 'Indywidualnie', priceSub: '1–8 osób · auto lub minivan', cta: 'Omów pomysł →', image: ROUTE_IMAGES.content, alt: 'Las Fanal' },
      ],
      customBanner: {
        title: 'Chcesz ułożyć własną trasę po Maderze?',
        text: 'Wybierz punkty w naszym planerze albo napisz do mnie bezpośrednio.',
        primaryCta: 'Ułóż trasę z Alexem →',
        plannerCta: 'Otwórz planer podróży',
      },
    },
    reelsSection: {
      eyebrow: 'Prawdziwy showreel',
      titleLead: 'Prawdziwe ujęcia z Madery — ',
      titleAccent: 'gdy trafiasz w moment',
      subtitle: 'To samo miejsce o 07:00 i 13:00 to dwa różne światy. Realne klipy nagrane na wyspie.',
      note: 'Wszystkie powyższe ujęcia zostały nagrane na Maderze — bez stocków.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · PONAD CHMURAMI', title: 'Wschód słońca ponad morzem chmur', description: 'Sprawdzamy morze chmur na kamerach, by obejrzeć czysty wschód na grani bez tłumów.', poster: REEL_MEDIA.pico.poster, videoSrc: REEL_MEDIA.pico.video, alt: 'Podróżnicy oglądający wschód słońca ponad chmurami na Maderze' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · PROMIENIE WE MGLE', title: 'Las Fanal w słonecznej mgle', description: 'Promienie słońca między starymi drzewami przed autokarami.', poster: REEL_MEDIA.fanal.poster, videoSrc: REEL_MEDIA.fanal.video, alt: 'Las Fanal' },
        { id: 'seixal', telemetry: '07:30 · PÓŁNOC · ZŁOTE FALE', title: 'Czarny piasek Seixal o świcie', description: 'Złote odbicia słońca na mokrym piasku wulkanicznym.', poster: REEL_MEDIA.seixal.poster, videoSrc: REEL_MEDIA.seixal.video, alt: 'Plaża Seixal' },
        { id: 'drone-run', telemetry: 'DJI MINI 4 PRO · FANAL · W RUCHU', title: 'Płynne ujęcie z drona na polanie Fanal', description: 'Prawdziwy przelot 4K z wami w naturalnym ruchu — bez sztywnego pozowania.', poster: REEL_MEDIA.droneRun.poster, videoSrc: REEL_MEDIA.droneRun.video, alt: 'Ujęcie z drona DJI Mini 4 Pro na słonecznej polanie Fanal na Maderze' },
      ],
    },
    comfortSection: {
      eyebrow: 'Komfort i logistyka',
      titleLead: 'Wszystko ogarnięte, żebyście ',
      titleAccent: 'po prostu cieszyli się dniem',
      subtitle: 'Górskie serpentyny, parkowanie, pogodę i drona biorę na siebie.',
      showcase: [
        { id: 'nissan', tag: '1–4 OSÓB · WŁASNE AUTO', title: 'Nissan Qashqai e-Power', description: 'Cichy nowoczesny SUV hybrydowy z panoramicznym dachem na górskie serpentyny.', image: GEAR_IMAGES.nissan, alt: 'Biały Nissan Qashqai e-Power' },
        { id: 'mercedes', tag: '5–8 OSÓB · 9 MIEJSC', title: 'Mercedes-Benz Minivan', description: 'Dla większych ekip organizuję przestronnego 9-osobowego minivana Mercedes-Benz.', image: GEAR_IMAGES.mercedes, alt: 'Biały 9-osobowy minivan Mercedes-Benz na Maderze' },
        { id: 'drone', tag: '4K 60FPS · PION I POZIOM', title: 'DJI Mini 4 Pro', description: 'Kompaktowy, cichy dron z natywnym nagrywaniem pionowym do Reels i ostrym 4K.', image: GEAR_IMAGES.drone, alt: 'Dron DJI Mini 4 Pro nad klifami Madery' },
      ],
      items: [
        { num: '01', title: 'Odbiór spod noclegu', text: 'Odbiór i powrót pod hotel lub apartament.' },
        { num: '02', title: 'Auto 5-osobowe lub minivan 9-osobowy', text: 'Do 4 osób moim autem; dla 5–8 organizuję minivana 9-os.' },
        { num: '03', title: 'Pogoda na żywo', text: 'Bieżąca korekta trasy według kamer wyspy.' },
        { num: '04', title: 'Legalne i bezpieczne loty dronem', text: 'Zgodnie z portugalskimi przepisami ANAC/AAN.' },
        { num: '05', title: 'Naturalnie bez sztywnego pozowania', text: 'Swobodne wskazówki dla filmowego efektu.' },
        { num: '06', title: 'Surowe pliki następnego dnia', text: 'Link już jutro + opcjonalny montaż Reels/4K.' },
      ],
    },
    liveToolsSection: {
      eyebrow: 'Narzędzia Madeira Live Cams',
      titleLead: 'Sprawdź teraz, ',
      titleAccent: 'gdzie na wyspie świeci słońce',
      subtitle: 'Dokładnie z tych narzędzi korzystam każdego ranka przed wyjazdem.',
      tools: [
        { href: '/live-cams', tag: 'LIVE', title: 'Kamery na żywo', text: 'Aktualny widok z wybrzeża i górskich przełęczy.', cta: 'Otwórz kamery →' },
        { href: '/#weather-map', tag: 'ŚWIT · CHMURY', title: 'Przewodnik pogodowy', text: 'Widoczność, chmury i wiatr w kluczowych miejscach.', cta: 'Sprawdź pogodę →' },
        { href: '/trip-plan', tag: 'TRASA', title: 'Planer podróży', text: 'Zaznacz ulubione punkty i wyślij je do mnie.', cta: 'Zaplanuj →' },
      ],
    },
    pricingSection: {
      eyebrow: 'Cennik i zakres',
      titleLead: 'Przejrzyste ceny — ',
      titleAccent: 'co jest w cenie',
      mathExplainer:
        'Stała cena za 8-godzinny prywatny dzień dla całej grupy (do 4 osób moim autem). Przykład dla 4 osób: €200 ÷ 4 = €50/os.; z dronem: €300 ÷ 4 = €75/os. Obiad i płatne bilety/opłaty szlakowe osobno.',
      transportNote: 'Dla 5–8 osób wynajmuję 9-osobowego minivana i potwierdzam całość ceny z góry.',
      items: [
        { id: 'day-tour', name: 'Trasa o Właściwej Porze', durationTag: '8 godz. · prywatnie', price: '€200', priceNote: 'cała grupa · 1–4 osoby', audience: 'Prywatny dzień w najlepszych miejscach przy świetnej pogodzie bez tłumów.', features: ['8 godzin prywatnie w waszym tempie', 'Dynamiczna trasa wg kamer', 'Odbiór i powrót do hotelu', 'Lokalne polecenia'], cta: 'Wybierz termin →', inquiryLabel: 'Trasa o Właściwej Porze (8 godz., €200)' },
        { id: 'drone-tour', badge: 'Polecam', name: 'Trasa + Filmowanie Dronem', durationTag: '8 godz. · pliki jutro', price: '€300', priceNote: 'cała grupa · 1–4 osoby', audience: 'Świetny dzień + filmowe ujęcia z drona z wami.', features: ['Wszystko z 8-godzinnej trasy', 'Filmowanie dronem w dozwolonych miejscach', 'Naturalne wskazówki bez pozowania', 'Wszystkie surowe pliki następnego dnia', 'Montaż Reels / 4K po uzgodnieniu'], cta: 'Wybierz trasę + drona →', inquiryLabel: 'Trasa + Filmowanie Dronem (8 godz., €300)' },
        { id: 'custom', name: 'Zapytanie Indywidualne', durationTag: 'Elastyczny format', price: 'Indywidualnie', priceNote: '5–8 osób · minivan · montaż', audience: 'Grupy 5–8, zaręczyny, wschody słońca lub content dla marki.', features: ['Minivan 9-os. dla 5–8 osób', 'Sesje świt/zachód lub kilka dni', 'Indywidualny plan pod vlog lub markę', 'Gotowy montaż Reels i 4K'], cta: 'Omów zapytanie →', inquiryLabel: 'Zapytanie Indywidualne' },
      ],
      included: ['Odbiór i powrót pod nocleg', '8 prywatnych godzin tylko dla was', 'Bieżąca korekta trasy wg kamer', 'Surowe pliki z drona jutro (pakiet €300)'],
    },
    faqSection: {
      eyebrow: 'FAQ',
      titleLead: 'Najczęstsze pytania ',
      titleAccent: 'przed wyjazdem',
      showMore: 'Pokaż więcej pytań',
      showLess: 'Pokaż mniej',
      items: [
        { q: 'Czy €200 lub €300 to cena od osoby czy za całą grupę?', a: 'Za cały 8-godzinny prywatny dzień i całą grupę (do 4 osób moim autem) — przy 4 osobach to €50 lub €75 od osoby.' },
        { q: 'Czy można pojechać w 1 lub 2 osoby?', a: 'Oczywiście — 100% prywatnie bez obcych osób.' },
        { q: 'Co jeśli wiatr lub deszcz uniemożliwi lot dronem?', a: 'Dopasowujemy trasę według kamer do spokojnych stref. Gdy loty są niebezpieczne na całej wyspie, zmieniamy termin lub przechodzimy na opcję €200.' },
        { q: 'Czy latanie dronem na Maderze jest legalne?', a: 'Tak, zgodnie z portugalskimi przepisami ANAC/AAN.' },
        { q: 'Nie umiemy pozować — czy wyjdzie naturalnie?', a: 'Z drona naturalny ruch wygląda najlepiej; daję proste wskazówki.' },
        { q: 'Jakie pliki wchodzą w €300?', a: 'Wszystkie surowe zdjęcia i nagrania wysyłane następnego dnia; montaż Reels/4K po uzgodnieniu.' },
        { q: 'Jak działa transport dla 5–8 osób?', a: 'Wynajmuję 9-osobowego minivana i z góry potwierdzam łączną cenę.' },
        { q: 'Czy odbiór jest w cenie?', a: 'Tak. Osobno płatne są tylko posiłki oraz ewentualne bilety i opłaty szlakowe.' },
      ],
    },
    booking: {
      eyebrow: 'Bezpośredni kontakt z Alexem',
      titleLead: 'Ułóżmy waszą trasę ',
      titleAccent: 'po Maderze',
      subtitle: 'Wybierz trasę i pakiet — przycisk otworzy gotową wiadomość w WhatsApp lub Telegram.',
      routeLabel: 'Wybrana trasa',
      routeAny: 'Jeszcze nie wiem — wybierzemy wg pogody',
      formatLabel: 'Pakiet',
      guestsLabel: 'Liczba osób',
      guestsOptions: [
        { value: '1–2 osoby (auto 5-os.)', label: '1–2 osoby (moje auto 5-os.)' },
        { value: '3–4 osoby (auto 5-os.)', label: '3–4 osoby (moje auto 5-os.)' },
        { value: '5–8 osób (minivan 9-os.)', label: '5–8 osób (wynajem minivana 9-os.)' },
      ],
      dateLabel: 'Orientacyjne daty (opcjonalnie)',
      datePlaceholder: 'Np. 18–22 maja',
      noteLabel: 'Uwagi (opcjonalnie)',
      notePlaceholder: 'Wschód słońca, Fanal, para, montaż Reels, hotel w Funchal...',
      whatsappCta: 'Napisz na WhatsApp →',
      telegramCta: 'Napisz na Telegram →',
      directHint: 'Po angielsku lub ukraińsku · osobista odpowiedź Alexa',
      stickyCta: 'Sprawdź terminy · od €200',
      messageIntro: 'Cześć Alex! Interesuje mnie prywatna wycieczka po Maderze.',
      messageRoutePrefix: 'Trasa:',
      messageFormatPrefix: 'Pakiet:',
      messageGuestsPrefix: 'Grupa:',
      messageDatePrefix: 'Termin:',
      messageNotePrefix: 'Uwagi:',
      messageOutro: 'Daj znać, czy masz wolny termin i jak najlepiej ułożyć dzień.',
    },
  },
};
