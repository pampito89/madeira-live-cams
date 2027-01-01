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

export type InfographicIconId = 'pickup' | 'sun' | 'spots' | 'food' | 'drone' | 'files';

export type JourneyStepCopy = {
  num: string;
  stage: string;
  icon: InfographicIconId;
  title: string;
  text: string;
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
    steps: JourneyStepCopy[];
    fleetTitle: string;
    showcase: EquipmentCardCopy[];
  };
  pricingSection: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    mathExplainer: string;
    transportNote: string;
    items: GuidePackageCopy[];
  };
  reviewsSection: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    note: string;
    imageAltPrefix: string;
  };
  faqSection: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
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
    poster: '/videos/content-guide/pico-sunrise-poster.webp?v=2',
    video: '/videos/content-guide/pico-sunrise.mp4?v=2',
  },
  fanal: {
    poster: '/videos/content-guide/fanal-mist-poster.webp?v=2',
    video: '/videos/content-guide/fanal-mist.mp4?v=2',
  },
  seixal: {
    poster: '/videos/content-guide/seixal-sunrise-poster.webp?v=2',
    video: '/videos/content-guide/seixal-sunrise.mp4?v=2',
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
  nissan: '/images/content-guide/nissan-qashqai.webp?v=2',
  mercedes: '/images/content-guide/mercedes-minivan.webp?v=2',
  drone: '/images/content-guide/dji-mini-4-pro.webp',
} as const;

export const contentGuideCopy: Record<Locale, ContentGuideCopy> = {
  uk: {
    navLabel: 'Приватний гід',
    seoTitle: 'Приватний гід на Мадейрі — індивідуальні екскурсії та 4K дрон',
    seoDescription:
      'Україномовний та англомовний приватний гід на Мадейрі (Алекс): індивідуальні екскурсії на авто або мінівені 8 год від €350, зі зйомкою на 4K-дрон — €450. Зустріч у готелі, аеропорту чи круїзному порту Фуншала · 1–8 гостей.',
    breadcrumbHome: 'Головна',
    breadcrumbPage: 'Приватний гід',
    hero: {
      eyebrow: 'Мадейра · Приватний гід, авто-тури та 4K-дрон',
      titleLead: 'Приватний гід на Мадейрі — ',
      titleAccent: 'індивідуальні екскурсії у правильний час',
      subtitle:
        'Приватні маршрути найкрасивішими точками острова без натовпів і поспіху. Забираю з готелю, аеропорту чи круїзного порту (до 8 гостей), підбираю ідеальне світло й за бажанням знімаю вас на 4K-дрон.',
      primaryCta: 'Перевірити вільні дати →',
      secondaryCta: 'Дивитись маршрути →',
      pauseLabel: 'Пауза фонового відео',
      playLabel: 'Відтворити фонове відео',
      imageAlt: 'Сонячні промені над Атлантичним океаном на Мадейрі',
      trustItems: [
        { value: 'від €350 / €450', label: 'За весь день (8 год) для вашої компанії, а не з людини', href: '#pricing' },
        { value: 'Інстаграмні місця', label: 'Топові фототочки, дикі скелі й ракурси без автобусів', href: '#routes' },
        { value: 'Зйомка 4K дроном', label: 'Плавна аерозйомка вас у локаціях + сирі кадри завтра', href: '#reels' },
        { value: '1–8 гостей', label: 'Зустріч у готелі, аеропорту чи порту · авто або мінівен', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'Про гіда',
      titleLead: 'Радий знайомству! Я — ',
      titleAccent: 'Алекс',
      paragraphs: [
        'Я живу на Мадейрі й підбираю порядок локацій під реальну погоду та світло, а не за шаблоном. Показую острів у вашому темпі — найкрасивіші точки без натовпів, перевірені місцеві ресторани й за бажанням кінематографічну 4K-зйомку на дрон DJI Mini 4 Pro.',
      ],
      mediaCaption: 'Алекс · приватний контент-гід і 4K-пілот · Мадейра',
      portraitAlt: 'Алекс — приватний контент-гід і оператор дрону на Мадейрі',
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
          priceLabel: '€350 · €450 з дроном',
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
          priceLabel: '€350 · €450 з дроном',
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
          priceLabel: '€350 · €450 з дроном',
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
          priceLabel: '€350 · €450 з дроном',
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
          priceLabel: '€350 · €450 з дроном',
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
        text: 'Напишіть мені точки, які мрієте побачити, або просто ваші дати — я зберу реалістичний і комфортний день під світло та погоду.',
        primaryCta: 'Зібрати маршрут з Алексом →',
      },
    },
    reelsSection: {
      eyebrow: 'Живий шоуріл',
      titleLead: 'Кадри, зняті на Мадейрі — ',
      titleAccent: 'коли приїжджаєш вчасно',
      subtitle:
        'Одне й те саме місце о 07:00 і о 13:00 — це дві різні планети. Нижче реальні відео з острова: світанок із людьми над хмарами, промені у Фаналі, золоті хвилі Сейшала та 4K-дрон у русі.',
      note: 'Усі відео вище зняті на Мадейрі — жодного стокового кадру.',
      spots: [
        {
          id: 'pico',
          telemetry: '06:40 · 1771 М · НАД ХМАРАМИ',
          title: 'Світанок над морем хмар із людьми',
          description: 'Підбираємо ранок із чистою інверсією хмар, щоб зустріти світанок на гірському хребті без натовпів.',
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
      eyebrow: 'Як проходить ваш день',
      titleLead: '6 кроків ідеального дня — ',
      titleAccent: 'від зустрічі до готових кадрів',
      subtitle:
        'Гірські серпантини, пошук парковок, вибір автентичного ресторану та зйомку я беру на себе — ви просто проживаєте Мадейру.',
      steps: [
        {
          num: '01',
          stage: 'СТАРТ',
          icon: 'pickup',
          title: 'Зустріч у будь-якій точці',
          text: 'Забираю вас із готелю, апартаментів, аеропорту FNC або круїзного порту Фуншала і привожу назад.',
        },
        {
          num: '02',
          stage: 'СВІТЛО',
          icon: 'sun',
          title: 'Маршрут під мікроклімат',
          text: 'Обираю правильний порядок зупинок за реальною погодою, щоб їхати туди, де зараз ясно й комфортно.',
        },
        {
          num: '03',
          stage: 'ЛОКАЦІЇ',
          icon: 'spots',
          title: 'Інстаграмні й тихі точки',
          text: 'Поєднуємо культові оглядові з маловідомими ракурсами, куди не доїжджають великі автобуси.',
        },
        {
          num: '04',
          stage: 'ГАСТРОНОМІЯ',
          icon: 'food',
          title: 'Традиційні ресторани острова',
          text: 'Обідаємо в найкращих автентичних місцях без туристичних пасток: ешпетада на лаврових гілках, риба-шабля, свіжа поньша.',
        },
        {
          num: '05',
          stage: 'ДРОН 4K',
          icon: 'drone',
          title: 'Легальна аерозйомка в русі',
          text: 'Літаю за правилами ANAC/AAN і підказую прості природні рухи, які з висоти виглядають як кіно.',
        },
        {
          num: '06',
          stage: 'РЕЗУЛЬТАТ',
          icon: 'files',
          title: 'Сирі кадри вже наступного дня',
          text: 'Надсилаю зручне посилання на всі фото й відео завтра; за бажанням додатково монтуємо Reels або 4K.',
        },
      ],
      fleetTitle: 'Транспорт і техніка',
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
    },
    pricingSection: {
      eyebrow: 'Вартість і формати',
      titleLead: 'Прозорі ціни — ',
      titleAccent: 'за всю компанію',
      mathExplainer:
        'Вартість вказана за весь 8-годинний день і всю вашу компанію (до 4 гостей у моєму авто), а не з людини. Приклад для 4 гостей: €350 ÷ 4 = €87.50 з людини; з дрон-зйомкою: €450 ÷ 4 = €112.50 з людини. Обід та платні входи/збори троп оплачуються окремо.',
      transportNote:
        'Для компанії від 5 до 8 гостей організую оренду 9-місного мінівена Mercedes-Benz на день поїздки — повну суму узгоджуємо прозоро ще до бронювання.',
      items: [
        {
          id: 'day-tour',
          name: 'Маршрут у правильний час',
          durationTag: '8 годин · приватно',
          price: 'від €350',
          priceNote: 'за всю компанію · 1–4 гостя у моєму авто',
          audience: 'Повний день найкрасивішими інстаграмними локаціями острова у вашому темпі.',
          features: [
            '8 годин приватної поїздки без сторонніх',
            'Гнучкий порядок локацій під сонце й погоду',
            'Зустріч у готелі, аеропорту чи порту та повернення назад',
            'Обід у перевіреному традиційному ресторані Мадейри',
          ],
          cta: 'Обрати дату →',
          inquiryLabel: 'Маршрут у правильний час (8 год, від €350)',
        },
        {
          id: 'drone-tour',
          badge: 'Рекомендую',
          name: 'Маршрут + 4K зйомка з дрону',
          durationTag: '8 годин · сирі файли завтра',
          price: '€450',
          priceNote: 'за всю компанію · 1–4 гостя у моєму авто',
          audience: 'Повний день островом + плавна 4K-аерозйомка вас із дрону в топових локаціях.',
          features: [
            'Усе з формату «Маршрут у правильний час» (8 год)',
            '4K аерозйомка вас на DJI Mini 4 Pro у видових точках',
            'Підказки по природному руху без напруженого позування',
            'Усі сирі фото та відео передаю вже наступного дня',
            'Монтаж готових Reels / 4K-ролика — за домовленістю',
          ],
          cta: 'Обрати тур із дроном →',
          inquiryLabel: 'Маршрут + 4K зйомка з дрону (8 год, €450)',
        },
        {
          id: 'custom',
          name: 'Індивідуальний запит',
          durationTag: 'Гнучкий формат',
          price: 'За запитом',
          priceNote: '5–8 гостей · мінівен · спецзйомка · монтаж',
          audience: 'Компанії 5–8 людей, пропозиція руки, світанки, зйомка для блогу чи монтаж під ключ.',
          features: [
            'Оренда 9-місного мінівена Mercedes для 5–8 гостей',
            'Окремий виїзд на світанок/захід сонця або кілька днів',
            'Сценарій під love story, блог або особистий бренд',
            'Кольорокорекція та монтаж вертикальних Reels і 4K-відео',
          ],
          cta: 'Обговорити запит →',
          inquiryLabel: 'Індивідуальний запит',
        },
      ],
    },
    reviewsSection: {
      eyebrow: 'Відгуки гостей',
      titleLead: 'Живі повідомлення ',
      titleAccent: 'після поїздок',
      subtitle: 'Скриншоти реальних повідомлень із чатів після маршрутів Мадейрою — імена гостей приховано для приватності.',
      note: 'Реальні відгуки гостей із Telegram · імена приховано.',
      imageAltPrefix: 'Відгук гостя після поїздки Мадейрою з гідом Алексом',
    },
    faqSection: {
      eyebrow: 'Запитання та відповіді',
      titleLead: 'Що найчастіше запитують ',
      titleAccent: 'перед поїздкою',
      items: [
        {
          q: '€350 або €450 — це ціна з людини чи за всю компанію? Чи підсадять інших туристів?',
          a: 'Це ціна за весь 8-годинний день і всю вашу компанію (до 4 гостей у моєму авто). Поїздка на 100% приватна — навіть якщо ви їдете самі чи вдвох, жодних сторонніх людей у машині не буде. Для 4 гостей це €87.50 з людини без дрону або €112.50 з 4K-дроном.',
        },
        {
          q: 'Чи можете зустріти в аеропорту або круїзному порту з валізами?',
          a: 'Так, без проблем. Забираю з готелю, апартаментів, аеропорту FNC або круїзного термінала у Фуншалі. Якщо ви з багажем або прибуваєте на круїзному лайнері, підлаштовую старт і повернення точно під ваш рейс чи посадку.',
        },
        {
          q: 'Що робимо, якщо в день поїздки сильний вітер або дощ і дрон не може летіти?',
          a: 'На Мадейрі мікроклімати змінюються кожні 20 хвилин їзди — ми просто коригуємо маршрут у бік спокійного сонячного узбережжя. Якщо сильний вітер зробить польоти небезпечними по всьому острову, можемо перенести дату або перейти на формат €350 без дрону.',
        },
        {
          q: 'Чи легально літати дроном на Мадейрі?',
          a: 'Так, за дотримання правил Португалії (ANAC/AAN) та обмежень біля аеропорту й заповідників. Я знаю всі дозволені й безпечні точки — вам не потрібно розбиратися в картах повітряного простору.',
        },
        {
          q: 'Ми ніколи не позували на камеру — чи виглядатиме відео природно?',
          a: 'З висоти дрону найкраще виглядають саме живі рухи: ви йдете стежкою, біжите галявиною, тримаєтесь за руки чи дивитесь на океан. Я підкажу легкі природні дії без незручного позування.',
        },
        {
          q: 'Як працює поїздка для 5–8 людей і що оплачується окремо?',
          a: 'Для компанії 5–8 гостей я бронюю 9-місний мінівен Mercedes-Benz на день поїздки й узгоджую фінальну суму наперед. Окремо оплачуються лише ваші обіди/напої в традиційних ресторанах та офіційні квитки або збори троп, якщо вони є на маршруті.',
        },
        {
          q: 'Чи потрібен приватний гід на Мадейрі, чи краще орендувати авто?',
          a: 'Якщо ви впевнено керуєте на крутих гірських серпантинах і готові самі відстежувати хмари, парковки та черги — авто в оренду теж хороший варіант. Приватний гід-водій знімає весь стрес доріг, адаптує порядок точок під реальну погоду за вебкамерами й показує ракурси без автобусів.',
        },
        {
          q: 'Якими мовами проходять індивідуальні екскурсії?',
          a: 'Я вільно проводжу індивідуальні екскурсії українською, англійською та російською мовами.',
        },
      ],
    },
    booking: {
      eyebrow: 'Зв’язок напряму з Алексом',
      titleLead: 'Зберемо ваш маршрут ',
      titleAccent: 'по Мадейрі',
      subtitle:
        'Оберіть напрямок і формат або просто напишіть у месенджер — підкажу вільні дати та допоможу спланувати найкращий день.',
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
      noteLabel: 'Звідки забрати та побажання (необов’язково)',
      notePlaceholder: 'Готель, аеропорт FNC чи круїзний порт, світанок, традиційний обід, монтаж Reels...',
      whatsappCta: 'Написати у WhatsApp →',
      telegramCta: 'Написати в Telegram →',
      directHint: 'Українською або англійською · відповідаю особисто',
      stickyCta: 'Перевірити дати · від €350',
      messageIntro: 'Привіт, Алексе! Цікавить приватна поїздка Мадейрою.',
      messageRoutePrefix: 'Маршрут:',
      messageFormatPrefix: 'Формат:',
      messageGuestsPrefix: 'Компанія:',
      messageDatePrefix: 'Дати:',
      messageNotePrefix: 'Деталі:',
      messageOutro: 'Підкажи, будь ласка, вільні дати та як краще спланувати день.',
    },
  },

  en: {
    navLabel: 'Private Guide',
    seoTitle: 'Private Tour Guide in Madeira — Custom Island Tours & 4K Drone',
    seoDescription:
      'Book a local private tour guide & driver in Madeira (Alex): custom 8h West, East & sunrise island tours from €350 per vehicle, or €450 with 4K drone filming. Hotel, FNC airport & Funchal cruise port pickup · 1–8 guests.',
    breadcrumbHome: 'Home',
    breadcrumbPage: 'Private Guide',
    hero: {
      eyebrow: 'Madeira · Private Tour Guide, Driver & 4K Drone',
      titleLead: 'Private tour guide in Madeira — ',
      titleAccent: 'custom island tours at the right light',
      subtitle:
        'Custom routes across Madeira’s most photogenic spots without crowds or rushing. Pickup from your hotel, airport, or cruise port (up to 8 guests), timed for great light with optional 4K drone filming.',
      primaryCta: 'Check available dates →',
      secondaryCta: 'Explore routes →',
      pauseLabel: 'Pause background video',
      playLabel: 'Play background video',
      imageAlt: 'Golden sunbeams shining above the Atlantic Ocean in Madeira',
      trustItems: [
        { value: 'from €350 / €450', label: 'Flat rate per 8-hour private day — not per person', href: '#pricing' },
        { value: 'Instagram spots', label: 'Most photogenic viewpoints, cliffs & angles without crowds', href: '#routes' },
        { value: '4K Drone filming', label: 'Smooth aerial filming of you + raw files the next day', href: '#reels' },
        { value: '1–8 guests', label: 'Hotel, airport, or cruise port pickup · car or minivan', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'About the guide',
      titleLead: 'Nice to meet you! I’m ',
      titleAccent: 'Alex',
      paragraphs: [
        'I live in Madeira and adapt every route to real local weather and golden light instead of rigid scripts. Expect the island’s best viewpoints without crowds, authentic local restaurants, and optional cinematic 4K filming with a DJI Mini 4 Pro — all at your pace.',
      ],
      mediaCaption: 'Alex · Private Content Guide & 4K Drone Pilot · Madeira',
      portraitAlt: 'Alex, private Madeira content guide and 4K drone filmmaker',
      whatsappCta: 'Message on WhatsApp →',
      telegramCta: 'Message on Telegram →',
    },
    routesSection: {
      eyebrow: 'Curated Madeira routes',
      titleLead: 'Author routes across the island — ',
      titleAccent: 'at your pace',
      subtitle:
        'Each route is an 8-hour foundation. Before we head out, we fine-tune the stop order around real weather and light.',
      items: [
        {
          id: 'west',
          region: 'West',
          duration: '8 hrs',
          recommended: 'Recommended',
          title: 'Grand Western Madeira Journey',
          summary: 'Ocean viewpoints, mystical Fanal laurel forest in soft mist, Seixal black sand beach, and Porto Moniz lava pools.',
          stops: ['Fanal Forest', 'Seixal', 'Porto Moniz'],
          priceLabel: '€350 · €450 with drone',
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
          priceLabel: '€350 · €450 with drone',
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
          priceLabel: '€350 · €450 with drone',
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
          priceLabel: '€350 · €450 with drone',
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
          priceLabel: '€350 · €450 with drone',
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
        text: 'Send me the spots on your wish list or just your travel dates — I’ll craft a realistic, well-timed day tailored to you.',
        primaryCta: 'Build my route with Alex →',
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
          description: 'Timed for a clean cloud inversion so you watch sunrise high on the ridge without tour crowds.',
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
      eyebrow: 'How your day unfolds',
      titleLead: '6 steps of an effortless day — ',
      titleAccent: 'from pickup to final clips',
      subtitle:
        'Steep mountain roads, parking, authentic restaurant picks, and 4K drone setup are on me — you just enjoy Madeira.',
      steps: [
        {
          num: '01',
          stage: 'PICKUP',
          icon: 'pickup',
          title: 'Pickup anywhere you arrive',
          text: 'I pick you up from your hotel, apartment, FNC airport, or Funchal cruise port and drop you back.',
        },
        {
          num: '02',
          stage: 'LIGHT',
          icon: 'sun',
          title: 'Microclimate-smart timing',
          text: 'We sequence stops around real island weather so we chase clear skies and soft light all day.',
        },
        {
          num: '03',
          stage: 'SPOTS',
          icon: 'spots',
          title: 'Instagram & hidden angles',
          text: 'Iconic Madeira highlights paired with quiet viewpoints big tour coaches never reach.',
        },
        {
          num: '04',
          stage: 'LOCAL FOOD',
          icon: 'food',
          title: 'Best traditional restaurants',
          text: 'We dine at authentic local favorites — laurel-skewer espetada, black scabbardfish, and fresh poncha with zero tourist traps.',
        },
        {
          num: '05',
          stage: '4K DRONE',
          icon: 'drone',
          title: 'Legal aerial filming in motion',
          text: 'Flown within Portuguese ANAC/AAN rules with relaxed movement cues — no stiff posing.',
        },
        {
          num: '06',
          stage: 'DELIVERY',
          icon: 'files',
          title: 'Raw files delivered next day',
          text: 'Cloud link with all raw photos and 4K video clips the next day; optional edited Reels on request.',
        },
      ],
      fleetTitle: 'Transport & gear',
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
    },
    pricingSection: {
      eyebrow: 'Pricing & formats',
      titleLead: 'Transparent day rates — ',
      titleAccent: 'for your whole group',
      mathExplainer:
        'Prices are flat per 8-hour private day for your entire group (up to 4 guests in my car) — never per person. Example for 4 guests: €350 ÷ 4 = €87.50/person; with 4K drone filming: €450 ÷ 4 = €112.50/person. Lunch and paid trail/entry tickets are separate.',
      transportNote:
        'For 5–8 guests, I arrange a 9-seat Mercedes-Benz minivan rental for the day and confirm the full total transparently before booking.',
      items: [
        {
          id: 'day-tour',
          name: 'Right-Time Island Tour',
          durationTag: '8 hours · private',
          price: 'from €350',
          priceNote: 'entire group · 1–4 guests in my car',
          audience: 'A full private day across Madeira’s most photogenic spots at your own pace.',
          features: [
            '8-hour private tour exclusively for your group',
            'Weather-smart stop order for the best light',
            'Pickup & drop-off at hotel, airport, or cruise port',
            'Lunch stop at a top traditional Madeiran restaurant',
          ],
          cta: 'Choose a date →',
          inquiryLabel: 'Right-Time Island Tour (8h, from €350)',
        },
        {
          id: 'drone-tour',
          badge: 'Recommended',
          name: 'Tour + 4K Drone Filming',
          durationTag: '8 hours · raw files next day',
          price: '€450',
          priceNote: 'entire group · 1–4 guests in my car',
          audience: 'A full private island day plus smooth 4K aerial drone footage starring you.',
          features: [
            'Everything in the 8-hour Right-Time Island Tour',
            '4K aerial drone filming on DJI Mini 4 Pro in top spots',
            'Relaxed movement direction — no stiff posing',
            'All raw drone photos & videos sent the very next day',
            'Edited vertical Reels / 4K clip available on request',
          ],
          cta: 'Choose tour + drone →',
          inquiryLabel: 'Tour + 4K Drone Filming (8h, €450)',
        },
        {
          id: 'custom',
          name: 'Custom Request',
          durationTag: 'Flexible format',
          price: 'Custom',
          priceNote: '5–8 guests · minivan · special shoot · edit',
          audience: 'Groups of 5–8, proposals, sunrise sessions, creator vlogs, or turnkey video edits.',
          features: [
            '9-seat Mercedes minivan arrangement for 5–8 guests',
            'Dedicated sunrise/sunset or multi-day coverage',
            'Custom plan for proposals, love stories, or brands',
            'Color-graded vertical Reels and horizontal 4K edits',
          ],
          cta: 'Discuss your request →',
          inquiryLabel: 'Custom Request',
        },
      ],
    },
    reviewsSection: {
      eyebrow: 'Guest reviews',
      titleLead: 'Real messages ',
      titleAccent: 'after our trips',
      subtitle: 'Unedited screenshots from guest chats after Madeira tours — names are hidden for privacy.',
      note: 'Real guest messages from Telegram · names hidden.',
      imageAltPrefix: 'Guest review after a private Madeira tour with Alex',
    },
    faqSection: {
      eyebrow: 'FAQ',
      titleLead: 'Common questions ',
      titleAccent: 'before your trip',
      items: [
        {
          q: 'Is €350 or €450 per person or for the whole group? Will strangers join?',
          a: 'It is for the entire 8-hour private day and your whole group (up to 4 guests in my car). It is 100% private even for solo travelers or couples. For 4 guests that works out to €87.50/person without drone or €112.50/person with 4K drone filming.',
        },
        {
          q: 'Can you pick us up at Madeira Airport (FNC) or Funchal Cruise Port with luggage?',
          a: 'Yes! I pick up from hotels, apartments, Madeira Airport (FNC), and Funchal Cruise Port, timing departure and drop-off neatly around your flight or ship schedule.',
        },
        {
          q: 'What if strong wind or rain prevents flying the drone?',
          a: 'Madeira microclimates change every 20 minutes of driving, so we simply route toward calmer, sunnier areas. If island-wide wind makes flying unsafe, we can reschedule or switch to the €350 tour-only format.',
        },
        {
          q: 'Is flying a drone legal in Madeira?',
          a: 'Yes, within Portuguese ANAC/AAN rules and airspace restrictions. I know permitted, safe areas so you never have to worry about drone maps.',
        },
        {
          q: 'We have never posed on camera — will it look natural?',
          a: 'Drone footage looks best with natural motion: walking, running across a meadow, holding hands, taking in the view. I give easy cues so it feels effortless.',
        },
        {
          q: 'How does transport work for 5–8 guests, and what is paid separately?',
          a: 'For 5–8 guests I arrange a 9-seat Mercedes-Benz minivan rental for the day and confirm the full total up front. Only personal meals/drinks at traditional restaurants and any official entrance or trail fees are paid separately.',
        },
        {
          q: 'Do I need a private guide in Madeira, or should I rent a car?',
          a: 'Renting a car works if you enjoy steep mountain switchbacks and checking microclimates yourself. A private driver-guide removes parking and mountain-driving stress, routes around real-time cloud cover using live webcams, and times viewpoints ahead of tour buses.',
        },
        {
          q: 'What languages are private tours available in?',
          a: 'Private tours are conducted fluently in English, Ukrainian, and Russian.',
        },
      ],
    },
    booking: {
      eyebrow: 'Direct contact with Alex',
      titleLead: 'Let’s plan your Madeira ',
      titleAccent: 'route together',
      subtitle:
        'Pick a route and format below to open a pre-filled WhatsApp or Telegram message — fast, personal, and no deposit required to ask.',
      routeLabel: 'Preferred route',
      routeAny: 'Not sure yet — let’s decide together',
      formatLabel: 'Format',
      guestsLabel: 'Group size',
      guestsOptions: [
        { value: '1–2 guests (5-seat car)', label: '1–2 guests (my 5-seat car)' },
        { value: '3–4 guests (5-seat car)', label: '3–4 guests (my 5-seat car)' },
        { value: '5–8 guests (9-seat minivan rental)', label: '5–8 guests (9-seat minivan rental)' },
      ],
      dateLabel: 'Approximate dates (optional)',
      datePlaceholder: 'e.g., May 18–22',
      noteLabel: 'Pickup location & notes (optional)',
      notePlaceholder: 'Hotel, FNC airport or cruise port, sunrise, traditional lunch, Reels edit...',
      whatsappCta: 'Message on WhatsApp →',
      telegramCta: 'Message on Telegram →',
      directHint: 'English or Ukrainian · personal reply from Alex',
      stickyCta: 'Check dates · from €350',
      messageIntro: 'Hi Alex! I’m interested in a private Madeira tour.',
      messageRoutePrefix: 'Route:',
      messageFormatPrefix: 'Format:',
      messageGuestsPrefix: 'Group:',
      messageDatePrefix: 'Dates:',
      messageNotePrefix: 'Details:',
      messageOutro: 'Could you share your availability and how we could plan the day?',
    },
  },

  pt: {
    navLabel: 'Guia Privado',
    seoTitle: 'Guia Privado na Madeira — Tours Personalizados e Drone 4K',
    seoDescription:
      'Guia privado e motorista na Madeira (Alex): tours personalizados de 8h desde €350 por viatura, ou €450 com filmagem drone 4K. Recolha em hotel, aeroporto FNC ou porto de cruzeiros do Funchal · 1–8 pessoas.',
    breadcrumbHome: 'Início',
    breadcrumbPage: 'Guia Privado',
    hero: {
      eyebrow: 'Madeira · Guia Privado, Motorista & Drone 4K',
      titleLead: 'Guia privado na Madeira — ',
      titleAccent: 'tours personalizados na hora certa',
      subtitle:
        'Rotas privadas pelos miradouros mais bonitos da ilha sem multidões nem pressas. Recolha no hotel, aeroporto ou porto de cruzeiros (até 8 pessoas) e filmagem opcional em drone 4K.',
      primaryCta: 'Ver datas disponíveis →',
      secondaryCta: 'Ver rotas →',
      pauseLabel: 'Pausar vídeo de fundo',
      playLabel: 'Reproduzir vídeo de fundo',
      imageAlt: 'Raios de sol dourados sobre o oceano Atlântico na Madeira',
      trustItems: [
        { value: 'desde €350 / €450', label: 'Por dia inteiro (8h) para o grupo — não por pessoa', href: '#pricing' },
        { value: 'Locais fotogénicos', label: 'Os melhores miradouros e ângulos sem autocarros', href: '#routes' },
        { value: 'Filmagem Drone 4K', label: 'Planos aéreos suaves consigo + ficheiros amanhã', href: '#reels' },
        { value: '1–8 pessoas', label: 'Recolha em hotel, aeroporto ou porto · carro ou minivan', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'Sobre o guia',
      titleLead: 'Prazer em conhecer-vos! Sou o ',
      titleAccent: 'Alex',
      paragraphs: [
        'Vivo na Madeira e adapto cada rota ao clima real e à melhor luz em vez de seguir roteiros rígidos. Mostro-lhe os melhores miradouros sem multidões, restaurantes locais autênticos e filmagem cinematográfica em 4K com drone DJI Mini 4 Pro, tudo ao seu ritmo.',
      ],
      mediaCaption: 'Alex · Guia Privado e Piloto 4K · Madeira',
      portraitAlt: 'Alex, guia privado e operador de drone na Madeira',
      whatsappCta: 'Enviar WhatsApp →',
      telegramCta: 'Enviar Telegram →',
    },
    routesSection: {
      eyebrow: 'Rotas na Madeira',
      titleLead: 'Rotas de autor pela ilha — ',
      titleAccent: 'ao vosso ritmo',
      subtitle: 'Cada direção é uma base de 8 horas ajustada à luz e ao tempo real do dia.',
      items: [
        { id: 'west', region: 'Oeste', duration: '8h', recommended: 'Recomendado', title: 'Grande Volta à Madeira Ocidental', summary: 'Miradouros oceânicos, floresta do Fanal, praia negra do Seixal e piscinas de Porto Moniz.', stops: ['Fanal', 'Seixal', 'Porto Moniz'], priceLabel: '€350 · €450 com drone', priceSub: 'dia inteiro · privado', cta: 'Escolher rota →', image: ROUTE_IMAGES.west, alt: 'Piscinas naturais de Porto Moniz' },
        { id: 'east', region: 'Este', duration: '8h', recommended: 'Recomendado', title: 'Madeira Oriental: Picos e Ponta de São Lourenço', summary: 'Pico do Arieiro acima das nuvens, falésias de São Lourenço e Porto da Cruz.', stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'], priceLabel: '€350 · €450 com drone', priceSub: 'dia inteiro · privado', cta: 'Escolher rota →', image: ROUTE_IMAGES.east, alt: 'Ponta de São Lourenço na Madeira' },
        { id: 'mountains', region: 'Montanhas · Nascer do sol', duration: '8h', title: 'Nascer do Sol Acima das Nuvens', summary: 'Subida matinal ao Pico do Arieiro, miradouros de altitude e passeio tranquilo nos Balcões.', stops: ['Pico do Arieiro', 'Balcões', 'Passos de montanha'], priceLabel: '€350 · €450 com drone', priceSub: 'dia inteiro · privado', cta: 'Escolher rota →', image: ROUTE_IMAGES.mountains, alt: 'Pico do Arieiro acima das nuvens' },
        { id: 'north', region: 'Norte', duration: '8h', title: 'Costa Norte Selvagem: Falésias e Cascatas', summary: 'Falésias verdes do Seixal e São Vicente, cascatas costeiras e miradouros tranquilos.', stops: ['Seixal', 'São Vicente', 'Cascatas'], priceLabel: '€350 · €450 com drone', priceSub: 'dia inteiro · privado', cta: 'Escolher rota →', image: ROUTE_IMAGES.north, alt: 'Praia do Seixal na costa norte' },
        { id: 'southwest', region: 'Sudoeste', duration: '8h', title: 'Sudoeste Ensolarado e Pôr do Sol', summary: 'Ponta do Sol, Cascata dos Anjos, costa calma e luz dourada ao fim do dia.', stops: ['Ponta do Sol', 'Cascata dos Anjos', 'Falésias'], priceLabel: '€350 · €450 com drone', priceSub: 'dia inteiro · privado', cta: 'Escolher rota →', image: ROUTE_IMAGES.southwest, alt: 'Cascata dos Anjos na Madeira' },
        { id: 'content-day', region: 'Conteúdo · Drone', duration: 'Flexível', title: 'Dia Personalizado (Casais, Criadores, Marcas)', summary: 'Planeado em torno da melhor luz: pedidos de casamento, love story ou edição Reels/4K.', stops: ['Plano de luz', 'Drone 4K', 'Bruto + Edição'], priceLabel: 'Sob consulta', priceSub: '1–8 pessoas · carro ou minivan', cta: 'Falar sobre a ideia →', image: ROUTE_IMAGES.content, alt: 'Floresta do Fanal na Madeira' },
      ],
      customBanner: {
        title: 'Quer desenhar a sua própria rota?',
        text: 'Envie os locais que gostaria de visitar ou apenas as suas datas — monto o dia ideal consigo.',
        primaryCta: 'Criar rota com o Alex →',
      },
    },
    reelsSection: {
      eyebrow: 'Vídeos reais',
      titleLead: 'Imagens reais da Madeira — ',
      titleAccent: 'na hora exata',
      subtitle: 'O mesmo local às 07:00 e às 13:00 parece outro planeta. Exemplos reais gravados na ilha.',
      note: 'Todos os vídeos acima foram gravados na Madeira — sem imagens de stock.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · ACIMA DAS NUVENS', title: 'Nascer do sol acima das nuvens', description: 'Escolhemos manhãs de inversão limpa para assistir ao amanhecer na crista sem multidões.', poster: REEL_MEDIA.pico.poster, videoSrc: REEL_MEDIA.pico.video, alt: 'Viajantes a ver o nascer do sol acima das nuvens na Madeira' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · RAIOS NA NÉVOA', title: 'Floresta do Fanal na névoa certa', description: 'Raios de sol entre árvores centenárias antes dos autocarros.', poster: REEL_MEDIA.fanal.poster, videoSrc: REEL_MEDIA.fanal.video, alt: 'Floresta do Fanal' },
        { id: 'seixal', telemetry: '07:30 · COSTA NORTE · ONDAS DOURADAS', title: 'Areia negra do Seixal ao amanhecer', description: 'Reflexos dourados na areia vulcânica molhada e ondas suaves.', poster: REEL_MEDIA.seixal.poster, videoSrc: REEL_MEDIA.seixal.video, alt: 'Praia do Seixal ao amanhecer' },
        { id: 'drone-run', telemetry: 'DJI MINI 4 PRO · FANAL · EM MOVIMENTO', title: 'Plano aéreo suave no prado do Fanal', description: 'Seguimento 4K real consigo em movimento natural, sem poses forçadas.', poster: REEL_MEDIA.droneRun.poster, videoSrc: REEL_MEDIA.droneRun.video, alt: 'Drone DJI Mini 4 Pro a seguir movimento no prado do Fanal na Madeira' },
      ],
    },
    comfortSection: {
      eyebrow: 'Como decorre o dia',
      titleLead: '6 passos de um dia perfeito — ',
      titleAccent: 'da recolha aos vídeos',
      subtitle: 'Estradas de montanha, estacionamento, restaurantes autênticos e drone ficam comigo.',
      steps: [
        { num: '01', stage: 'INÍCIO', icon: 'pickup', title: 'Recolha em qualquer ponto', text: 'Hotel, alojamento local, aeroporto FNC ou porto de cruzeiros do Funchal, com regresso incluído.' },
        { num: '02', stage: 'LUZ', icon: 'sun', title: 'Rota segundo o microclima', text: 'Ajustamos a sequência ao sol e vento do dia para apanhar sempre a melhor visibilidade.' },
        { num: '03', stage: 'LOCAIS', icon: 'spots', title: 'Pontos fotogénicos e secretos', text: 'Miradouros icónicos e ângulos tranquilos fora das rotas dos autocarros.' },
        { num: '04', stage: 'GASTRONOMIA', icon: 'food', title: 'Restaurantes tradicionais', text: 'Almoçamos nos melhores restaurantes locais: espetada em pau de louro, peixe-espada e poncha fresca.' },
        { num: '05', stage: 'DRONE 4K', icon: 'drone', title: 'Filmagem legal em movimento', text: 'Voos seguros segundo as regras ANAC/AAN com indicações naturais e descontraídas.' },
        { num: '06', stage: 'ENTREGA', icon: 'files', title: 'Ficheiros brutos no dia seguinte', text: 'Link na nuvem com todas as fotos e vídeos amanhã; edição de Reels opcional.' },
      ],
      fleetTitle: 'Transporte e equipamento',
      showcase: [
        { id: 'nissan', tag: '1–4 PESSOAS · CARRO PRÓPRIO', title: 'Nissan Qashqai e-Power', description: 'SUV híbrido silencioso com teto panorâmico — confortável e estável nas estradas de montanha.', image: GEAR_IMAGES.nissan, alt: 'Nissan Qashqai e-Power branco na Madeira' },
        { id: 'mercedes', tag: '5–8 PESSOAS · 9 LUGARES', title: 'Mercedes-Benz Minivan', description: 'Para grupos maiores ou famílias, trato do aluguer de uma minivan Mercedes de 9 lugares.', image: GEAR_IMAGES.mercedes, alt: 'Minivan Mercedes-Benz de 9 lugares na Madeira' },
        { id: 'drone', tag: '4K 60FPS · VERTICAL E HORIZONTAL', title: 'DJI Mini 4 Pro', description: 'Drone silencioso com captura vertical nativa para Reels e vídeo 4K nítido sobre falésias.', image: GEAR_IMAGES.drone, alt: 'Drone DJI Mini 4 Pro sobre falésias da Madeira' },
      ],
    },
    pricingSection: {
      eyebrow: 'Preços e formatos',
      titleLead: 'Tarifas transparentes — ',
      titleAccent: 'para todo o grupo',
      mathExplainer:
        'Valores por dia inteiro privado de 8 horas para o grupo (até 4 pessoas no meu carro) — nunca por pessoa. Exemplo para 4 pessoas: €350 ÷ 4 = €87,50/pessoa; com drone 4K: €450 ÷ 4 = €112,50/pessoa. Almoço e taxas oficiais de trilhos pagos à parte.',
      transportNote: 'Para 5–8 pessoas trato do aluguer de minivan Mercedes de 9 lugares e confirmo o total antes de reservar.',
      items: [
        { id: 'day-tour', name: 'Tour na Hora Certa', durationTag: '8 horas · privado', price: 'desde €350', priceNote: 'todo o grupo · 1–4 pessoas', audience: 'Um dia completo nos melhores pontos da ilha ao vosso ritmo.', features: ['8 horas de tour 100% privado', 'Sequência adaptada à luz e ao tempo', 'Recolha em hotel, aeroporto ou porto', 'Almoço em restaurante tradicional autêntico'], cta: 'Escolher data →', inquiryLabel: 'Tour na Hora Certa (8h, desde €350)' },
        { id: 'drone-tour', badge: 'Recomendado', name: 'Tour + Drone 4K', durationTag: '8 horas · brutos amanhã', price: '€450', priceNote: 'todo o grupo · 1–4 pessoas', audience: 'Dia completo + planos aéreos 4K suaves consigo no centro da paisagem.', features: ['Tudo do formato de 8 horas', 'Filmagem 4K com DJI Mini 4 Pro em locais permitidos', 'Direção leve sem poses rígidas', 'Ficheiros em bruto enviados no dia seguinte', 'Edição de Reels / 4K opcional'], cta: 'Escolher tour + drone →', inquiryLabel: 'Tour + Drone 4K (8h, €450)' },
        { id: 'custom', name: 'Pedido Personalizado', durationTag: 'Formato flexível', price: 'Sob consulta', priceNote: '5–8 pessoas · minivan · edição', audience: 'Grupos de 5–8, pedidos de casamento, criadores ou edição chave-na-mão.', features: ['Minivan Mercedes de 9 lugares para 5–8 pessoas', 'Sessões dedicadas ao nascer/pôr do sol', 'Plano para casais, vlog ou marca', 'Correção de cor e edição Reels/4K'], cta: 'Falar sobre o pedido →', inquiryLabel: 'Pedido Personalizado' },
      ],
    },
    reviewsSection: {
      eyebrow: 'Opiniões de viajantes',
      titleLead: 'Mensagens reais ',
      titleAccent: 'após os passeios',
      subtitle: 'Capturas de ecrã reais de mensagens após os tours na Madeira — nomes ocultados por privacidade.',
      note: 'Mensagens reais de hóspedes no Telegram · nomes ocultados.',
      imageAltPrefix: 'Avaliação de viajante após um tour privado na Madeira com o Alex',
    },
    faqSection: {
      eyebrow: 'Perguntas frequentes',
      titleLead: 'Dúvidas comuns ',
      titleAccent: 'antes do passeio',
      items: [
        { q: '€350 ou €450 é por pessoa ou para todo o grupo?', a: 'É para todo o grupo durante 8 horas (até 4 pessoas no meu carro), 100% privado mesmo para 1–2 pessoas. Para 4 pessoas dá €87,50/pessoa ou €112,50/pessoa com drone.' },
        { q: 'Fazem recolha no aeroporto (FNC) ou porto de cruzeiros com malas?', a: 'Sim, recolho em hotéis, aeroporto FNC e porto de cruzeiros do Funchal, ajustando os horários ao seu voo ou navio.' },
        { q: 'E se houver vento forte ou chuva para o drone?', a: 'Os microclimas mudam a cada 20 minutos — seguimos para zonas mais calmas. Se o vento impedir voos em toda a ilha, reagendamos ou passamos para o formato de €350.' },
        { q: 'É legal voar drone na Madeira?', a: 'Sim, seguindo as regras portuguesas ANAC/AAN em zonas autorizadas.' },
        { q: 'Nunca posámos para a câmara — vai ficar natural?', a: 'Sim! Em drone o melhor é movimento simples: caminhar, correr no prado ou olhar o oceano.' },
        { q: 'Como funciona para 5–8 pessoas e o que fica à parte?', a: 'Alugo uma minivan Mercedes de 9 lugares com valor confirmado antes. Almoços em restaurantes tradicionais e taxas de trilhos ficam à parte.' },
      ],
    },
    booking: {
      eyebrow: 'Contacto direto com o Alex',
      titleLead: 'Vamos planear o vosso dia ',
      titleAccent: 'na Madeira',
      subtitle: 'Escolha a rota e o formato para abrir uma mensagem pronta no WhatsApp ou Telegram.',
      routeLabel: 'Rota preferida',
      routeAny: 'Ainda não decidi — escolhemos juntos',
      formatLabel: 'Formato',
      guestsLabel: 'Grupo',
      guestsOptions: [
        { value: '1–2 pessoas (carro 5 lugares)', label: '1–2 pessoas (meu carro 5 lugares)' },
        { value: '3–4 pessoas (carro 5 lugares)', label: '3–4 pessoas (meu carro 5 lugares)' },
        { value: '5–8 pessoas (minivan 9 lugares)', label: '5–8 pessoas (aluguer minivan 9 lugares)' },
      ],
      dateLabel: 'Datas aproximadas (opcional)',
      datePlaceholder: 'ex.: 18–22 de maio',
      noteLabel: 'Local de recolha e notas (opcional)',
      notePlaceholder: 'Hotel, aeroporto FNC ou porto, nascer do sol, almoço tradicional...',
      whatsappCta: 'Mensagem no WhatsApp →',
      telegramCta: 'Mensagem no Telegram →',
      directHint: 'Inglês ou ucraniano · resposta pessoal do Alex',
      stickyCta: 'Ver datas · desde €350',
      messageIntro: 'Olá Alex! Tenho interesse num tour privado na Madeira.',
      messageRoutePrefix: 'Rota:',
      messageFormatPrefix: 'Formato:',
      messageGuestsPrefix: 'Grupo:',
      messageDatePrefix: 'Datas:',
      messageNotePrefix: 'Detalhes:',
      messageOutro: 'Podes confirmar a disponibilidade e sugerir como planear o dia?',
    },
  },

  de: {
    navLabel: 'Privatguide',
    seoTitle: 'Privatguide auf Madeira — Private Touren & 4K-Drohne',
    seoDescription:
      'Privater Tourguide & Fahrer auf Madeira (Alex): individuelle 8-Std.-Inseltouren ab €350 pro Fahrzeug oder €450 mit 4K-Drohnenfilm. Abholung am Hotel, Flughafen FNC oder Kreuzfahrthafen Funchal · 1–8 Gäste.',
    breadcrumbHome: 'Start',
    breadcrumbPage: 'Privatguide',
    hero: {
      eyebrow: 'Madeira · Privatguide, Fahrer & 4K-Drohne',
      titleLead: 'Privatguide auf Madeira — ',
      titleAccent: 'private Touren zur richtigen Zeit',
      subtitle:
        'Individuelle Routen zu Madeiras schönsten Spots ohne Busgruppen und Hektik. Abholung am Hotel, Flughafen oder Kreuzfahrthafen (bis 8 Gäste) — auf Wunsch mit 4K-Drohnenaufnahmen.',
      primaryCta: 'Freie Termine prüfen →',
      secondaryCta: 'Routen ansehen →',
      pauseLabel: 'Hintergrundvideo pausieren',
      playLabel: 'Hintergrundvideo abspielen',
      imageAlt: 'Goldene Sonnenstrahlen über dem Atlantik auf Madeira',
      trustItems: [
        { value: 'ab €350 / €450', label: 'Pauschal pro 8-Std.-Tag für Ihre Gruppe — nicht pro Person', href: '#pricing' },
        { value: 'Instagram-Spots', label: 'Die fotogensten Aussichtspunkte & Winkel ohne Gedränge', href: '#routes' },
        { value: '4K-Drohnenfilm', label: 'Ruhige Luftaufnahmen von Ihnen + Rohdaten morgen', href: '#reels' },
        { value: '1–8 Gäste', label: 'Hotel, Flughafen oder Hafen · Auto oder Minivan', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'Über den Guide',
      titleLead: 'Schön, Sie kennenzulernen! Ich bin ',
      titleAccent: 'Alex',
      paragraphs: [
        'Ich lebe auf Madeira und passe jede Route an das aktuelle Wetter und beste Licht an statt an starre Pläne. Dich erwarten die schönsten Spots ohne Menschenmassen, authentische lokale Restaurants und auf Wunsch filmreife 4K-Aufnahmen mit der DJI Mini 4 Pro — ganz in deinem Tempo.',
      ],
      mediaCaption: 'Alex · Privater Content-Guide & 4K-Pilot · Madeira',
      portraitAlt: 'Alex, privater Content-Guide und Drohnenpilot auf Madeira',
      whatsappCta: 'Per WhatsApp schreiben →',
      telegramCta: 'Per Telegram schreiben →',
    },
    routesSection: {
      eyebrow: 'Madeira-Routen',
      titleLead: 'Autorenrouten über die Insel — ',
      titleAccent: 'in Ihrem Tempo',
      subtitle: 'Jede Richtung ist eine 8-Stunden-Basis, angepasst an Licht und Wetter.',
      items: [
        { id: 'west', region: 'Westen', duration: '8 Std.', recommended: 'Empfohlen', title: 'Große West-Madeira-Tour', summary: 'Steilküsten, mystischer Fanal-Lorbeerwald, schwarzer Strand Seixal und Lavabecken Porto Moniz.', stops: ['Fanal', 'Seixal', 'Porto Moniz'], priceLabel: '€350 · €450 mit Drohne', priceSub: 'ganzer Tag · privat', cta: 'Route wählen →', image: ROUTE_IMAGES.west, alt: 'Lavabecken Porto Moniz' },
        { id: 'east', region: 'Osten', duration: '8 Std.', recommended: 'Empfohlen', title: 'Ost-Madeira: Gipfel & Vulkankap', summary: 'Pico do Arieiro über den Wolken, Ponta de São Lourenço und Porto da Cruz.', stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'], priceLabel: '€350 · €450 mit Drohne', priceSub: 'ganzer Tag · privat', cta: 'Route wählen →', image: ROUTE_IMAGES.east, alt: 'Ponta de São Lourenço' },
        { id: 'mountains', region: 'Berge · Sonnenaufgang', duration: '8 Std.', title: 'Sonnenaufgang über den Wolken', summary: 'Früher Start am Pico do Arieiro, Bergpässe und entspannter Spaziergang nach Balcões.', stops: ['Pico do Arieiro', 'Balcões', 'Bergpässe'], priceLabel: '€350 · €450 mit Drohne', priceSub: 'ganzer Tag · privat', cta: 'Route wählen →', image: ROUTE_IMAGES.mountains, alt: 'Pico do Arieiro über Wolken' },
        { id: 'north', region: 'Norden', duration: '8 Std.', title: 'Wilde Nordküste: Klippen & Wasserfälle', summary: 'Grüne Steilwände von Seixal und São Vicente, Wasserfälle und ruhige Aussichtspunkte.', stops: ['Seixal', 'São Vicente', 'Wasserfälle'], priceLabel: '€350 · €450 mit Drohne', priceSub: 'ganzer Tag · privat', cta: 'Route wählen →', image: ROUTE_IMAGES.north, alt: 'Strand Seixal Nordküste' },
        { id: 'southwest', region: 'Südwesten', duration: '8 Std.', title: 'Sonniger Südwesten & Sonnenuntergang', summary: 'Ponta do Sol, Anjos-Wasserfall und warmes Abendlicht an den Westklippen.', stops: ['Ponta do Sol', 'Anjos-Wasserfall', 'Westklippen'], priceLabel: '€350 · €450 mit Drohne', priceSub: 'ganzer Tag · privat', cta: 'Route wählen →', image: ROUTE_IMAGES.southwest, alt: 'Anjos-Wasserfall Madeira' },
        { id: 'content-day', region: 'Content · Drohne', duration: 'Flexibel', title: 'Individueller Content-Tag (Paare, Creator, Marken)', summary: 'Komplett auf das beste Licht abgestimmt: Heiratsantrag, Love Story oder Reels/4K-Schnitt.', stops: ['Lichtplan', '4K-Drohne', 'Roh + Schnitt'], priceLabel: 'Auf Anfrage', priceSub: '1–8 Gäste · Auto oder Minivan', cta: 'Idee besprechen →', image: ROUTE_IMAGES.content, alt: 'Fanal-Lorbeerwald' },
      ],
      customBanner: {
        title: 'Möchten Sie Ihre eigene Route planen?',
        text: 'Schreiben Sie mir Ihre Wunschorte oder Reisedaten — ich stelle den idealen Tag zusammen.',
        primaryCta: 'Route mit Alex planen →',
      },
    },
    reelsSection: {
      eyebrow: 'Echtes Showreel',
      titleLead: 'Echte Aufnahmen von Madeira — ',
      titleAccent: 'wenn das Timing stimmt',
      subtitle: 'Derselbe Ort um 07:00 und 13:00 wirkt völlig anders. Echte Clips direkt von der Insel.',
      note: 'Alle Clips oben wurden auf Madeira gefilmt — kein Stockmaterial.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · ÜBER DEN WOLKEN', title: 'Sonnenaufgang über dem Wolkenmeer', description: 'Geplant für klare Wolkeninversion und einen ruhigen Sonnenaufgang am Grat ohne Menschenmassen.', poster: REEL_MEDIA.pico.poster, videoSrc: REEL_MEDIA.pico.video, alt: 'Reisende beim Sonnenaufgang über den Wolken auf Madeira' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · SONNENSTRAHLEN', title: 'Fanal-Lorbeerwald im Morgennebel', description: 'Lichtstrahlen zwischen alten Bäumen vor den Bussen.', poster: REEL_MEDIA.fanal.poster, videoSrc: REEL_MEDIA.fanal.video, alt: 'Fanal Wald Nebel' },
        { id: 'seixal', telemetry: '07:30 · NORDKÜSTE · GOLDENE WELLEN', title: 'Seixal-Strand im Morgenlicht', description: 'Goldene Spiegelungen auf schwarzem Vulkansand.', poster: REEL_MEDIA.seixal.poster, videoSrc: REEL_MEDIA.seixal.video, alt: 'Seixal Sonnenaufgang' },
        { id: 'drone-run', telemetry: 'DJI MINI 4 PRO · FANAL · IN BEWEGUNG', title: 'Ruhiger Drohnenflug über Fanal', description: 'Echte 4K-Luftaufnahme mit Ihnen in natürlicher Bewegung – ganz ohne steifes Posieren.', poster: REEL_MEDIA.droneRun.poster, videoSrc: REEL_MEDIA.droneRun.video, alt: 'DJI Mini 4 Pro Drohnenaufnahme im sonnigen Fanal-Wald auf Madeira' },
      ],
    },
    comfortSection: {
      eyebrow: 'Ablauf Ihres Tages',
      titleLead: '6 Schritte zu einem perfekten Tag — ',
      titleAccent: 'von Abholung bis 4K-Clips',
      subtitle: 'Bergstraßen, Parkplätze, echte Geheimtipp-Restaurants und Drohne übernehme ich.',
      steps: [
        { num: '01', stage: 'START', icon: 'pickup', title: 'Abholung überall', text: 'Hotel, Apartment, Flughafen FNC oder Kreuzfahrthafen Funchal — inklusive Rückfahrt.' },
        { num: '02', stage: 'LICHT', icon: 'sun', title: 'Route nach Mikroklima', text: 'Wir passen die Reihenfolge flexibel an Sonne und Wind an, damit Sie klare Sicht erleben.' },
        { num: '03', stage: 'SPOTS', icon: 'spots', title: 'Instagram- & Geheimspots', text: 'Ikonische Aussichtspunkte plus ruhige Winkel, die große Reisebusse nie anfahren.' },
        { num: '04', stage: 'KULINARIK', icon: 'food', title: 'Traditionelle Restaurants', text: 'Mittagessen in authentischen Lokalen: Espetada am Lorbeerspieß, Degenfisch & frische Poncha ohne Touristenfallen.' },
        { num: '05', stage: '4K-DROHNE', icon: 'drone', title: 'Legale Luftaufnahmen', text: 'Sicher nach ANAC/AAN-Regeln mit entspannten Bewegungstipps ohne steifes Posieren.' },
        { num: '06', stage: 'ERGEBNIS', icon: 'files', title: 'Rohdaten schon morgen', text: 'Cloud-Link mit allen Fotos und 4K-Videos am nächsten Tag; Reels-Schnitt optional.' },
      ],
      fleetTitle: 'Fahrzeuge & Technik',
      showcase: [
        { id: 'nissan', tag: '1–4 GÄSTE · EIGENES AUTO', title: 'Nissan Qashqai e-Power', description: 'Leiser Hybrid-SUV mit Panoramadach — angenehm und ruhig auf Madeiras Bergstraßen.', image: GEAR_IMAGES.nissan, alt: 'Weißer Nissan Qashqai e-Power auf Madeira' },
        { id: 'mercedes', tag: '5–8 GÄSTE · 9 SITZE', title: 'Mercedes-Benz Minivan', description: 'Für größere Gruppen oder Familien organisiere ich einen geräumigen 9-Sitzer-Minivan von Mercedes.', image: GEAR_IMAGES.mercedes, alt: 'Weißer 9-Sitzer Mercedes-Benz Minivan auf Madeira' },
        { id: 'drone', tag: '4K 60FPS · VERTIKAL & HORIZONTAL', title: 'DJI Mini 4 Pro', description: 'Kompakte, leise Drohne mit echtem Hochformat für Reels und scharfen 4K-Luftaufnahmen.', image: GEAR_IMAGES.drone, alt: 'DJI Mini 4 Pro Drohne über den Klippen von Madeira' },
      ],
    },
    pricingSection: {
      eyebrow: 'Preise & Formate',
      titleLead: 'Transparente Tagespreise — ',
      titleAccent: 'für Ihre ganze Gruppe',
      mathExplainer:
        'Pauschalpreise pro 8-Stunden-Tag für Ihre gesamte Gruppe (bis 4 Gäste in meinem Auto) — nicht pro Person. Beispiel bei 4 Gästen: €350 ÷ 4 = €87,50/Person; mit 4K-Drohne: €450 ÷ 4 = €112,50/Person. Mittagessen und offizielle Trail-Gebühren extra.',
      transportNote: 'Für 5–8 Gäste miete ich einen 9-Sitzer Mercedes-Minivan und nenne den Gesamtpreis vorab.',
      items: [
        { id: 'day-tour', name: 'Tour zur richtigen Zeit', durationTag: '8 Stunden · privat', price: 'ab €350', priceNote: 'ganze Gruppe · 1–4 Gäste', audience: 'Ein ganzer privater Tag an den schönsten Fotospots in Ihrem Tempo.', features: ['8 Stunden 100% private Tour', 'Flexible Reihenfolge nach Wetter & Licht', 'Abholung an Hotel, Flughafen oder Hafen', 'Stopp in einem traditionellen Restaurant'], cta: 'Termin anfragen →', inquiryLabel: 'Tour zur richtigen Zeit (8 Std., ab €350)' },
        { id: 'drone-tour', badge: 'Empfohlen', name: 'Tour + 4K-Drohnenfilm', durationTag: '8 Stunden · Rohdaten morgen', price: '€450', priceNote: 'ganze Gruppe · 1–4 Gäste', audience: 'Ganzer Tag + flüssige 4K-Drohnenaufnahmen von Ihnen an Top-Spots.', features: ['Alles aus der 8-Stunden-Tour', '4K-Luftaufnahmen mit DJI Mini 4 Pro', 'Entspannte Bewegungsführung', 'Alle Rohdaten am nächsten Tag', 'Fertiger Reels-/4K-Schnitt optional'], cta: 'Tour + Drohne wählen →', inquiryLabel: 'Tour + 4K-Drohnenfilm (8 Std., €450)' },
        { id: 'custom', name: 'Individuelle Anfrage', durationTag: 'Flexibles Format', price: 'Auf Anfrage', priceNote: '5–8 Gäste · Minivan · Schnitt', audience: 'Gruppen 5–8, Anträge, Creator-Drehs oder fertiger Videoschnitt.', features: ['9-Sitzer Mercedes-Minivan für 5–8 Gäste', 'Eigene Sonnenaufgangs-/Mehrtagestour', 'Konzept für Paare oder Brands', 'Color-Grading & Reels/4K-Schnitt'], cta: 'Anfrage besprechen →', inquiryLabel: 'Individuelle Anfrage' },
      ],
    },
    reviewsSection: {
      eyebrow: 'Gästestimmen',
      titleLead: 'Echte Nachrichten ',
      titleAccent: 'nach den Touren',
      subtitle: 'Unbearbeitete Screenshots aus Gäste-Chats nach Madeira-Touren — Namen aus Datenschutzgründen ausgeblendet.',
      note: 'Echte Gästenachrichten aus Telegram · Namen ausgeblendet.',
      imageAltPrefix: 'Gästebewertung nach einer privaten Madeira-Tour mit Alex',
    },
    faqSection: {
      eyebrow: 'FAQ',
      titleLead: 'Häufige Fragen ',
      titleAccent: 'vor der Tour',
      items: [
        { q: 'Gilt €350 oder €450 pro Person oder für die ganze Gruppe?', a: 'Für die gesamte Gruppe (bis 4 Gäste) für volle 8 Stunden — 100% privat, auch zu zweit. Bei 4 Gästen sind das €87,50/Person oder €112,50/Person mit Drohne.' },
        { q: 'Holen Sie auch am Flughafen (FNC) oder Kreuzfahrthafen mit Gepäck ab?', a: 'Ja, Abholung an Hotels, Flughafen FNC und Kreuzfahrthafen Funchal ist problemlos möglich — zeitlich exakt auf Ihren Flug oder Ihr Schiff abgestimmt.' },
        { q: 'Was passiert bei starkem Wind oder Regen für die Drohne?', a: 'Madeiras Mikroklima ändert sich alle 20 Minuten — wir fahren in ruhigere Regionen. Ist kein Flug möglich, verschieben wir oder wechseln auf €350 ohne Drohne.' },
        { q: 'Ist Drohnenfliegen auf Madeira legal?', a: 'Ja, im Rahmen der portugiesischen ANAC/AAN-Regeln in erlaubten Zonen.' },
        { q: 'Wir haben noch nie posiert — wirkt das natürlich?', a: 'Auf jeden Fall: Gehen, laufen, den Ausblick genießen reicht völlig aus.' },
        { q: 'Wie läuft es bei 5–8 Gästen und was kostet extra?', a: 'Für 5–8 Gäste organisiere ich einen 9-Sitzer Mercedes-Minivan mit klarem Gesamtpreis vorab. Nur Mahlzeiten in Restaurants und offizielle Trail-Gebühren fallen separat an.' },
      ],
    },
    booking: {
      eyebrow: 'Direktkontakt zu Alex',
      titleLead: 'Planen wir Ihre Madeira-Route ',
      titleAccent: 'gemeinsam',
      subtitle: 'Wählen Sie Route & Format für eine vorbefüllte WhatsApp- oder Telegram-Nachricht.',
      routeLabel: 'Wunschroute',
      routeAny: 'Noch offen — gemeinsam nach Wetter wählen',
      formatLabel: 'Format',
      guestsLabel: 'Personenanzahl',
      guestsOptions: [
        { value: '1–2 Gäste (5-Sitzer Auto)', label: '1–2 Gäste (mein 5-Sitzer)' },
        { value: '3–4 Gäste (5-Sitzer Auto)', label: '3–4 Gäste (mein 5-Sitzer)' },
        { value: '5–8 Gäste (9-Sitzer Minivan)', label: '5–8 Gäste (9-Sitzer Minivan)' },
      ],
      dateLabel: 'Ungefähre Daten (optional)',
      datePlaceholder: 'z. B. 18.–22. Mai',
      noteLabel: 'Abholort & Wünsche (optional)',
      notePlaceholder: 'Hotel, Flughafen FNC oder Hafen, Sonnenaufgang, traditionelles Mittagessen...',
      whatsappCta: 'Per WhatsApp schreiben →',
      telegramCta: 'Per Telegram schreiben →',
      directHint: 'Englisch oder Ukrainisch · persönliche Antwort von Alex',
      stickyCta: 'Termine prüfen · ab €350',
      messageIntro: 'Hi Alex! Ich interessiere mich für eine private Madeira-Tour.',
      messageRoutePrefix: 'Route:',
      messageFormatPrefix: 'Format:',
      messageGuestsPrefix: 'Gruppe:',
      messageDatePrefix: 'Daten:',
      messageNotePrefix: 'Details:',
      messageOutro: 'Kannst du mir freie Termine nennen und wie wir den Tag planen können?',
    },
  },

  fr: {
    navLabel: 'Guide Privé',
    seoTitle: 'Guide Privé à Madère — Circuits sur Mesure et Drone 4K',
    seoDescription:
      'Guide privé et chauffeur à Madère (Alex) : excursions privées de 8 h dès €350 par véhicule, ou €450 avec film drone 4K. Prise en charge hôtel, aéroport FNC ou port de croisière de Funchal · 1–8 personnes.',
    breadcrumbHome: 'Accueil',
    breadcrumbPage: 'Guide Privé',
    hero: {
      eyebrow: 'Madère · Guide Privé, Chauffeur & Drone 4K',
      titleLead: 'Guide privé à Madère — ',
      titleAccent: 'circuits sur mesure au bon moment',
      subtitle:
        'Itinéraires privés vers les plus beaux points de vue de l’île sans foule ni précipitation. Prise en charge hôtel, aéroport ou port de croisière (jusqu’à 8 personnes) et film drone 4K en option.',
      primaryCta: 'Vérifier les dates →',
      secondaryCta: 'Voir les itinéraires →',
      pauseLabel: 'Mettre la vidéo en pause',
      playLabel: 'Lire la vidéo',
      imageAlt: 'Rayons de soleil dorés au-dessus de l’Atlantique à Madère',
      trustItems: [
        { value: 'dès €350 / €450', label: 'Forfait journée (8 h) pour tout le groupe, pas par personne', href: '#pricing' },
        { value: 'Spots Instagram', label: 'Les plus beaux belvédères et angles loin des cars', href: '#routes' },
        { value: 'Film Drone 4K', label: 'Plans aériens fluides de vous + rushs le lendemain', href: '#reels' },
        { value: '1–8 personnes', label: 'Hôtel, aéroport ou port · voiture ou minivan', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'À propos du guide',
      titleLead: 'Ravi de vous rencontrer ! Je suis ',
      titleAccent: 'Alex',
      paragraphs: [
        'Je vis à Madère et j’adapte chaque itinéraire à la météo réelle et à la meilleure lumière plutôt qu’à un programme figé. Au rendez-vous : les plus beaux points de vue sans foule, des restaurants locaux authentiques et des prises de vue 4K au drone DJI Mini 4 Pro, à votre rythme.',
      ],
      mediaCaption: 'Alex · Guide Privé & Pilote 4K · Madère',
      portraitAlt: 'Alex, guide privé et pilote de drone à Madère',
      whatsappCta: 'Écrire sur WhatsApp →',
      telegramCta: 'Écrire sur Telegram →',
    },
    routesSection: {
      eyebrow: 'Itinéraires à Madère',
      titleLead: 'Itinéraires d’auteur sur l’île — ',
      titleAccent: 'à votre rythme',
      subtitle: 'Chaque direction est une base de 8 heures ajustée selon la lumière et la météo.',
      items: [
        { id: 'west', region: 'Ouest', duration: '8 h', recommended: 'Recommandé', title: 'Grand Tour de Madère Ouest', summary: 'Belvédères océaniques, forêt de Fanal, sable noir de Seixal et piscines de Porto Moniz.', stops: ['Fanal', 'Seixal', 'Porto Moniz'], priceLabel: '€350 · €450 avec drone', priceSub: 'journée privée', cta: 'Choisir →', image: ROUTE_IMAGES.west, alt: 'Piscines naturelles de Porto Moniz' },
        { id: 'east', region: 'Est', duration: '8 h', recommended: 'Recommandé', title: 'Madère Est : Sommets et Cap Volcanique', summary: 'Pico do Arieiro au-dessus des nuages, Ponta de São Lourenço et Porto da Cruz.', stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'], priceLabel: '€350 · €450 avec drone', priceSub: 'journée privée', cta: 'Choisir →', image: ROUTE_IMAGES.east, alt: 'Ponta de São Lourenço' },
        { id: 'mountains', region: 'Montagnes · Aube', duration: '8 h', title: 'Lever de Soleil au-dessus des Nuages', summary: 'Départ matinal au Pico do Arieiro, cols d’altitude et balade douce à Balcões.', stops: ['Pico do Arieiro', 'Balcões', 'Cols'], priceLabel: '€350 · €450 avec drone', priceSub: 'journée privée', cta: 'Choisir →', image: ROUTE_IMAGES.mountains, alt: 'Pico do Arieiro' },
        { id: 'north', region: 'Nord', duration: '8 h', title: 'Côte Nord Sauvage : Falaises et Cascades', summary: 'Falaises vertes de Seixal et São Vicente, cascades côtières et panoramas calmes.', stops: ['Seixal', 'São Vicente', 'Cascades'], priceLabel: '€350 · €450 avec drone', priceSub: 'journée privée', cta: 'Choisir →', image: ROUTE_IMAGES.north, alt: 'Plage de Seixal' },
        { id: 'southwest', region: 'Sud-Ouest', duration: '8 h', title: 'Sud-Ouest Ensoleillé et Coucher de Soleil', summary: 'Ponta do Sol, cascade dos Anjos et lumière chaude sur les falaises ouest.', stops: ['Ponta do Sol', 'Cascade dos Anjos', 'Falaises'], priceLabel: '€350 · €450 avec drone', priceSub: 'journée privée', cta: 'Choisir →', image: ROUTE_IMAGES.southwest, alt: 'Cascade dos Anjos' },
        { id: 'content-day', region: 'Contenu · Drone', duration: 'Flexible', title: 'Journée Contenu Sur Mesure (Couples, Créateurs)', summary: 'Pensée autour de la lumière idéale : demande en mariage, love story ou montage Reels/4K.', stops: ['Plan lumière', 'Drone 4K', 'Rushs + Montage'], priceLabel: 'Sur devis', priceSub: '1–8 pers. · voiture ou minivan', cta: 'Discuter du projet →', image: ROUTE_IMAGES.content, alt: 'Forêt de Fanal' },
      ],
      customBanner: {
        title: 'Envie de votre propre itinéraire ?',
        text: 'Partagez vos envies ou vos dates — je construis une journée fluide et réaliste.',
        primaryCta: 'Créer mon parcours avec Alex →',
      },
    },
    reelsSection: {
      eyebrow: 'Showreel réel',
      titleLead: 'Images réelles de Madère — ',
      titleAccent: 'au bon créneau',
      subtitle: 'Le même lieu à 07h00 et 13h00 change du tout au tout. Extraits réels tournés sur l’île.',
      note: 'Toutes les vidéos ci-dessus ont été filmées à Madère — aucun stock.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · AU-DESSUS DES NUAGES', title: 'Lever de soleil au-dessus des nuages', description: 'Choisi les matins d’inversion claire pour admirer l’aube sur la crête sans foule.', poster: REEL_MEDIA.pico.poster, videoSrc: REEL_MEDIA.pico.video, alt: 'Voyageurs devant le lever du soleil au-dessus des nuages à Madère' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · RAYONS DANS LA BRUME', title: 'Forêt de Fanal dans la brume dorée', description: 'Rayons de soleil entre arbres centenaires avant les cars.', poster: REEL_MEDIA.fanal.poster, videoSrc: REEL_MEDIA.fanal.video, alt: 'Forêt de Fanal' },
        { id: 'seixal', telemetry: '07:30 · CÔTE NORD · VAGUES DORÉES', title: 'Sable noir de Seixal à l’aube', description: 'Reflets dorés sur le sable volcanique humide.', poster: REEL_MEDIA.seixal.poster, videoSrc: REEL_MEDIA.seixal.video, alt: 'Plage de Seixal' },
        { id: 'drone-run', telemetry: 'DJI MINI 4 PRO · FANAL · EN MOUVEMENT', title: 'Suivi drone fluide sur la prairie de Fanal', description: 'Plan aérien 4K réel avec vous en mouvement naturel, sans poses figées.', poster: REEL_MEDIA.droneRun.poster, videoSrc: REEL_MEDIA.droneRun.video, alt: 'Plan drone DJI Mini 4 Pro sur la prairie ensoleillée de Fanal à Madère' },
      ],
    },
    comfortSection: {
      eyebrow: 'Déroulé de votre journée',
      titleLead: '6 étapes d’une journée idéale — ',
      titleAccent: 'du départ aux rushs 4K',
      subtitle: 'Routes de montagne, parking, bonnes tables locales et drone : je m’occupe de tout.',
      steps: [
        { num: '01', stage: 'DÉPART', icon: 'pickup', title: 'Prise en charge partout', text: 'Hôtel, appartement, aéroport FNC ou port de croisière de Funchal, avec retour inclus.' },
        { num: '02', stage: 'LUMIÈRE', icon: 'sun', title: 'Parcours selon le microclimat', text: 'Nous adaptons l’ordre des étapes au soleil et au vent pour profiter de vues dégagées.' },
        { num: '03', stage: 'SPOTS', icon: 'spots', title: 'Spots Instagram et secrets', text: 'Grands classiques associés à des angles tranquilles inaccessibles aux cars.' },
        { num: '04', stage: 'GASTRONOMIE', icon: 'food', title: 'Restaurants traditionnels', text: 'Déjeuner dans les meilleures adresses locales : espetada sur laurier, sabre noir et poncha fraîche.' },
        { num: '05', stage: 'DRONE 4K', icon: 'drone', title: 'Vols légaux en mouvement', text: 'Prises de vue conformes ANAC/AAN avec des indications simples et naturelles.' },
        { num: '06', stage: 'LIVRAISON', icon: 'files', title: 'Rushs livrés le lendemain', text: 'Lien cloud avec toutes les photos et vidéos 4K dès demain ; montage Reels sur demande.' },
      ],
      fleetTitle: 'Transport & matériel',
      showcase: [
        { id: 'nissan', tag: '1–4 PERS. · VOITURE PRIVÉE', title: 'Nissan Qashqai e-Power', description: 'SUV hybride silencieux avec toit panoramique — souple et confortable sur les routes de montagne.', image: GEAR_IMAGES.nissan, alt: 'Nissan Qashqai e-Power blanc à Madère' },
        { id: 'mercedes', tag: '5–8 PERS. · 9 PLACES', title: 'Mercedes-Benz Minivan', description: 'Pour les groupes de 5 à 8 personnes, je loue un minivan Mercedes 9 places spacieux pour la journée.', image: GEAR_IMAGES.mercedes, alt: 'Minivan Mercedes-Benz 9 places à Madère' },
        { id: 'drone', tag: '4K 60FPS · VERTICAL & HORIZONTAL', title: 'DJI Mini 4 Pro', description: 'Drone compact et discret avec vrai mode vertical pour Reels et images 4K nettes.', image: GEAR_IMAGES.drone, alt: 'Drone DJI Mini 4 Pro au-dessus des falaises de Madère' },
      ],
    },
    pricingSection: {
      eyebrow: 'Tarifs & formules',
      titleLead: 'Tarifs transparents — ',
      titleAccent: 'pour tout le groupe',
      mathExplainer:
        'Tarif fixe pour 8 heures privées et tout le groupe (jusqu’à 4 pers. dans ma voiture), pas par personne. Exemple à 4 : €350 ÷ 4 = €87,50/pers. ; avec drone 4K : €450 ÷ 4 = €112,50/pers. Repas et droits de sentiers à part.',
      transportNote: 'Pour 5–8 personnes, je loue un minivan Mercedes 9 places avec tarif total confirmé à l’avance.',
      items: [
        { id: 'day-tour', name: 'Journée au Bon Moment', durationTag: '8 heures · privé', price: 'dès €350', priceNote: 'tout le groupe · 1–4 pers.', audience: 'Journée privée sur les plus beaux spots de l’île à votre rythme.', features: ['8 h de visite 100 % privée', 'Ordre adapté au soleil et à la météo', 'Prise en charge hôtel, aéroport ou port', 'Déjeuner dans un restaurant traditionnel local'], cta: 'Choisir une date →', inquiryLabel: 'Journée au Bon Moment (8h, dès €350)' },
        { id: 'drone-tour', badge: 'Recommandé', name: 'Journée + Drone 4K', durationTag: '8 heures · rushs demain', price: '€450', priceNote: 'tout le groupe · 1–4 pers.', audience: 'Journée complète + plans aériens 4K fluides avec vous à l’image.', features: ['Tout le format 8 heures inclus', 'Film 4K au DJI Mini 4 Pro en zones autorisées', 'Conseils naturels sans poses figées', 'Tous les rushs livrés le lendemain', 'Montage Reels / 4K sur demande'], cta: 'Choisir avec drone →', inquiryLabel: 'Journée + Drone 4K (8h, €450)' },
        { id: 'custom', name: 'Demande Sur Mesure', durationTag: 'Format flexible', price: 'Sur devis', priceNote: '5–8 pers. · minivan · montage', audience: 'Groupes 5–8, demandes en mariage, créateurs ou montage clé en main.', features: ['Minivan Mercedes 9 places pour 5–8 pers.', 'Sessions lever/coucher du soleil dédiées', 'Scénario couple, vlog ou marque', 'Étalonnage & montage Reels/4K'], cta: 'Discuter du projet →', inquiryLabel: 'Demande Sur Mesure' },
      ],
    },
    reviewsSection: {
      eyebrow: 'Avis des voyageurs',
      titleLead: 'Messages réels ',
      titleAccent: 'après les sorties',
      subtitle: 'Captures d’écran authentiques de discussions après nos journées à Madère — noms masqués par confidentialité.',
      note: 'Vrais messages de voyageurs sur Telegram · noms masqués.',
      imageAltPrefix: 'Avis d’un voyageur après une journée privée à Madère avec Alex',
    },
    faqSection: {
      eyebrow: 'FAQ',
      titleLead: 'Questions fréquentes ',
      titleAccent: 'avant votre sortie',
      items: [
        { q: '€350 ou €450, c’est par personne ou pour tout le groupe ?', a: 'C’est pour tout le groupe (1 à 4 pers.) pour 8 heures, 100 % privé même à deux. À 4, cela revient à €87,50/pers. ou €112,50/pers. avec drone.' },
        { q: 'Pouvez-vous nous récupérer à l’aéroport (FNC) ou au port de croisière avec valises ?', a: 'Oui, prise en charge à l’hôtel, à l’aéroport FNC ou au port de Funchal, calée sur votre vol ou votre escale.' },
        { q: 'Et si le vent ou la pluie empêchent le vol du drone ?', a: 'Les microclimats changent tous les 20 min : on privilégie les zones calmes. Si le vol est impossible partout, on reporte ou on passe à €350 sans drone.' },
        { q: 'Le drone est-il légal à Madère ?', a: 'Oui, dans le respect des règles portugaises ANAC/AAN en zones autorisées.' },
        { q: 'Nous ne savons pas poser — le rendu sera-t-il naturel ?', a: 'Oui, les meilleurs plans drone sont les gestes simples : marcher, courir dans la prairie ou admirer l’océan.' },
        { q: 'Comment ça se passe pour 5–8 personnes et qu’est-ce qui est en sus ?', a: 'Je réserve un minivan Mercedes 9 places avec devis transparent à l’avance. Seuls les repas au restaurant et les frais officiels de sentiers sont à part.' },
      ],
    },
    booking: {
      eyebrow: 'Contact direct avec Alex',
      titleLead: 'Planifions votre journée ',
      titleAccent: 'à Madère',
      subtitle: 'Choisissez itinéraire et formule pour ouvrir un message pré-rempli WhatsApp ou Telegram.',
      routeLabel: 'Itinéraire souhaité',
      routeAny: 'Pas encore décidé — on choisit ensemble',
      formatLabel: 'Formule',
      guestsLabel: 'Nombre de personnes',
      guestsOptions: [
        { value: '1–2 pers. (voiture 5 places)', label: '1–2 pers. (ma voiture 5 places)' },
        { value: '3–4 pers. (voiture 5 places)', label: '3–4 pers. (ma voiture 5 places)' },
        { value: '5–8 pers. (minivan 9 places)', label: '5–8 pers. (location minivan 9 places)' },
      ],
      dateLabel: 'Dates approximatives (optionnel)',
      datePlaceholder: 'ex. 18–22 mai',
      noteLabel: 'Lieu de prise en charge & notes (optionnel)',
      notePlaceholder: 'Hôtel, aéroport FNC ou port, lever du soleil, déjeuner traditionnel...',
      whatsappCta: 'Écrire sur WhatsApp →',
      telegramCta: 'Écrire sur Telegram →',
      directHint: 'Anglais ou ukrainien · réponse personnelle d’Alex',
      stickyCta: 'Vérifier les dates · dès €350',
      messageIntro: 'Bonjour Alex ! Je suis intéressé(e) par une journée privée à Madère.',
      messageRoutePrefix: 'Itinéraire :',
      messageFormatPrefix: 'Formule :',
      messageGuestsPrefix: 'Groupe :',
      messageDatePrefix: 'Dates :',
      messageNotePrefix: 'Détails :',
      messageOutro: 'Peux-tu me donner tes disponibilités et tes conseils pour la journée ?',
    },
  },

  es: {
    navLabel: 'Guía Privado',
    seoTitle: 'Guía Privado en Madeira — Tours Personalizados y Dron 4K',
    seoDescription:
      'Guía privado y conductor en Madeira (Alex): excursiones privadas de 8 h desde €350 por vehículo o €450 con grabación en dron 4K. Recogida en hotel, aeropuerto FNC o puerto de cruceros de Funchal · 1–8 personas.',
    breadcrumbHome: 'Inicio',
    breadcrumbPage: 'Guía Privado',
    hero: {
      eyebrow: 'Madeira · Guía Privado, Conductor y Dron 4K',
      titleLead: 'Guía privado en Madeira — ',
      titleAccent: 'tours personalizados en el momento exacto',
      subtitle:
        'Rutas privadas por los mejores miradores de la isla sin multitudes ni prisas. Recogida en hotel, aeropuerto o puerto de cruceros (hasta 8 personas) con grabación opcional en dron 4K.',
      primaryCta: 'Consultar fechas →',
      secondaryCta: 'Ver rutas →',
      pauseLabel: 'Pausar vídeo de fondo',
      playLabel: 'Reproducir vídeo de fondo',
      imageAlt: 'Rayos de sol dorados sobre el océano Atlántico en Madeira',
      trustItems: [
        { value: 'desde €350 / €450', label: 'Por día completo (8 h) para todo el grupo — no por persona', href: '#pricing' },
        { value: 'Sitios de Instagram', label: 'Los miradores y ángulos más fotogénicos sin autobuses', href: '#routes' },
        { value: 'Grabación Dron 4K', label: 'Tomas aéreas suaves contigo + archivos mañana', href: '#reels' },
        { value: '1–8 personas', label: 'Hotel, aeropuerto o puerto · coche o minivan', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'Sobre el guía',
      titleLead: '¡Encantado! Soy ',
      titleAccent: 'Alex',
      paragraphs: [
        'Vivo en Madeira y adapto cada ruta al clima real y a la mejor luz en lugar de seguir guiones rígidos. Te esperan los mejores miradores sin multitudes, restaurantes locales auténticos y grabación cinematográfica en 4K con dron DJI Mini 4 Pro, siempre a tu ritmo.',
      ],
      mediaCaption: 'Alex · Guía Privado y Piloto 4K · Madeira',
      portraitAlt: 'Alex, guía privado y operador de dron en Madeira',
      whatsappCta: 'Escribir por WhatsApp →',
      telegramCta: 'Escribir por Telegram →',
    },
    routesSection: {
      eyebrow: 'Rutas por Madeira',
      titleLead: 'Rutas de autor por la isla — ',
      titleAccent: 'a tu ritmo',
      subtitle: 'Cada dirección es una base de 8 horas ajustada a la luz y el tiempo del día.',
      items: [
        { id: 'west', region: 'Oeste', duration: '8 h', recommended: 'Recomendado', title: 'Gran Ruta por el Oeste de Madeira', summary: 'Miradores oceánicos, bosque de Fanal, arena negra de Seixal y piscinas de Porto Moniz.', stops: ['Fanal', 'Seixal', 'Porto Moniz'], priceLabel: '€350 · €450 con dron', priceSub: 'día completo · privado', cta: 'Elegir ruta →', image: ROUTE_IMAGES.west, alt: 'Piscinas de Porto Moniz' },
        { id: 'east', region: 'Este', duration: '8 h', recommended: 'Recomendado', title: 'Este de Madeira: Picos y Cabo Volcánico', summary: 'Pico do Arieiro sobre las nubes, Ponta de São Lourenço y Porto da Cruz.', stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'], priceLabel: '€350 · €450 con dron', priceSub: 'día completo · privado', cta: 'Elegir ruta →', image: ROUTE_IMAGES.east, alt: 'Ponta de São Lourenço' },
        { id: 'mountains', region: 'Montañas · Amanecer', duration: '8 h', title: 'Amanecer Sobre las Nubes y Cumbres', summary: 'Salida temprana a Pico do Arieiro, puertos de montaña y paseo tranquilo a Balcões.', stops: ['Pico do Arieiro', 'Balcões', 'Cumbres'], priceLabel: '€350 · €450 con dron', priceSub: 'día completo · privado', cta: 'Elegir ruta →', image: ROUTE_IMAGES.mountains, alt: 'Pico do Arieiro' },
        { id: 'north', region: 'Norte', duration: '8 h', title: 'Costa Norte Salvaje: Acantilados y Cascadas', summary: 'Acantilados verdes de Seixal y São Vicente, cascadas costeras y miradores tranquilos.', stops: ['Seixal', 'São Vicente', 'Cascadas'], priceLabel: '€350 · €450 con dron', priceSub: 'día completo · privado', cta: 'Elegir ruta →', image: ROUTE_IMAGES.north, alt: 'Playa de Seixal' },
        { id: 'southwest', region: 'Suroeste', duration: '8 h', title: 'Suroeste Soleado y Atardecer', summary: 'Ponta do Sol, Cascada dos Anjos y luz cálida en los acantilados del oeste.', stops: ['Ponta do Sol', 'Cascada dos Anjos', 'Acantilados'], priceLabel: '€350 · €450 con dron', priceSub: 'día completo · privado', cta: 'Elegir ruta →', image: ROUTE_IMAGES.southwest, alt: 'Cascada dos Anjos' },
        { id: 'content-day', region: 'Contenido · Dron', duration: 'Flexible', title: 'Día de Contenido a Medida (Parejas, Creadores)', summary: 'Diseñado alrededor de la mejor luz: pedidas, love story o edición Reels/4K.', stops: ['Plan de luz', 'Dron 4K', 'Bruto + Edición'], priceLabel: 'A medida', priceSub: '1–8 personas · coche o minivan', cta: 'Hablar de la idea →', image: ROUTE_IMAGES.content, alt: 'Bosque de Fanal' },
      ],
      customBanner: {
        title: '¿Quieres diseñar tu propia ruta?',
        text: 'Cuéntame qué lugares sueñas ver o tus fechas y armo un día perfecto para ti.',
        primaryCta: 'Crear ruta con Alex →',
      },
    },
    reelsSection: {
      eyebrow: 'Showreel real',
      titleLead: 'Tomas reales de Madeira — ',
      titleAccent: 'llegando a tiempo',
      subtitle: 'El mismo lugar a las 07:00 y a las 13:00 es otro mundo. Vídeos reales grabados en la isla.',
      note: 'Todos los vídeos de arriba están grabados en Madeira — cero stock.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · SOBRE LAS NUBES', title: 'Amanecer sobre el mar de nubes', description: 'Elegimos mañanas de inversión limpia para vivir el amanecer en la cresta sin multitudes.', poster: REEL_MEDIA.pico.poster, videoSrc: REEL_MEDIA.pico.video, alt: 'Viajeros viendo el amanecer sobre el mar de nubes en Madeira' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · RAYOS EN LA NIEBLA', title: 'Bosque de Fanal en niebla soleada', description: 'Rayos de sol entre árboles centenarios antes de los autobuses.', poster: REEL_MEDIA.fanal.poster, videoSrc: REEL_MEDIA.fanal.video, alt: 'Bosque de Fanal' },
        { id: 'seixal', telemetry: '07:30 · COSTA NORTE · OLAS DORADAS', title: 'Arena negra de Seixal al alba', description: 'Reflejos dorados en la arena volcánica húmeda.', poster: REEL_MEDIA.seixal.poster, videoSrc: REEL_MEDIA.seixal.video, alt: 'Playa de Seixal' },
        { id: 'drone-run', telemetry: 'DJI MINI 4 PRO · FANAL · EN MOVIMIENTO', title: 'Vuelo suave con dron en Fanal', description: 'Toma aérea 4K real contigo en movimiento natural, sin poses forzadas.', poster: REEL_MEDIA.droneRun.poster, videoSrc: REEL_MEDIA.droneRun.video, alt: 'Grabación con dron DJI Mini 4 Pro en la pradera soleada de Fanal en Madeira' },
      ],
    },
    comfortSection: {
      eyebrow: 'Cómo transcurre tu día',
      titleLead: '6 pasos de un día redondo — ',
      titleAccent: 'de la recogida a tus clips 4K',
      subtitle: 'Carreteras de montaña, aparcamiento, restaurantes auténticos y dron corren por mi cuenta.',
      steps: [
        { num: '01', stage: 'INICIO', icon: 'pickup', title: 'Recogida donde llegues', text: 'Hotel, apartamento, aeropuerto FNC o puerto de cruceros de Funchal, con regreso incluido.' },
        { num: '02', stage: 'LUZ', icon: 'sun', title: 'Ruta según el microclima', text: 'Ajustamos el orden al sol y al viento para disfrutar siempre de cielos despejados.' },
        { num: '03', stage: 'LUGARES', icon: 'spots', title: 'Puntos fotogénicos y secretos', text: 'Miradores icónicos combinados con ángulos tranquilos donde no llegan los autobuses.' },
        { num: '04', stage: 'GASTRONOMÍA', icon: 'food', title: 'Restaurantes tradicionales', text: 'Comemos en los mejores sitios locales: espetada en laurel, pez espada negro y poncha fresca sin trampas turísticas.' },
        { num: '05', stage: 'DRON 4K', icon: 'drone', title: 'Grabación legal en movimiento', text: 'Vuelos seguros según ANAC/AAN con indicaciones fáciles y naturales.' },
        { num: '06', stage: 'ENTREGA', icon: 'files', title: 'Archivos listos mañana', text: 'Enlace en la nube con todas las fotos y vídeos 4K al día siguiente; edición de Reels opcional.' },
      ],
      fleetTitle: 'Transporte y equipo',
      showcase: [
        { id: 'nissan', tag: '1–4 PERS. · COCHE PROPIO', title: 'Nissan Qashqai e-Power', description: 'SUV híbrido silencioso con techo panorámico — suave y cómodo por las carreteras de montaña.', image: GEAR_IMAGES.nissan, alt: 'Nissan Qashqai e-Power blanco en Madeira' },
        { id: 'mercedes', tag: '5–8 PERS. · 9 PLAZAS', title: 'Mercedes-Benz Minivan', description: 'Para grupos grandes o familias organizo el alquiler de una minivan Mercedes de 9 plazas.', image: GEAR_IMAGES.mercedes, alt: 'Minivan Mercedes-Benz de 9 plazas en Madeira' },
        { id: 'drone', tag: '4K 60FPS · VERTICAL Y HORIZONTAL', title: 'DJI Mini 4 Pro', description: 'Dron compacto y silencioso con vertical nativo para Reels y vídeo 4K nítido sobre acantilados.', image: GEAR_IMAGES.drone, alt: 'Dron DJI Mini 4 Pro sobre acantilados de Madeira' },
      ],
    },
    pricingSection: {
      eyebrow: 'Precios y formatos',
      titleLead: 'Tarifas claras — ',
      titleAccent: 'para todo tu grupo',
      mathExplainer:
        'Precios fijos por día privado de 8 horas para todo el grupo (hasta 4 personas en mi coche), nunca por persona. Ejemplo para 4: €350 ÷ 4 = €87,50/persona; con dron 4K: €450 ÷ 4 = €112,50/persona. Almuerzo y tasas de senderos aparte.',
      transportNote: 'Para 5–8 personas alquilo una minivan Mercedes de 9 plazas y confirmo el total antes de reservar.',
      items: [
        { id: 'day-tour', name: 'Ruta en el Momento Exacto', durationTag: '8 horas · privado', price: 'desde €350', priceNote: 'todo el grupo · 1–4 personas', audience: 'Día completo por los mejores puntos fotogénicos a tu ritmo.', features: ['8 horas de tour 100% privado', 'Orden adaptado al sol y al clima', 'Recogida en hotel, aeropuerto o puerto', 'Almuerzo en restaurante tradicional local'], cta: 'Elegir fecha →', inquiryLabel: 'Ruta en el Momento Exacto (8h, desde €350)' },
        { id: 'drone-tour', badge: 'Recomendado', name: 'Ruta + Dron 4K', durationTag: '8 horas · brutos mañana', price: '€450', priceNote: 'todo el grupo · 1–4 personas', audience: 'Día completo + tomas aéreas 4K fluidas contigo en el centro.', features: ['Todo lo del formato de 8 horas', 'Grabación 4K con DJI Mini 4 Pro en zonas permitidas', 'Dirección natural sin poses incómodas', 'Todos los archivos enviados al día siguiente', 'Edición de Reels / 4K opcional'], cta: 'Elegir ruta + dron →', inquiryLabel: 'Ruta + Dron 4K (8h, €450)' },
        { id: 'custom', name: 'Solicitud a Medida', durationTag: 'Formato flexible', price: 'A medida', priceNote: '5–8 pers. · minivan · edición', audience: 'Grupos 5–8, pedidas, creadores o edición llave en mano.', features: ['Minivan Mercedes de 9 plazas para 5–8 personas', 'Sesiones de amanecer o varios días', 'Plan para parejas, vlog o marca', 'Color y montaje de Reels/4K'], cta: 'Hablar de la idea →', inquiryLabel: 'Solicitud a Medida' },
      ],
    },
    reviewsSection: {
      eyebrow: 'Reseñas de viajeros',
      titleLead: 'Mensajes reales ',
      titleAccent: 'después de las rutas',
      subtitle: 'Capturas reales de chats tras las excursiones por Madeira — nombres ocultados por privacidad.',
      note: 'Mensajes reales de viajeros en Telegram · nombres ocultados.',
      imageAltPrefix: 'Reseña de viajero tras una ruta privada por Madeira con Alex',
    },
    faqSection: {
      eyebrow: 'Preguntas frecuentes',
      titleLead: 'Dudas habituales ',
      titleAccent: 'antes del tour',
      items: [
        { q: '¿€350 o €450 es por persona o por todo el grupo?', a: 'Es por todo el grupo (hasta 4 personas) durante 8 horas, 100% privado incluso para 1–2 personas. Para 4 sale a €87,50/pers. o €112,50/pers. con dron.' },
        { q: '¿Recoges en el aeropuerto (FNC) o puerto de cruceros con maletas?', a: 'Sí, recogida en hoteles, aeropuerto FNC y puerto de cruceros de Funchal, ajustada a tu vuelo o barco.' },
        { q: '¿Qué pasa si hay viento fuerte o lluvia para el dron?', a: 'Los microclimas cambian cada 20 minutos: vamos hacia zonas tranquilas. Si no es seguro volar en toda la isla, reprogramamos o pasamos a €350 sin dron.' },
        { q: '¿Es legal volar dron en Madeira?', a: 'Sí, cumpliendo las normas portuguesas ANAC/AAN en zonas permitidas.' },
        { q: 'Nunca hemos posado — ¿se verá natural?', a: 'Sí: caminar, correr por el prado o mirar el mar queda espectacular desde el aire.' },
        { q: '¿Cómo funciona para 5–8 personas y qué se paga aparte?', a: 'Organizo el alquiler de una minivan Mercedes de 9 plazas con precio cerrado de antemano. Solo comidas en restaurantes y tasas oficiales de senderos van aparte.' },
      ],
    },
    booking: {
      eyebrow: 'Contacto directo con Alex',
      titleLead: 'Planeemos tu ruta ',
      titleAccent: 'por Madeira',
      subtitle: 'Elige ruta y formato para abrir un mensaje prellenado en WhatsApp o Telegram.',
      routeLabel: 'Ruta preferida',
      routeAny: 'Aún no lo sé — decidimos juntos',
      formatLabel: 'Formato',
      guestsLabel: 'Personas',
      guestsOptions: [
        { value: '1–2 personas (coche 5 plazas)', label: '1–2 personas (mi coche 5 plazas)' },
        { value: '3–4 personas (coche 5 plazas)', label: '3–4 personas (mi coche 5 plazas)' },
        { value: '5–8 personas (minivan 9 plazas)', label: '5–8 personas (alquiler minivan 9 plazas)' },
      ],
      dateLabel: 'Fechas aproximadas (opcional)',
      datePlaceholder: 'ej. 18–22 de mayo',
      noteLabel: 'Lugar de recogida y notas (opcional)',
      notePlaceholder: 'Hotel, aeropuerto FNC o puerto, amanecer, comida tradicional...',
      whatsappCta: 'Escribir por WhatsApp →',
      telegramCta: 'Escribir por Telegram →',
      directHint: 'Inglés o ucraniano · respuesta personal de Alex',
      stickyCta: 'Ver fechas · desde €350',
      messageIntro: '¡Hola Alex! Me interesa una ruta privada por Madeira.',
      messageRoutePrefix: 'Ruta:',
      messageFormatPrefix: 'Formato:',
      messageGuestsPrefix: 'Grupo:',
      messageDatePrefix: 'Fechas:',
      messageNotePrefix: 'Detalles:',
      messageOutro: '¿Puedes contarme disponibilidad y cómo organizar el día?',
    },
  },

  pl: {
    navLabel: 'Prywatny Przewodnik',
    seoTitle: 'Prywatny Przewodnik na Maderze — Wycieczki i Dron 4K',
    seoDescription:
      'Prywatny przewodnik i kierowca na Maderze (Alex): indywidualne wycieczki 8 godz. od €350 za auto lub €450 z filmowaniem dronem 4K. Odbiór z hotelu, lotniska FNC lub portu w Funchal · 1–8 osób.',
    breadcrumbHome: 'Start',
    breadcrumbPage: 'Prywatny Przewodnik',
    hero: {
      eyebrow: 'Madera · Prywatny Przewodnik, Kierowca i Dron 4K',
      titleLead: 'Prywatny przewodnik na Maderze — ',
      titleAccent: 'indywidualne trasy o właściwej porze',
      subtitle:
        'Autorskie trasy po najpiękniejszych punktach wyspy bez tłumów i pośpiechu. Odbiór z hotelu, lotniska lub portu wycieczkowego (do 8 osób) oraz opcjonalne ujęcia dronem 4K.',
      primaryCta: 'Sprawdź wolne terminy →',
      secondaryCta: 'Zobacz trasy →',
      pauseLabel: 'Wstrzymaj wideo w tle',
      playLabel: 'Odtwórz wideo w tle',
      imageAlt: 'Złote promienie słońca nad Oceanem Atlantyckim na Maderze',
      trustItems: [
        { value: 'od €350 / €450', label: 'Za cały dzień (8 godz.) dla grupy — nie od osoby', href: '#pricing' },
        { value: 'Instagramowe miejsca', label: 'Najpiękniejsze punkty i kadry bez autokarów', href: '#routes' },
        { value: 'Filmowanie 4K dronem', label: 'Płynne ujęcia z powietrza + surowe pliki jutro', href: '#reels' },
        { value: '1–8 osób', label: 'Odbiór z hotelu, lotniska lub portu · auto lub minivan', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'O przewodniku',
      titleLead: 'Miło mi Was poznać! Jestem ',
      titleAccent: 'Alex',
      paragraphs: [
        'Mieszkam na Maderze i dopasowuję każdą trasę do realnej pogody oraz najlepszego światła zamiast sztywnych schematów. Czekają najlepsze punkty widokowe bez tłumów, autentyczne lokalne restauracje i opcjonalne filmowanie 4K dronem DJI Mini 4 Pro — w Twoim tempie.',
      ],
      mediaCaption: 'Alex · Prywatny Przewodnik i Pilot 4K · Madera',
      portraitAlt: 'Alex, prywatny przewodnik i operator drona na Maderze',
      whatsappCta: 'Napisz na WhatsApp →',
      telegramCta: 'Napisz na Telegram →',
    },
    routesSection: {
      eyebrow: 'Trasy po Maderze',
      titleLead: 'Autorskie trasy po wyspie — ',
      titleAccent: 'w Waszym tempie',
      subtitle: 'Każdy kierunek to 8-godzinna baza dopasowywana do pogody i światła.',
      items: [
        { id: 'west', region: 'Zachód', duration: '8 godz.', recommended: 'Polecam', title: 'Wielka Podróż po Zachodniej Maderze', summary: 'Klify nad oceanem, las Fanal w mgle, czarny piasek Seixal i baseny Porto Moniz.', stops: ['Fanal', 'Seixal', 'Porto Moniz'], priceLabel: '€350 · €450 z dronem', priceSub: 'cały dzień · prywatnie', cta: 'Wybierz trasę →', image: ROUTE_IMAGES.west, alt: 'Baseny Porto Moniz' },
        { id: 'east', region: 'Wschód', duration: '8 godz.', recommended: 'Polecam', title: 'Wschód Madery: Szczyty i Półwysep', summary: 'Pico do Arieiro ponad chmurami, Ponta de São Lourenço i Porto da Cruz.', stops: ['Pico do Arieiro', 'São Lourenço', 'Porto da Cruz'], priceLabel: '€350 · €450 z dronem', priceSub: 'cały dzień · prywatnie', cta: 'Wybierz trasę →', image: ROUTE_IMAGES.east, alt: 'Ponta de São Lourenço' },
        { id: 'mountains', region: 'Góry · Wschód słońca', duration: '8 godz.', title: 'Wschód Słońca Ponad Chmurami', summary: 'Poranny wyjazd na Pico do Arieiro, górskie przełęcze i spacer na Balcões.', stops: ['Pico do Arieiro', 'Balcões', 'Przełęcze'], priceLabel: '€350 · €450 z dronem', priceSub: 'cały dzień · prywatnie', cta: 'Wybierz trasę →', image: ROUTE_IMAGES.mountains, alt: 'Pico do Arieiro' },
        { id: 'north', region: 'Północ', duration: '8 godz.', title: 'Dzika Północ: Klify i Wodospady', summary: 'Zielone klify Seixal i São Vicente, wodospady i spokojne punkty widokowe.', stops: ['Seixal', 'São Vicente', 'Wodospady'], priceLabel: '€350 · €450 z dronem', priceSub: 'cały dzień · prywatnie', cta: 'Wybierz trasę →', image: ROUTE_IMAGES.north, alt: 'Plaża Seixal' },
        { id: 'southwest', region: 'Południowy zachód', duration: '8 godz.', title: 'Słoneczny Południowy Zachód i Zachód Słońca', summary: 'Ponta do Sol, wodospad Anjos i ciepłe światło nad zachodnimi klifami.', stops: ['Ponta do Sol', 'Wodospad Anjos', 'Klify'], priceLabel: '€350 · €450 z dronem', priceSub: 'cały dzień · prywatnie', cta: 'Wybierz trasę →', image: ROUTE_IMAGES.southwest, alt: 'Wodospad Anjos' },
        { id: 'content-day', region: 'Content · Dron', duration: 'Elastycznie', title: 'Indywidualny Dzień Contentowy (Pary, Twórcy)', summary: 'Plan pod najlepsze światło: zaręczyny, love story lub montaż Reels/4K.', stops: ['Plan światła', 'Dron 4K', 'Surowe + Montaż'], priceLabel: 'Wycena indywidualna', priceSub: '1–8 osób · auto lub minivan', cta: 'Omów pomysł →', image: ROUTE_IMAGES.content, alt: 'Las Fanal' },
      ],
      customBanner: {
        title: 'Chcesz ułożyć własną trasę?',
        text: 'Napisz, jakie miejsca marzysz zobaczyć lub podaj termin — złożę idealny dzień.',
        primaryCta: 'Ułóż trasę z Alexem →',
      },
    },
    reelsSection: {
      eyebrow: 'Prawdziwy showreel',
      titleLead: 'Prawdziwe ujęcia z Madery — ',
      titleAccent: 'gdy trafiasz w moment',
      subtitle: 'To samo miejsce o 07:00 i 13:00 to dwa różne światy. Realne klipy nagrane na wyspie.',
      note: 'Wszystkie powyższe ujęcia zostały nagrane na Maderze — bez stocków.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · PONAD CHMURAMI', title: 'Wschód słońca ponad morzem chmur', description: 'Wybieramy poranki z czystą inwersją chmur na spokojny wschód na grani bez tłumów.', poster: REEL_MEDIA.pico.poster, videoSrc: REEL_MEDIA.pico.video, alt: 'Podróżnicy oglądający wschód słońca ponad chmurami na Maderze' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · PROMIENIE WE MGLE', title: 'Las Fanal w słonecznej mgle', description: 'Promienie słońca między starymi drzewami przed autokarami.', poster: REEL_MEDIA.fanal.poster, videoSrc: REEL_MEDIA.fanal.video, alt: 'Las Fanal' },
        { id: 'seixal', telemetry: '07:30 · PÓŁNOC · ZŁOTE FALE', title: 'Czarny piasek Seixal o świcie', description: 'Złote odbicia słońca na mokrym piasku wulkanicznym.', poster: REEL_MEDIA.seixal.poster, videoSrc: REEL_MEDIA.seixal.video, alt: 'Plaża Seixal' },
        { id: 'drone-run', telemetry: 'DJI MINI 4 PRO · FANAL · W RUCHU', title: 'Płynne ujęcie z drona na polanie Fanal', description: 'Prawdziwy przelot 4K z wami w naturalnym ruchu — bez sztywnego pozowania.', poster: REEL_MEDIA.droneRun.poster, videoSrc: REEL_MEDIA.droneRun.video, alt: 'Ujęcie z drona DJI Mini 4 Pro na słonecznej polanie Fanal na Maderze' },
      ],
    },
    comfortSection: {
      eyebrow: 'Jak wygląda Wasz dzień',
      titleLead: '6 kroków idealnego dnia — ',
      titleAccent: 'od odbioru po ujęcia 4K',
      subtitle: 'Górskie drogi, parkowanie, lokalne restauracje i obsługa drona są po mojej stronie.',
      steps: [
        { num: '01', stage: 'START', icon: 'pickup', title: 'Odbiór z dowolnego miejsca', text: 'Hotel, apartament, lotnisko FNC lub port wycieczkowy w Funchal — z powrotem.' },
        { num: '02', stage: 'ŚWIATŁO', icon: 'sun', title: 'Trasa pod mikroklimat', text: 'Dobieram kolejność punktów pod realne słońce i pogodę, by łapać czyste widoki.' },
        { num: '03', stage: 'MIEJSCA', icon: 'spots', title: 'Instagramowe i ciche punkty', text: 'Kultowe widoki połączone ze spokojnymi kadrami, gdzie nie docierają autokary.' },
        { num: '04', stage: 'KUCHNIA', icon: 'food', title: 'Tradycyjne restauracje', text: 'Jemy w sprawdzonych lokalnych knajpach: espetada na laurze, pałasz czarny i świeża poncha bez pułapek turystycznych.' },
        { num: '05', stage: 'DRON 4K', icon: 'drone', title: 'Legalne ujęcia w ruchu', text: 'Loty zgodnie z przepisami ANAC/AAN i proste wskazówki bez sztucznego pozowania.' },
        { num: '06', stage: 'EFEKT', icon: 'files', title: 'Surowe pliki już jutro', text: 'Link w chmurze ze wszystkimi zdjęciami i wideo 4K następnego dnia; montaż Reels opcjonalnie.' },
      ],
      fleetTitle: 'Transport i sprzęt',
      showcase: [
        { id: 'nissan', tag: '1–4 OSÓB · WŁASNE AUTO', title: 'Nissan Qashqai e-Power', description: 'Cichy hybrydowy SUV z panoramicznym dachem — płynna i wygodna jazda po górskich serpentynach.', image: GEAR_IMAGES.nissan, alt: 'Biały Nissan Qashqai e-Power na Maderze' },
        { id: 'mercedes', tag: '5–8 OSÓB · 9 MIEJSC', title: 'Mercedes-Benz Minivan', description: 'Dla większej grupy lub dwóch rodzin organizuję wynajem 9-osobowego minivana Mercedesa.', image: GEAR_IMAGES.mercedes, alt: 'Biały 9-osobowy minivan Mercedes-Benz na Maderze' },
        { id: 'drone', tag: '4K 60FPS · PION I POZIOM', title: 'DJI Mini 4 Pro', description: 'Kompaktowy, cichy dron z natywnym pionem pod Reels i ostrym obrazem 4K nad klifami.', image: GEAR_IMAGES.drone, alt: 'Dron DJI Mini 4 Pro nad klifami Madery' },
      ],
    },
    pricingSection: {
      eyebrow: 'Cennik i formaty',
      titleLead: 'Przejrzyste ceny — ',
      titleAccent: 'za całą grupę',
      mathExplainer:
        'Ceny dotyczą całego 8-godzinnego dnia dla całej grupy (do 4 osób w moim aucie) — nie od osoby. Przykład dla 4 osób: €350 ÷ 4 = €87,50/os.; z dronem 4K: €450 ÷ 4 = €112,50/os. Obiad i opłaty za szlaki osobno.',
      transportNote: 'Dla 5–8 osób organizuję wynajem 9-osobowego minivana Mercedesa i podaję pełną kwotę przed rezerwacją.',
      items: [
        { id: 'day-tour', name: 'Trasa w Najlepszym Czasie', durationTag: '8 godzin · prywatnie', price: 'od €350', priceNote: 'cała grupa · 1–4 osoby', audience: 'Cały prywatny dzień w najpiękniejszych punktach w Waszym tempie.', features: ['8 godzin 100% prywatnej trasy', 'Kolejność dopasowana do słońca i pogody', 'Odbiór z hotelu, lotniska lub portu', 'Obiad w tradycyjnej maderskiej restauracji'], cta: 'Wybierz termin →', inquiryLabel: 'Trasa w Najlepszym Czasie (8h, od €350)' },
        { id: 'drone-tour', badge: 'Polecam', name: 'Trasa + Dron 4K', durationTag: '8 godzin · surowe pliki jutro', price: '€450', priceNote: 'cała grupa · 1–4 osoby', audience: 'Cały dzień + płynne ujęcia 4K z drona z Wami w kadrze.', features: ['Wszystko z pakietu 8 godzin', 'Filmowanie 4K DJI Mini 4 Pro w dozwolonych miejscach', 'Naturalny ruch bez sztywnego pozowania', 'Wszystkie surowe pliki następnego dnia', 'Montaż Reels / 4K na życzenie'], cta: 'Wybierz trasę + drona →', inquiryLabel: 'Trasa + Dron 4K (8h, €450)' },
        { id: 'custom', name: 'Zapytanie Indywidualne', durationTag: 'Elastyczny format', price: 'Wycena', priceNote: '5–8 osób · minivan · montaż', audience: 'Grupy 5–8 osób, zaręczyny, twórcy lub gotowy montaż.', features: ['Minivan Mercedes 9-osobowy dla 5–8 osób', 'Sesje wschodu/zachodu lub kilka dni', 'Plan dla par, vloga lub marki', 'Kolor i montaż Reels/4K'], cta: 'Omów zapytanie →', inquiryLabel: 'Zapytanie Indywidualne' },
      ],
    },
    reviewsSection: {
      eyebrow: 'Opinie gości',
      titleLead: 'Prawdziwe wiadomości ',
      titleAccent: 'po wycieczkach',
      subtitle: 'Autentyczne zrzuty ekranu z czatów po wyjazdach po Maderze — imiona ukryto dla prywatności.',
      note: 'Prawdziwe wiadomości gości z Telegrama · imiona ukryte.',
      imageAltPrefix: 'Opinia gościa po prywatnej wycieczce po Maderze z Alexem',
    },
    faqSection: {
      eyebrow: 'FAQ',
      titleLead: 'Najczęstsze pytania ',
      titleAccent: 'przed wyjazdem',
      items: [
        { q: '€350 lub €450 to cena od osoby czy za całą grupę?', a: 'Za całą grupę (do 4 osób) za 8 godzin, w 100% prywatnie nawet dla 1–2 osób. Przy 4 osobach to €87,50/os. lub €112,50/os. z dronem.' },
        { q: 'Czy odbieracie z lotniska (FNC) lub portu wycieczkowego z bagażem?', a: 'Tak, odbieram z hoteli, lotniska FNC i portu w Funchal, dopasowując godziny do lotu lub statku.' },
        { q: 'Co jeśli silny wiatr lub deszcz uniemożliwi lot dronem?', a: 'Mikroklimat zmienia się co 20 minut — jedziemy w spokojniejszą część wyspy. Gdy wiatr uniemożliwi lot wszędzie, przekładamy lub zmieniamy na €350 bez drona.' },
        { q: 'Czy latanie dronem na Maderze jest legalne?', a: 'Tak, zgodnie z portugalskimi zasadami ANAC/AAN w dozwolonych strefach.' },
        { q: 'Nigdy nie pozowaliśmy — czy wyjdzie naturalnie?', a: 'Tak! Z drona najlepiej wygląda prosty ruch: spacer, bieg po polanie lub podziwianie oceanu.' },
        { q: 'Jak wygląda wyjazd dla 5–8 osób i co jest płatne osobno?', a: 'Wynajmuję 9-osobowego minivana Mercedesa z pełną wyceną z góry. Osobno płatne są tylko posiłki w restauracjach i oficjalne opłaty za szlaki.' },
      ],
    },
    booking: {
      eyebrow: 'Bezpośredni kontakt z Alexem',
      titleLead: 'Zaplanujmy Waszą trasę ',
      titleAccent: 'po Maderze',
      subtitle: 'Wybierz trasę i format, aby otworzyć gotową wiadomość na WhatsApp lub Telegram.',
      routeLabel: 'Wybrana trasa',
      routeAny: 'Jeszcze nie wiem — wybierzemy razem',
      formatLabel: 'Format',
      guestsLabel: 'Liczba osób',
      guestsOptions: [
        { value: '1–2 osoby (auto 5-osobowe)', label: '1–2 osoby (moje auto 5-osobowe)' },
        { value: '3–4 osoby (auto 5-osobowe)', label: '3–4 osoby (moje auto 5-osobowe)' },
        { value: '5–8 osób (minivan 9-osobowy)', label: '5–8 osób (wynajem minivana 9-os.)' },
      ],
      dateLabel: 'Orientacyjne daty (opcjonalnie)',
      datePlaceholder: 'np. 18–22 maja',
      noteLabel: 'Miejsce odbioru i uwagi (opcjonalnie)',
      notePlaceholder: 'Hotel, lotnisko FNC lub port, wschód słońca, tradycyjny obiad...',
      whatsappCta: 'Napisz na WhatsApp →',
      telegramCta: 'Napisz na Telegram →',
      directHint: 'Angielski lub ukraiński · osobista odpowiedź Alexa',
      stickyCta: 'Sprawdź terminy · od €350',
      messageIntro: 'Cześć Alex! Interesuje mnie prywatna wycieczka po Maderze.',
      messageRoutePrefix: 'Trasa:',
      messageFormatPrefix: 'Format:',
      messageGuestsPrefix: 'Grupa:',
      messageDatePrefix: 'Daty:',
      messageNotePrefix: 'Szczegóły:',
      messageOutro: 'Czy możesz podać wolne terminy i propozycję dnia?',
    },
  },

  ru: {
    navLabel: 'Частный гид',
    seoTitle: 'Частный гид на Мадейре — индивидуальные экскурсии и дрон 4K',
    seoDescription:
      'Русскоязычный частный гид на Мадейре (Алекс): индивидуальные экскурсии на машине или минивэне 8 ч от €350 за авто, со съемкой на 4K-дрон — €450. Встреча в отеле, аэропорту FNC или круизном порту Фуншала · 1–8 гостей.',
    breadcrumbHome: 'Главная',
    breadcrumbPage: 'Частный гид',
    hero: {
      eyebrow: 'Мадейра · Русскоязычный частный гид, авто-туры и 4K-дрон',
      titleLead: 'Частный гид на Мадейре — ',
      titleAccent: 'индивидуальные экскурсии в идеальный свет',
      subtitle:
        'Индивидуальные маршруты по самым красивым точкам острова без толп и спешки. Забираю из отеля, аэропорта FNC или круизного порта Фуншала (1–8 гостей), подбираю маршрут под реальную погоду и по желанию снимаю вас на 4K-дрон.',
      primaryCta: 'Проверить свободные даты →',
      secondaryCta: 'Смотреть маршруты →',
      pauseLabel: 'Пауза фонового видео',
      playLabel: 'Воспроизвести фоновое видео',
      imageAlt: 'Солнечные лучи над Атлантическим океаном на Мадейре',
      trustItems: [
        { value: 'от €350 / €450', label: 'За весь день (8 ч) и всю компанию, а не с человека', href: '#pricing' },
        { value: 'Топовые локации', label: 'Лучшие смотровые, дикие утесы и ракурсы без автобусов', href: '#routes' },
        { value: 'Съемка 4K дроном', label: 'Плавная аэросъемка вас в локациях + исходники завтра', href: '#reels' },
        { value: '1–8 гостей', label: 'Встреча в отеле, аэропорту или порту · авто или минивэн', href: '#comfort' },
      ],
    },
    about: {
      eyebrow: 'О гиде',
      titleLead: 'Рад знакомству! Я — ',
      titleAccent: 'Алекс',
      paragraphs: [
        'Я живу на Мадейре и выстраиваю порядок локаций под реальную погоду по живым вебкамерам и свет, а не по шаблону. Показываю остров в вашем темпе — лучшие точки без туристических автобусов, проверенные местные рестораны и по желанию кинематографичную 4K-съемку на дрон DJI Mini 4 Pro.',
      ],
      mediaCaption: 'Алекс · русскоязычный частный гид и 4K-пилот · Мадейра',
      portraitAlt: 'Алекс — русскоязычный частный гид и оператор дрона на Мадейре',
      whatsappCta: 'Написать в WhatsApp →',
      telegramCta: 'Написать в Telegram →',
    },
    routesSection: {
      eyebrow: 'Направления и маршруты',
      titleLead: 'Авторские экскурсии по Мадейре — ',
      titleAccent: 'в вашем темпе',
      subtitle:
        'Каждое направление — основа на 8 часов. Перед выездом адаптируем порядок точек под реальную погоду и свет, чтобы вы увидели максимум без толп.',
      items: [
        {
          id: 'west',
          region: 'Запад',
          duration: '8 ч',
          recommended: 'Рекомендую',
          title: 'Большое путешествие по Западной Мадейре',
          summary: 'Смотровые над океаном, мистический лавровый лес Фанал в правильном тумане, черный пляж Сейшал и лавовые бассейны Порту-Мониш.',
          stops: ['Фанал', 'Сейшал', 'Порту-Мониш'],
          priceLabel: '€350 · €450 с дроном',
          priceSub: 'за весь день · индивидуально',
          cta: 'Выбрать маршрут →',
          image: ROUTE_IMAGES.west,
          alt: 'Природные лавовые бассейны Порту-Мониш на западе Мадейры',
        },
        {
          id: 'east',
          region: 'Восток',
          duration: '8 ч',
          recommended: 'Рекомендую',
          title: 'Восток Мадейры: вершины и вулканический мыс',
          summary: 'Пику-ду-Ариейру над облаками, драматичные утесы Понта-де-Сан-Лоренсу, смотровые северо-востока и Порту-да-Круш.',
          stops: ['Пику-ду-Ариейру', 'Сан-Лоренсу', 'Порту-да-Круш'],
          priceLabel: '€350 · €450 с дроном',
          priceSub: 'за весь день · индивидуально',
          cta: 'Выбрать маршрут →',
          image: ROUTE_IMAGES.east,
          alt: 'Полуостров Понта-де-Сан-Лоренсу на востоке Мадейры',
        },
        {
          id: 'mountains',
          region: 'Горы · Рассвет',
          duration: '8 ч',
          title: 'Рассвет над облаками и горные хребты',
          summary: 'Ранний выезд на Пику-ду-Ариейру под чистую инверсию облаков, высокогорные смотровые и спокойная прогулка к Балкоеш.',
          stops: ['Пику-ду-Ариейру', 'Балкоеш', 'Горные перевалы'],
          priceLabel: '€350 · €450 с дроном',
          priceSub: 'за весь день · индивидуально',
          cta: 'Выбрать маршрут →',
          image: ROUTE_IMAGES.mountains,
          alt: 'Горный хребет Пику-ду-Ариейру над облаками',
        },
        {
          id: 'north',
          region: 'Север',
          duration: '8 ч',
          title: 'Дикий север: утесы, океан и водопады',
          summary: 'Зеленые обрывы Сейшала и Сан-Висенте, прибрежные водопады и панорамные площадки без перегруженных остановок.',
          stops: ['Сейшал', 'Сан-Висенте', 'Водопады севера'],
          priceLabel: '€350 · €450 с дроном',
          priceSub: 'за весь день · индивидуально',
          cta: 'Выбрать маршрут →',
          image: ROUTE_IMAGES.north,
          alt: 'Черный пляж Сейшал и зеленые скалы севера Мадейры',
        },
        {
          id: 'southwest',
          region: 'Юго-запад',
          duration: '8 ч',
          title: 'Солнечный юго-запад и закат над океаном',
          summary: 'Понта-ду-Сол, водопад Анжуш, спокойное побережье и теплый вечерний свет на западных утесах острова.',
          stops: ['Понта-ду-Сол', 'Водопад Анжуш', 'Западные скалы'],
          priceLabel: '€350 · €450 с дроном',
          priceSub: 'за весь день · индивидуально',
          cta: 'Выбрать маршрут →',
          image: ROUTE_IMAGES.southwest,
          alt: 'Водопад Анжуш на южном побережье Мадейры',
        },
        {
          id: 'content-day',
          region: 'Фото · Дрон',
          duration: 'Гибко',
          title: 'Индивидуальный фото- и контент-день (пары, блог)',
          summary: 'Строим день исключительно под лучший свет и ваши идеи: предложение руки, love story, видео для блога или монтаж Reels/4K.',
          stops: ['Сценарий под свет', 'Дрон 4K', 'Исходники + монтаж'],
          priceLabel: 'По запросу',
          priceSub: '1–8 гостей · авто или минивэн',
          cta: 'Обсудить идею →',
          image: ROUTE_IMAGES.content,
          alt: 'Лавровый лес Фанал в мягком свете на Мадейре',
        },
      ],
      customBanner: {
        title: 'Хотите свой собственный маршрут по Мадейре?',
        text: 'Напишите мне точки, которые мечтаете увидеть, или просто ваши даты — я соберу реалистичный и комфортный день под свет и погоду.',
        primaryCta: 'Собрать маршрут с Алексом →',
      },
    },
    reelsSection: {
      eyebrow: 'Живой шоурил',
      titleLead: 'Кадры, снятые на Мадейре — ',
      titleAccent: 'когда приезжаешь вовремя',
      subtitle:
        'Одно и то же место в 07:00 и в 13:00 — это две разные планеты. Ниже реальные видео с острова: рассвет над облаками, лучи в Фанале, золотые волны Сейшала и 4K-дрон в движении.',
      note: 'Все видео выше сняты на Мадейре — ни одного стокового кадра.',
      spots: [
        {
          id: 'pico',
          telemetry: '06:40 · 1771 М · НАД ОБЛАКАМИ',
          title: 'Рассвет над морем облаков',
          description: 'Подбираем утро с чистой инверсией облаков, чтобы встретить рассвет на горном хребте без толп.',
          poster: REEL_MEDIA.pico.poster,
          videoSrc: REEL_MEDIA.pico.video,
          alt: 'Люди встречают рассвет над морем облаков на Пику-ду-Ариейру на Мадейре',
        },
        {
          id: 'fanal',
          telemetry: '09:15 · 1145 М · ЛУЧИ В ТУМАНЕ',
          title: 'Лавровый лес Фанал в живой дымке',
          description: 'Ловим окно с туманом и лучами солнца сквозь вековые деревья, пока парковка еще свободна.',
          poster: REEL_MEDIA.fanal.poster,
          videoSrc: REEL_MEDIA.fanal.video,
          alt: 'Древний лавровый лес Фанал в солнечном тумане на Мадейре',
        },
        {
          id: 'seixal',
          telemetry: '07:30 · СЕВЕР · ЗОЛОТЫЕ ВОЛНЫ',
          title: 'Черный песок Сейшала на рассвете',
          description: 'Золотое отражение солнца на мокром вулканическом песке и мягкие волны Атлантики.',
          poster: REEL_MEDIA.seixal.poster,
          videoSrc: REEL_MEDIA.seixal.video,
          alt: 'Золотой рассвет на черном пляже Сейшал на Мадейре',
        },
        {
          id: 'drone-run',
          telemetry: 'DJI MINI 4 PRO · ФАНАЛ · ВЫ В ДВИЖЕНИИ',
          title: 'Живой пролет дрона над поляной Фанал',
          description: 'Плавный 4K-пролет с вами в центре кадра: легкое естественное движение без неловкого позирования.',
          poster: REEL_MEDIA.droneRun.poster,
          videoSrc: REEL_MEDIA.droneRun.video,
          alt: 'Аэросъемка с дрона DJI Mini 4 Pro на солнечной поляне Фанал на Мадейре',
        },
      ],
    },
    comfortSection: {
      eyebrow: 'Как проходит ваш день',
      titleLead: '6 шагов идеального дня — ',
      titleAccent: 'от встречи до готовых кадров',
      subtitle:
        'Горные серпантины, поиск парковок, выбор аутентичного ресторана и съемку я беру на себя — вы просто наслаждаетесь Мадейрой.',
      steps: [
        {
          num: '01',
          stage: 'СТАРТ',
          icon: 'pickup',
          title: 'Встреча в любой точке',
          text: 'Забираю вас из отеля, апартаментов, аэропорта FNC или круизного порта Фуншала и привожу обратно.',
        },
        {
          num: '02',
          stage: 'СВЕТ',
          icon: 'sun',
          title: 'Маршрут под микроклимат',
          text: 'Выбираю порядок остановок по реальной погоде и вебкамерам, чтобы ехать туда, где сейчас ясно и комфортно.',
        },
        {
          num: '03',
          stage: 'ЛОКАЦИИ',
          icon: 'spots',
          title: 'Инстаграмные и тихие точки',
          text: 'Сочетаем культовые смотровые с малоизвестными ракурсами, куда не доезжают большие автобусы.',
        },
        {
          num: '04',
          stage: 'ГАСТРОНОМИЯ',
          icon: 'food',
          title: 'Традиционные рестораны острова',
          text: 'Обедаем в лучших аутентичных местах без туристических ловушек: эшпетада на лавровых ветках, рыба-сабля, свежая понша.',
        },
        {
          num: '05',
          stage: 'ДРОН 4K',
          icon: 'drone',
          title: 'Легальная аэросъемка в движении',
          text: 'Летаю по правилам ANAC/AAN и подсказываю простые естественные движения, которые с высоты выглядят как кино.',
        },
        {
          num: '06',
          stage: 'РЕЗУЛЬТАТ',
          icon: 'files',
          title: 'Исходники уже на следующий день',
          text: 'Присылаю удобную ссылку на все фото и видео завтра; по желанию дополнительно монтируем Reels или 4K.',
        },
      ],
      fleetTitle: 'Транспорт и техника',
      showcase: [
        {
          id: 'nissan',
          tag: '1–4 ГОСТЯ · ЛИЧНОЕ АВТО',
          title: 'Nissan Qashqai e-Power',
          description: 'Тихий современный кроссовер с панорамной крышей — мягкий ход на горных серпантинах и достаточно пространства для вашей компании.',
          image: GEAR_IMAGES.nissan,
          alt: 'Белый Nissan Qashqai e-Power для индивидуальных экскурсий по Мадейре',
        },
        {
          id: 'mercedes',
          tag: '5–8 ГОСТЕЙ · 9 МЕСТ',
          title: 'Mercedes-Benz Minivan',
          description: 'Для большой компании или двух семей организую просторный 9-местный Mercedes-Benz на день маршрута.',
          image: GEAR_IMAGES.mercedes,
          alt: 'Белый 9-местный минивэн Mercedes-Benz на Мадейре',
        },
        {
          id: 'drone',
          tag: '4K 60FPS · ВЕРТИКАЛЬ И ГОРИЗОНТАЛЬ',
          title: 'DJI Mini 4 Pro',
          description: 'Компактный и тихий дрон с нативной вертикальной съемкой для Reels и четким 4K-видео над утесами и облаками.',
          image: GEAR_IMAGES.drone,
          alt: 'Дрон DJI Mini 4 Pro в полете над скалами Мадейры',
        },
      ],
    },
    pricingSection: {
      eyebrow: 'Стоимость и форматы',
      titleLead: 'Прозрачные цены — ',
      titleAccent: 'за всю компанию',
      mathExplainer:
        'Стоимость указана за весь 8-часовой день и всю вашу компанию (до 4 гостей в моем авто), а не с человека. Пример для 4 гостей: €350 ÷ 4 = €87.50 с человека; с дрон-съемкой: €450 ÷ 4 = €112.50 с человека. Обед и платные входы/сборы троп оплачиваются отдельно.',
      transportNote:
        'Для компании от 5 до 8 гостей организую аренду 9-местного минивэна Mercedes-Benz на день поездки — полную сумму согласовываем заранее.',
      items: [
        {
          id: 'day-tour',
          name: 'Маршрут в идеальное время',
          durationTag: '8 часов · индивидуально',
          price: 'от €350',
          priceNote: 'за всю компанию · 1–4 гостя в моем авто',
          audience: 'Полный день по самым красивым локациям острова в вашем темпе.',
          features: [
            '8 часов индивидуальной экскурсии без посторонних',
            'Гибкий порядок локаций под солнце и погоду',
            'Встреча в отеле, аэропорту или порту и возвращение обратно',
            'Обед в проверенном традиционном ресторане Мадейры',
          ],
          cta: 'Выбрать дату →',
          inquiryLabel: 'Маршрут в идеальное время (8 ч, от €350)',
        },
        {
          id: 'drone-tour',
          badge: 'Рекомендую',
          name: 'Маршрут + 4K съемка с дрона',
          durationTag: '8 часов · исходники завтра',
          price: '€450',
          priceNote: 'за всю компанию · 1–4 гостя в моем авто',
          audience: 'Полный день по острову + плавная 4K-аэросъемка вас с дрона в топовых локациях.',
          features: [
            'Все из формата «Маршрут в идеальное время» (8 ч)',
            '4K аэросъемка вас на DJI Mini 4 Pro в видовых точках',
            'Подсказки по естественному движению без скованного позирования',
            'Все исходные фото и видео передаю уже на следующий день',
            'Монтаж готовых Reels / 4K-ролика — по договоренности',
          ],
          cta: 'Выбрать тур с дроном →',
          inquiryLabel: 'Маршрут + 4K съемка с дрона (8 ч, €450)',
        },
        {
          id: 'custom',
          name: 'Индивидуальный запрос',
          durationTag: 'Гибкий формат',
          price: 'По запросу',
          priceNote: '5–8 гостей · минивэн · спецсъемка · монтаж',
          audience: 'Компании 5–8 человек, предложение руки, рассветы, съемка для блога или монтаж под ключ.',
          features: [
            'Аренда 9-местного минивэна Mercedes для 5–8 гостей',
            'Отдельный выезд на рассвет/закат или несколько дней',
            'Сценарий под love story, блог или личный бренд',
            'Цветокоррекция и монтаж вертикальных Reels и 4K-видео',
          ],
          cta: 'Обсудить запрос →',
          inquiryLabel: 'Индивидуальный запрос',
        },
      ],
    },
    reviewsSection: {
      eyebrow: 'Отзывы гостей',
      titleLead: 'Живые сообщения ',
      titleAccent: 'после поездок',
      subtitle: 'Скриншоты реальных сообщений из чатов после маршрутов по Мадейре — имена гостей скрыты для приватности.',
      note: 'Реальные отзывы гостей из Telegram · имена скрыты.',
      imageAltPrefix: 'Отзыв гостя после поездки по Мадейре с гидом Алексом',
    },
    faqSection: {
      eyebrow: 'Вопросы и ответы',
      titleLead: 'Что чаще всего спрашивают ',
      titleAccent: 'перед поездкой',
      items: [
        {
          q: '€350 или €450 — это цена с человека или за всю компанию? Подсадят ли других туристов?',
          a: 'Это цена за весь 8-часовой день и всю вашу компанию (до 4 гостей в моем авто). Поездка на 100% приватная — даже если вы едете вдвоем или один, посторонних в машине не будет. Для 4 гостей это €87.50 с человека без дрона или €112.50 с 4K-дроном.',
        },
        {
          q: 'Можете ли встретить в аэропорту (FNC) или круизном порту Фуншала с чемоданами?',
          a: 'Да, без проблем. Забираю из отеля, апартаментов, аэропорта FNC или круизного терминала в Фуншале и подстраиваю расписание точно под ваш рейс или посадку на лайнер.',
        },
        {
          q: 'Что делаем, если в день поездки сильный ветер или дождь и дрон не сможет летать?',
          a: 'На Мадейре микроклимат меняется каждые 20 минут езды — мы просто корректируем маршрут в сторону спокойного солнечного побережья. Если ветер сделает полеты небезопасными по всему острову, переносим дату или переходим на формат €350 без дрона.',
        },
        {
          q: 'Легально ли летать дроном на Мадейре?',
          a: 'Да, при соблюдении правил Португалии (ANAC/AAN) и ограничений возле аэропорта и заповедников. Я знаю все разрешенные и безопасные точки.',
        },
        {
          q: 'Мы никогда не позировали на камеру — будет ли видео выглядеть естественно?',
          a: 'С высоты дрона лучше всего смотрятся живые движения: вы идете по тропе, бежите по поляне, держитесь за руки или смотрите на океан. Я подскажу простые естественные движения.',
        },
        {
          q: 'Как проходит поездка для 5–8 человек и что оплачивается отдельно?',
          a: 'Для компании 5–8 гостей я бронирую 9-местный минивэн Mercedes-Benz на день поездки и согласовываю полную сумму заранее. Отдельно оплачиваются только ваши обеды/напитки и официальные билеты или сборы троп.',
        },
        {
          q: 'Нужен ли частный гид на Мадейре или лучше арендовать машину?',
          a: 'Аренда авто подходит, если вы уверенно водите на крутых горных серпантинах и готовы сами отслеживать облака и парковки. Частный гид-водитель снимает весь стресс дорог, строит маршрут по живым вебкамерам и показывает ракурсы без туристических автобусов.',
        },
        {
          q: 'На каких языках проходят индивидуальные экскурсии?',
          a: 'Я свободно провожу экскурсии на русском, украинском и английском языках.',
        },
      ],
    },
    booking: {
      eyebrow: 'Связь напрямую с Алексом',
      titleLead: 'Соберем ваш маршрут ',
      titleAccent: 'по Мадейре',
      subtitle:
        'Выберите направление и формат или просто напишите в мессенджер — подскажу свободные даты и помогу спланировать лучший день.',
      routeLabel: 'Интересующее направление',
      routeAny: 'Еще не выбрал — подберем вместе по погоде',
      formatLabel: 'Формат дня',
      guestsLabel: 'Количество человек',
      guestsOptions: [
        { value: '1–2 человека (мое 5-местное авто)', label: '1–2 человека (мое 5-местное авто)' },
        { value: '3–4 человека (мое 5-местное авто)', label: '3–4 человека (мое 5-местное авто)' },
        { value: '5–8 человек (аренда 9-местного минивэна)', label: '5–8 человек (аренда 9-местного минивэна)' },
      ],
      dateLabel: 'Ориентировочные даты (необязательно)',
      datePlaceholder: 'Например, 18–22 мая',
      noteLabel: 'Откуда забрать и пожелания (необязательно)',
      notePlaceholder: 'Отель, аэропорт FNC или круизный порт, рассвет, традиционный обед, монтаж Reels...',
      whatsappCta: 'Написать в WhatsApp →',
      telegramCta: 'Написать в Telegram →',
      directHint: 'На русском, украинском или английском · отвечаю лично',
      stickyCta: 'Проверить даты · от €350',
      messageIntro: 'Привет, Алекс! Интересует индивидуальная экскурсия по Мадейре.',
      messageRoutePrefix: 'Маршрут:',
      messageFormatPrefix: 'Формат:',
      messageGuestsPrefix: 'Компания:',
      messageDatePrefix: 'Даты:',
      messageNotePrefix: 'Детали:',
      messageOutro: 'Подскажи, пожалуйста, свободные даты и как лучше спланировать день.',
    },
  },
};
