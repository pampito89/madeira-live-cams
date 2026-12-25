import type { Locale } from './config';

export type PackageId = 'day-tour' | 'drone-tour' | 'custom';

export type GuidePackageCopy = {
  id: PackageId;
  badge?: string;
  name: string;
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
  videoSrc?: string;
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
    telemetryTag: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    reassurance: string;
    imageAlt: string;
  };
  proofStrip: Array<{
    value: string;
    label: string;
  }>;
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    videoReadyNote: string;
    spots: ShowcaseSpotCopy[];
  };
  contrast: {
    eyebrow: string;
    title: string;
    standardTitle: string;
    standardItems: string[];
    alexTitle: string;
    alexItems: string[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    facts: Array<{ label: string; value: string }>;
  };
  packagesSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    transportNote: string;
    items: GuidePackageCopy[];
  };
  stepsSection: {
    eyebrow: string;
    title: string;
    steps: Array<{
      num: string;
      title: string;
      text: string;
    }>;
  };
  faqSection: {
    eyebrow: string;
    title: string;
    items: Array<{
      q: string;
      a: string;
    }>;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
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
    messageFormatPrefix: string;
    messageGuestsPrefix: string;
    messageDatePrefix: string;
    messageNotePrefix: string;
    messageOutro: string;
  };
};

const SHOWCASE_MEDIA = {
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
  waterfall: {
    poster: '/videos/content-guide/waterfall-drone-poster.webp',
    video: '/videos/content-guide/waterfall-drone.mp4',
  },
} as const;

export const contentGuideCopy: Record<Locale, ContentGuideCopy> = {
  uk: {
    navLabel: 'Гід і дрон-зйомка',
    seoTitle: 'Приватний контент-гід і дрон-зйомка на Мадейрі — Алекс',
    seoDescription:
      'Приватні поїздки Мадейрою під живу погоду та правильне світло з Алексом: 8 годин від €200, з аерозйомкою дроном — €300. Сирі кадри вже наступного дня.',
    breadcrumbHome: 'Головна',
    breadcrumbPage: 'Гід і дрон-зйомка',
    hero: {
      eyebrow: 'Приватний контент-гід · Мадейра',
      telemetryTag: 'LIVE CAM ROUTING · 4K DRONE · ДО 8 ЛЮДЕЙ',
      title: 'Мадейра у правильний час — і кіно з дрону, де в головній ролі ви',
      subtitle:
        'Я Алекс, автор Madeira Live Cams. Планую день за живими камерами й світлом, везу туди, де зараз найкраща картинка без натовпів, і за бажанням знімаю вас із дрону.',
      primaryCta: 'Перевірити вільні дати',
      secondaryCta: 'Дивитись формати й ціни',
      reassurance: 'Зустріч біля готелю · до 8 людей · відповідь у WhatsApp або Telegram',
      imageAlt: 'Світанок і скелі узбережжя Мадейри у м’якому світлі',
    },
    proofStrip: [
      { value: '8 год', label: 'Повний день у вашому темпі без поспіху' },
      { value: 'Live-камери', label: 'Гнучкий маршрут під погоду й хмари в день туру' },
      { value: '4K Дрон', label: 'Аерозйомка вас у локаціях + сирі кадри наступного дня' },
      { value: '1–8 осіб', label: 'Своє 5-місне авто або 9-місний мінівен для компанії' },
    ],
    showcase: {
      eyebrow: 'Локація + таймінг + світло',
      title: 'На Мадейрі вирішує не список точок, а коли саме ви туди приїдете',
      subtitle:
        'Одне й те саме місце о 07:00 і о 13:00 — це дві різні планети. Я підбираю порядок локацій під хмарність, туман і положення сонця, щоб ви потрапили в кадр мрії.',
      videoReadyNote: 'Усі кадри вище зняті на Мадейрі — живі відео без стоків.',
      spots: [
        {
          id: 'pico',
          telemetry: '06:40 · 1771 М · НАД ХМАРАМИ',
          title: 'Піку-ду-Аріейру на світанку',
          description: 'Перевіряємо інверсію хмар по камерах до виїзду, щоб застати саме море хмар і чистий світанок.',
          poster: SHOWCASE_MEDIA.pico.poster,
          videoSrc: SHOWCASE_MEDIA.pico.video,
          alt: 'Світанок над морем хмар на Піку-ду-Аріейру на Мадейрі',
        },
        {
          id: 'fanal',
          telemetry: '09:15 · 1145 М · ПРОМЕНІ В ТУМАНІ',
          title: 'Лавровий ліс Фанал у живій димці',
          description: 'Ловимо вікно з туманом і променями сонця крізь вікові дерева, поки парковка ще вільна.',
          poster: SHOWCASE_MEDIA.fanal.poster,
          videoSrc: SHOWCASE_MEDIA.fanal.video,
          alt: 'Древній лавровий ліс Фанал у сонячному тумані на Мадейрі',
        },
        {
          id: 'seixal',
          telemetry: '07:30 · ПІВНІЧ · ЗОЛОТІ ХВИЛІ',
          title: 'Чорний пісок Сейшала на світанку',
          description: 'Золоте віддзеркалення сонця на мокрому вулканічному піску та м’які хвилі Атлантики.',
          poster: SHOWCASE_MEDIA.seixal.poster,
          videoSrc: SHOWCASE_MEDIA.seixal.video,
          alt: 'Золотий світанок на чорному пляжі Сейшал на Мадейрі',
        },
        {
          id: 'waterfall',
          telemetry: 'DJI DRONE · ВОДОСПАД · ВИ В КАДРІ',
          title: 'Аерозйомка з дрону біля водоспаду',
          description: 'Живий приклад кадру з дрону, де в центрі композиції — ви, без штативів і сторонніх туристів.',
          poster: SHOWCASE_MEDIA.waterfall.poster,
          videoSrc: SHOWCASE_MEDIA.waterfall.video,
          alt: 'Зйомка з дрону біля водоспаду на Мадейрі',
        },
      ],
    },
    contrast: {
      eyebrow: 'Чому це інший формат',
      title: 'Чим контент-гід відрізняється від звичайної екскурсії',
      standardTitle: 'Звичайна екскурсія або поїздка навмання',
      standardItems: [
        'Жорсткий маршрут за розкладом, навіть якщо на горі суцільне молоко і вітер.',
        'Приїзд на популярні оглядові в годину пік разом із туристичними автобусами.',
        '5 хвилин на «швидке селфі на телефон» і команда повертатись у мікроавтобус.',
        'Ви постійно думаєте про парковку, серпантини й просите перехожих вас сфотографувати.',
      ],
      alexTitle: 'Поїздка зі мною',
      alexItems: [
        'Дивлюсь живі вебкамери та прогноз перед виїздом — їдемо туди, де зараз найкраща видимість і світло.',
        'Підбираю час і точки без натовпів, з урахуванням мікрокліматів півночі, півдня та гір.',
        'Ви живете в моменті, а я паралельно знімаю вас з дрону у правильних ракурсах (де польоти безпечні й дозволені).',
        'Наступного дня отримуєте сирі фото й відео, а за бажанням можемо зібрати готовий Reels або 4K-кліп.',
      ],
    },
    about: {
      eyebrow: 'Знайомство',
      title: 'Привіт, я Алекс',
      paragraphs: [
        'Я живу на Мадейрі і створив Madeira Live Cams саме тому, що тут погода за 15 хвилин їзди може змінитись від дощу до ідеального сонця. Щодня спостерігаю за камерами, хмарами й світлом на острові.',
        'Мені нецікаво возити людей «для галочки» за шаблоном. Мій формат — показати вам справжню Мадейру в найкращий час доби і зафіксувати це з висоти дрону, щоб ви привезли додому не просто спогади, а живі кадри рівня кіно.',
      ],
      facts: [
        { label: 'Група', value: 'Від 1 до 8 людей (приватно, тільки ваша компанія)' },
        { label: 'Транспорт', value: 'Моє 5-місне авто (до 4 гостей) або 9-місний мінівен в оренду для 5–8 гостей' },
        { label: 'Трансфер', value: 'Забираю та привожу назад до вашого готелю чи апартаментів' },
        { label: 'Контент', value: 'Сирі фото/відео з дрону наступного дня; монтаж Reels/4K — за домовленістю' },
      ],
    },
    packagesSection: {
      eyebrow: 'Формати та вартість',
      title: 'Прозорі умови без прихованих доплат',
      subtitle: 'Ціна вказана за день (приватна поїздка, а не за одну людину у групі з незнайомцями).',
      transportNote:
        'Для 1–4 гостей їдемо на моєму 5-місному авто. Для компанії 5–8 гостей організую оренду 9-місного мінівена — деталі й вартість узгодимо заздалегідь.',
      items: [
        {
          id: 'day-tour',
          name: 'Маршрут у правильний час',
          price: '€200',
          priceNote: 'за день · 8 годин · приватний формат',
          audience: 'Для тих, хто хоче побачити найкращі локації острова без натовпів і потрапити в хорошу погоду.',
          features: [
            '8 годин приватної поїздки Мадейрою у вашому темпі',
            'Динамічний маршрут за живими вебкамерами та світлом',
            'Локації без туристичного поспіху + рекомендації ресторанів і точок',
            'Зустріч і повернення біля вашого житла (до 4 гостей у моєму авто)',
          ],
          cta: 'Обрати цей формат',
          inquiryLabel: 'Маршрут у правильний час (8 год, €200)',
        },
        {
          id: 'drone-tour',
          badge: 'Найпопулярніший',
          name: 'Маршрут + зйомка з дрону',
          price: '€300',
          priceNote: 'за день · 8 годин · сирі фото/відео наступного дня',
          audience: 'Для пар, блогерів і мандрівників, які хочуть і класний день, і сильні кадри з висоти.',
          features: [
            'Усе з формату «Маршрут у правильний час» (8 годин, світло й погода)',
            'Аерозйомка вас із дрону в топових локаціях острова',
            'Підказки по природному руху в кадрі — без незручного позування',
            'Усі сирі фото та відео з дрону передаю вже наступного дня',
            'За бажанням можемо додатково узгодити монтаж Reels або 4K-ролика',
          ],
          cta: 'Обрати тур із дроном',
          inquiryLabel: 'Маршрут + зйомка з дрону (8 год, €300)',
        },
        {
          id: 'custom',
          name: 'Індивідуальний запит',
          price: 'За запитом',
          priceNote: 'під ваш сценарій, компанію або контент-задачу',
          audience: 'Для компаній 5–8 людей, пропозиції руки, світанкових виїздів або зйомки для бренду.',
          features: [
            'Організація 9-місного мінівена для компанії 5–8 осіб',
            'Спецвиїзди на світанок / захід сонця або багатоденний супровід',
            'Зйомка під конкретний сценарій (блог, бренд, love story, пропозиція)',
            'Монтаж готових вертикальних Reels та горизонтального 4K-відео під ключ',
          ],
          cta: 'Обговорити ідею',
          inquiryLabel: 'Індивідуальний запит',
        },
      ],
    },
    stepsSection: {
      eyebrow: 'Як усе відбувається',
      title: 'Чотири прості кроки від повідомлення до готових кадрів',
      steps: [
        {
          num: '01',
          title: 'Пишете дати та бажаний вайб',
          text: 'Обираєте формат нижче й пишете у WhatsApp або Telegram: скільки вас, коли ви на острові та що хочете побачити або зняти.',
        },
        {
          num: '02',
          title: 'Перевіряємо погоду по камерах',
          text: 'Напередодні та вранці перед виїздом я дивлюсь хмари, вітер і світло, щоб скласти оптимальний порядок локацій.',
        },
        {
          num: '03',
          title: 'Їдемо, відпочиваємо й знімаємо',
          text: 'Забираю вас біля готелю. Ніякого поспіху — гуляємо, ловимо найкращий момент і знімаємо кадри з дрону.',
        },
        {
          num: '04',
          title: 'Отримуєте матеріали',
          text: 'Вже наступного дня надсилаю посилання на всі сирі фото та відео. Якщо домовлялись про монтаж — готую фінальні ролики.',
        },
      ],
    },
    faqSection: {
      eyebrow: 'Часті запитання',
      title: 'Що зазвичай уточнюють перед бронюванням',
      items: [
        {
          q: 'Що робимо, якщо в день туру сильний вітер або дощ і дрон не може злетіти?',
          a: 'На Мадейрі погода дуже локальна — часто на півночі дощ, а за 25 хвилин на півдні чи заході сонячно й спокійно. Саме для цього ми адаптуємо маршрут за камерами. Якщо через вітер польоти будуть небезпечні на всьому острові, ми перенесемо день або перейдемо на формат без дрону.',
        },
        {
          q: 'Чи легально літати дроном на Мадейрі?',
          a: 'Так, за дотримання правил Португалії (ANAC/AAN) та обмежень біля аеропорту чи заповідних зон. Я знаю, де літати дозволено й безпечно — вам не потрібно розбиратись у картах повітряного простору.',
        },
        {
          q: 'Ми ніколи не знімались на камеру й соромимось позувати — чи вийде гарно?',
          a: 'З дрону найкраще виглядають саме природні рухи: ви просто йдете стежкою, тримаєтесь за руки, дивитесь на океан або їдете дорогою. Я підкажу прості дії, щоб кадри виглядали як живе кіно, без штучних поз.',
        },
        {
          q: 'Які файли я отримаю після туру з дроном?',
          a: 'У базовий пакет за €300 входять усі вдалі сирі фото та відео з дрону — я передаю їх посиланням вже наступного дня. Якщо вам потрібні готові змонтовані Reels з кольорокорекцією або 4K-кліп — ми додамо монтаж за індивідуальною домовленістю.',
        },
        {
          q: 'Як працює трансфер, якщо нас 5–8 людей?',
          a: 'Для 1–4 гостей я забираю вас на своєму 5-місному авто. Якщо вас від 5 до 8 людей, я можу взяти в оренду 9-місний мінівен на день поїздки — оберемо варіант і узгодимо фінальну суму ще до бронювання.',
        },
      ],
    },
    booking: {
      eyebrow: 'Зв’язок напряму з Алексом',
      title: 'Перевірте вільні дати на вашу поїздку',
      subtitle:
        'Заповніть 2–3 поля або просто напишіть одразу. Кнопка сформує готове повідомлення у WhatsApp чи Telegram — без зайвих анкет і передплат за запит.',
      formatLabel: 'Формат',
      guestsLabel: 'Кількість людей',
      guestsOptions: [
        { value: '1–2 людини (авто Алекса)', label: '1–2 людини (моє 5-місне авто)' },
        { value: '3–4 людини (авто Алекса)', label: '3–4 людини (моє 5-місне авто)' },
        { value: '5–8 людей (потрібен мінівен на 9 місць)', label: '5–8 людей (оренда 9-місного мінівена)' },
      ],
      dateLabel: 'Орієнтовні дати (необов’язково)',
      datePlaceholder: 'Наприклад, 18–22 травня',
      noteLabel: 'Побажання (необов’язково)',
      notePlaceholder: 'Світанок, Фанал, пара, блог, монтаж Reels, готель у Фуншалі...',
      whatsappCta: 'Написати у WhatsApp',
      telegramCta: 'Написати в Telegram',
      directHint: 'Українською або англійською · відповідаю особисто',
      stickyCta: 'Перевірити дати · від €200',
      messageIntro: 'Привіт, Алексе! Цікавить приватний контент-тур на Мадейрі.',
      messageFormatPrefix: 'Формат:',
      messageGuestsPrefix: 'Компанія:',
      messageDatePrefix: 'Дати:',
      messageNotePrefix: 'Побажання:',
      messageOutro: 'Підкажи, будь ласка, чи вільні дати та як краще спланувати маршрут.',
    },
  },

  en: {
    navLabel: 'Content Guide & Drone',
    seoTitle: 'Private Content Guide & Drone Filming in Madeira — Alex',
    seoDescription:
      'Weather-timed private Madeira tours with Alex, creator of Madeira Live Cams. 8h timing tour €200, with 4K drone filming €300 (raw files next day). Up to 8 guests.',
    breadcrumbHome: 'Home',
    breadcrumbPage: 'Content Guide & Drone',
    hero: {
      eyebrow: 'Private Content Guide · Madeira',
      telemetryTag: 'LIVE CAM ROUTING · 4K DRONE · UP TO 8 GUESTS',
      title: 'Madeira at the right moment — and cinematic drone footage starring you',
      subtitle:
        'I’m Alex, the creator of Madeira Live Cams. I plan your day using live webcams and light windows, take you to iconic spots without peak crowds, and film you by drone.',
      primaryCta: 'Check available dates',
      secondaryCta: 'See formats & pricing',
      reassurance: 'Hotel pickup available · up to 8 guests · direct reply on WhatsApp or Telegram',
      imageAlt: 'Madeira coastal cliffs and sunrise light',
    },
    proofStrip: [
      { value: '8 hours', label: 'Full private day at your pace, zero rushing' },
      { value: 'Live cams', label: 'Dynamic route adapted to real-time clouds and light' },
      { value: '4K Drone', label: 'Aerial filming of you + raw photo/video next day' },
      { value: '1–8 guests', label: 'My 5-seat car or a 9-seat minivan for larger groups' },
    ],
    showcase: {
      eyebrow: 'Location + timing + light',
      title: 'On Madeira, when you arrive matters just as much as where you go',
      subtitle:
        'The same viewpoint at 07:00 and 13:00 feels like two different worlds. I sequence the route around cloud inversions, mist, and sun angle so you get clear views and clean frames.',
      videoReadyNote: 'All clips above were filmed in Madeira — real footage, zero stock.',
      spots: [
        {
          id: 'pico',
          telemetry: '06:40 · 1771 M · ABOVE THE CLOUDS',
          title: 'Pico do Arieiro at sunrise',
          description: 'We verify cloud inversion on live cams before heading up so you catch a true sea of clouds.',
          poster: SHOWCASE_MEDIA.pico.poster,
          videoSrc: SHOWCASE_MEDIA.pico.video,
          alt: 'Sunrise above a sea of clouds at Pico do Arieiro in Madeira',
        },
        {
          id: 'fanal',
          telemetry: '09:15 · 1145 M · SUNLIT MIST',
          title: 'Fanal Forest in sunlit morning fog',
          description: 'Timed for atmospheric mist and sunbeams through ancient laurel trees before tour buses arrive.',
          poster: SHOWCASE_MEDIA.fanal.poster,
          videoSrc: SHOWCASE_MEDIA.fanal.video,
          alt: 'Sunbeams cutting through misty Fanal laurel forest in Madeira',
        },
        {
          id: 'seixal',
          telemetry: '07:30 · NORTH COAST · GOLDEN SURF',
          title: 'Seixal black sand at sunrise',
          description: 'Golden morning reflections on wet volcanic sand and calm Atlantic waves.',
          poster: SHOWCASE_MEDIA.seixal.poster,
          videoSrc: SHOWCASE_MEDIA.seixal.video,
          alt: 'Golden sunrise over Seixal black sand beach in Madeira',
        },
        {
          id: 'waterfall',
          telemetry: 'DJI DRONE · WATERFALL · YOU IN FRAME',
          title: 'Drone filming at a Madeira waterfall',
          description: 'Real aerial drone shot putting you in the center of the scene — no tripods or strangers needed.',
          poster: SHOWCASE_MEDIA.waterfall.poster,
          videoSrc: SHOWCASE_MEDIA.waterfall.video,
          alt: 'Aerial drone shot at a lush waterfall in Madeira',
        },
      ],
    },
    contrast: {
      eyebrow: 'Why this is different',
      title: 'A weather-smart content guide vs. a standard sightseeing bus',
      standardTitle: 'Standard tour or guessing on your own',
      standardItems: [
        'Fixed schedule that drives into zero-visibility fog and heavy rain anyway.',
        'Arriving at famous viewpoints right at peak bus hours.',
        'Rushed 5-minute stops and awkward phone selfies in front of strangers.',
        'Spending your holiday stressed about steep roads, parking, and timing.',
      ],
      alexTitle: 'Exploring with Alex',
      alexItems: [
        'Live webcam and forecast check before departure — we chase the clearest light on the island.',
        'Smart timing across north, south, and mountain microclimates to beat crowds.',
        'Stay present in the moment while I capture cinematic drone shots in legal, safe zones.',
        'Raw photo and video delivered the next day, with edited Reels or 4K clips available on request.',
      ],
    },
    about: {
      eyebrow: 'Meet your guide',
      title: 'Hi, I’m Alex',
      paragraphs: [
        'I live in Madeira and built Madeira Live Cams because weather 15 minutes apart here can shift from thick clouds to clear sunshine. I track the island’s cameras, wind, and light every single day.',
        'I do not run checklist bus tours. My focus is getting you to the right spot at the right hour — and capturing aerial footage of you there so you leave with memories and visuals you will actually replay.',
      ],
      facts: [
        { label: 'Group size', value: '1 to 8 guests (100% private — your group only)' },
        { label: 'Vehicle', value: 'My 5-seat car (up to 4 guests) or rented 9-seat minivan for 5–8 guests' },
        { label: 'Pickup', value: 'Hotel or apartment pickup and drop-off included when needed' },
        { label: 'Deliverables', value: 'Raw drone photos & videos next day; edited Reels / 4K clip by arrangement' },
      ],
    },
    packagesSection: {
      eyebrow: 'Formats & pricing',
      title: 'Clear flat pricing per private day',
      subtitle: 'Prices are for the whole private day — never per person in a shared minibus.',
      transportNote:
        'Groups of 1–4 travel in my own 5-seat car. For 5–8 guests, I arrange a 9-seat minivan rental for the day — we confirm the exact total up front.',
      items: [
        {
          id: 'day-tour',
          name: 'Right-Time Island Tour',
          price: '€200',
          priceNote: 'per day · 8 hours · private',
          audience: 'For travelers who want Madeira’s best spots at the right light and weather without crowds.',
          features: [
            '8-hour private Madeira day tailored to your pace',
            'Real-time routing via live webcams, cloud cover, and light windows',
            'Crowd-smart timing plus local food and viewpoint recommendations',
            'Hotel pickup and drop-off (up to 4 guests in my car)',
          ],
          cta: 'Select this format',
          inquiryLabel: 'Right-Time Island Tour (8h, €200)',
        },
        {
          id: 'drone-tour',
          badge: 'Most Popular',
          name: 'Tour + Drone Filming',
          price: '€300',
          priceNote: 'per day · 8 hours · raw files next day',
          audience: 'For couples, creators, and travelers who want an unforgettable day plus cinematic aerial footage.',
          features: [
            'Everything in the 8-hour Right-Time Island Tour',
            'Aerial drone filming of you across top scenic locations',
            'Simple natural-movement cues — no awkward posing required',
            'All raw drone photos and videos delivered the very next day',
            'Optional edited Reels or 4K highlight video available on request',
          ],
          cta: 'Select tour + drone',
          inquiryLabel: 'Tour + Drone Filming (8h, €300)',
        },
        {
          id: 'custom',
          name: 'Custom Request',
          price: 'Custom',
          priceNote: 'tailored to your group, schedule, or edit needs',
          audience: 'For groups of 5–8 guests, proposals, sunrise sessions, or brand/creator shoots.',
          features: [
            '9-seat minivan arrangement for groups of 5–8 guests',
            'Dedicated sunrise/sunset shoots or multi-day island coverage',
            'Custom planning for proposals, love stories, vlogs, or personal brands',
            'Turnkey color-graded vertical Reels and horizontal 4K edits',
          ],
          cta: 'Discuss your idea',
          inquiryLabel: 'Custom Request',
        },
      ],
    },
    stepsSection: {
      eyebrow: 'How it works',
      title: 'Four simple steps from first message to your footage',
      steps: [
        {
          num: '01',
          title: 'Share your dates & vibe',
          text: 'Pick a format below and message me on WhatsApp or Telegram with your group size, dates, and what you want to see or capture.',
        },
        {
          num: '02',
          title: 'Live weather & light check',
          text: 'The evening before and morning of the tour, I check Madeira’s webcams and wind to lock in the smartest sequence of spots.',
        },
        {
          num: '03',
          title: 'Explore & film stress-free',
          text: 'I pick you up at your stay. You enjoy the island at your own rhythm while I handle timing, driving, and aerial shots.',
        },
        {
          num: '04',
          title: 'Receive your files',
          text: 'The very next day you get a cloud link with all raw drone photos and videos — plus edited Reels/4K if arranged.',
        },
      ],
    },
    faqSection: {
      eyebrow: 'FAQ',
      title: 'Common questions before booking',
      items: [
        {
          q: 'What if wind or rain makes flying unsafe on our day?',
          a: 'Madeira’s microclimates mean rain on one coast often comes with clear skies 25 minutes away. We route dynamically using live cams. If island-wide wind makes flying unsafe, we can reschedule or switch to the €200 tour-only format.',
        },
        {
          q: 'Is drone flying legal in Madeira?',
          a: 'Yes, within Portuguese aviation rules (ANAC/AAN) and local airspace restrictions. I know where flying is permitted and safe so you never have to worry about regulations.',
        },
        {
          q: 'We have never modeled or posed on camera — will it look natural?',
          a: 'Drone footage looks best with natural motion: walking along a ridge, holding hands, taking in the view. I give relaxed direction so it feels cinematic rather than staged.',
        },
        {
          q: 'What exact files are included in the €300 package?',
          a: 'All selected raw drone photos and video clips are delivered via download link the next day. If you also want edited, color-graded vertical Reels or a 4K highlight film, we can add editing to your plan.',
        },
        {
          q: 'How does transport work for 5–8 people?',
          a: 'Up to 4 guests ride comfortably in my 5-seat car. For 5–8 guests, I rent a 9-seat minivan for the day and confirm the total price transparently before you book.',
        },
      ],
    },
    booking: {
      eyebrow: 'Direct contact with Alex',
      title: 'Check open dates for your Madeira trip',
      subtitle:
        'Select your format and group size to open a pre-filled WhatsApp or Telegram message — fast, personal, and no deposit needed to ask.',
      formatLabel: 'Format',
      guestsLabel: 'Group size',
      guestsOptions: [
        { value: '1–2 guests (Alex’s car)', label: '1–2 guests (my 5-seat car)' },
        { value: '3–4 guests (Alex’s car)', label: '3–4 guests (my 5-seat car)' },
        { value: '5–8 guests (9-seat minivan rental)', label: '5–8 guests (9-seat minivan rental)' },
      ],
      dateLabel: 'Approximate dates (optional)',
      datePlaceholder: 'e.g., May 18–22',
      noteLabel: 'Notes (optional)',
      notePlaceholder: 'Sunrise, Fanal, couple shoot, Reels edit, pickup in Funchal...',
      whatsappCta: 'Message on WhatsApp',
      telegramCta: 'Message on Telegram',
      directHint: 'English or Ukrainian · personal reply from Alex',
      stickyCta: 'Check dates · from €200',
      messageIntro: 'Hi Alex! I’m interested in a private content tour in Madeira.',
      messageFormatPrefix: 'Format:',
      messageGuestsPrefix: 'Group:',
      messageDatePrefix: 'Dates:',
      messageNotePrefix: 'Notes:',
      messageOutro: 'Could you let me know your availability and how we can plan the route?',
    },
  },

  pt: {
    navLabel: 'Guia & Drone',
    seoTitle: 'Guia Privado e Filmagem com Drone na Madeira — Alex',
    seoDescription:
      'Tours privados na Madeira guiados por webcams e luz com Alex. Dia completo (8h) 200 €, com filmagem de drone 300 € (ficheiros em bruto no dia seguinte). Até 8 pessoas.',
    breadcrumbHome: 'Início',
    breadcrumbPage: 'Guia & Drone',
    hero: {
      eyebrow: 'Guia de Conteúdo Privado · Madeira',
      telemetryTag: 'ROTA POR WEBCAMS · DRONE 4K · ATÉ 8 PESSOAS',
      title: 'A Madeira na hora certa — e imagens cinematográficas de drone consigo',
      subtitle:
        'Sou o Alex, criador do Madeira Live Cams. Planeio o seu dia pelas câmaras em direto e pela melhor luz, levo-o aos melhores locais sem multidões e filmo-o com drone.',
      primaryCta: 'Verificar datas disponíveis',
      secondaryCta: 'Ver formatos e preços',
      reassurance: 'Recolha no hotel disponível · até 8 pessoas · resposta direta por WhatsApp ou Telegram',
      imageAlt: 'Falésias costeiras da Madeira ao nascer do sol',
    },
    proofStrip: [
      { value: '8 horas', label: 'Dia privado completo ao seu ritmo, sem pressas' },
      { value: 'Câmaras', label: 'Rota flexível ajustada às nuvens e luz em tempo real' },
      { value: 'Drone 4K', label: 'Filmagem aérea consigo + ficheiros em bruto no dia seguinte' },
      { value: '1–8 pessoas', label: 'Carro próprio de 5 lugares ou carrinha de 9 lugares' },
    ],
    showcase: {
      eyebrow: 'Local + hora + luz',
      title: 'Na Madeira, a hora a que chega importa tanto como o destino',
      subtitle:
        'O mesmo miradouro às 07:00 e às 13:00 parece outro mundo. Escolho a ordem das paragens conforme nuvens, nevoeiro e posição do sol.',
      videoReadyNote: 'Todos os vídeos acima foram gravados na Madeira — imagens reais, sem stock.',
      spots: [
        {
          id: 'pico',
          telemetry: '06:40 · 1771 M · ACIMA DAS NUVENS',
          title: 'Pico do Arieiro ao nascer do sol',
          description: 'Confirmamos o mar de nuvens nas câmaras antes de subir para apanhar o nascer do sol limpo.',
          poster: SHOWCASE_MEDIA.pico.poster,
          videoSrc: SHOWCASE_MEDIA.pico.video,
          alt: 'Nascer do sol acima do mar de nuvens no Pico do Arieiro',
        },
        {
          id: 'fanal',
          telemetry: '09:15 · 1145 M · RAIOS NA NÉVOA',
          title: 'Floresta do Fanal na névoa certa',
          description: 'Hora certa para raios de sol entre árvores centenárias antes dos autocarros turísticos.',
          poster: SHOWCASE_MEDIA.fanal.poster,
          videoSrc: SHOWCASE_MEDIA.fanal.video,
          alt: 'Raios de sol na Floresta Laurissilva do Fanal na Madeira',
        },
        {
          id: 'seixal',
          telemetry: '07:30 · COSTA NORTE · ONDAS DOURADAS',
          title: 'Areia negra do Seixal ao amanhecer',
          description: 'Reflexos dourados na areia vulcânica molhada e ondas suaves do Atlântico.',
          poster: SHOWCASE_MEDIA.seixal.poster,
          videoSrc: SHOWCASE_MEDIA.seixal.video,
          alt: 'Amanhecer dourado na praia de areia negra do Seixal',
        },
        {
          id: 'waterfall',
          telemetry: 'DJI DRONE · CASCATA · CONSIGO EM PLANO',
          title: 'Filmagem com drone numa cascata',
          description: 'Exemplo real de plano aéreo consigo no centro da cena — sem tripés nem desconhecidos.',
          poster: SHOWCASE_MEDIA.waterfall.poster,
          videoSrc: SHOWCASE_MEDIA.waterfall.video,
          alt: 'Filmagem aérea de drone numa cascata na Madeira',
        },
      ],
    },
    contrast: {
      eyebrow: 'Porque é diferente',
      title: 'Guia de conteúdo e meteorologia vs. excursão convencional',
      standardTitle: 'Excursão normal ou viagem ao acaso',
      standardItems: [
        'Itinerário fixo mesmo quando o pico está coberto de nevoeiro cerrado.',
        'Chegar aos miradouros famosos exatamente na hora de ponta.',
        'Paragens de 5 minutos para selfies apressadas entre multidões.',
        'Preocupação constante com estradas íngremes, estacionamento e horários.',
      ],
      alexTitle: 'Tour privado com o Alex',
      alexItems: [
        'Verificação das webcams em direto e previsão antes de sair — vamos onde a luz está melhor.',
        'Horários pensados pelos microclimas da ilha para evitar multidões.',
        'Aproveita o momento enquanto capto planos aéreos em zonas seguras e permitidas.',
        'Fotos e vídeos em bruto no dia seguinte; edição de Reels ou vídeo 4K disponível por acordo.',
      ],
    },
    about: {
      eyebrow: 'Conheça o guia',
      title: 'Olá, sou o Alex',
      paragraphs: [
        'Vivo na Madeira e criei o Madeira Live Cams porque aqui o tempo muda completamente em 15 minutos de carro. Acompanho câmaras, vento e luz na ilha todos os dias.',
        'Não faço excursões padronizadas à pressa. O meu objetivo é levá-lo ao lugar certo na hora certa e registar tudo com drone para levar recordações dignas de cinema.',
      ],
      facts: [
        { label: 'Grupo', value: '1 a 8 pessoas (100% privado, apenas o seu grupo)' },
        { label: 'Transporte', value: 'Meu carro de 5 lugares (até 4 pessoas) ou aluguer de carrinha de 9 lugares (5–8 pessoas)' },
        { label: 'Recolha', value: 'Recolha e regresso ao seu hotel ou alojamento quando necessário' },
        { label: 'Entrega', value: 'Fotos e vídeos em bruto no dia seguinte; edição Reels / 4K mediante pedido' },
      ],
    },
    packagesSection: {
      eyebrow: 'Formatos e preços',
      title: 'Preços transparentes por dia privado',
      subtitle: 'Valor total pelo dia privado — nunca por pessoa num autocarro partilhado.',
      transportNote:
        'Para 1–4 pessoas viajamos no meu carro de 5 lugares. Para 5–8 pessoas trato do aluguer de uma carrinha de 9 lugares e confirmamos o total antecipadamente.',
      items: [
        {
          id: 'day-tour',
          name: 'Rota na Hora Certa',
          price: '€200',
          priceNote: 'por dia · 8 horas · privado',
          audience: 'Para quem quer descobrir os melhores spots com boa luz, bom tempo e sem multidões.',
          features: [
            '8 horas de passeio privado pela Madeira ao seu ritmo',
            'Rota dinâmica ajustada por webcams em direto e meteorologia',
            'Timing inteligente e sugestões locais de gastronomia e miradouros',
            'Recolha e regresso ao alojamento (até 4 pessoas no meu carro)',
          ],
          cta: 'Escolher este formato',
          inquiryLabel: 'Rota na Hora Certa (8h, €200)',
        },
        {
          id: 'drone-tour',
          badge: 'Mais Popular',
          name: 'Rota + Filmagem com Drone',
          price: '€300',
          priceNote: 'por dia · 8 horas · ficheiros em bruto no dia seguinte',
          audience: 'Para casais, criadores e viajantes que querem um dia incrível e imagens aéreas de impacto.',
          features: [
            'Tudo incluído na Rota na Hora Certa (8 horas)',
            'Filmagem aérea consigo nos locais mais fotogénicos',
            'Orientação simples e natural — sem poses forçadas',
            'Todas as fotos e vídeos em bruto entregues já no dia seguinte',
            'Edição de Reels ou filme 4K disponível mediante acordo',
          ],
          cta: 'Escolher tour + drone',
          inquiryLabel: 'Rota + Filmagem com Drone (8h, €300)',
        },
        {
          id: 'custom',
          name: 'Pedido Personalizado',
          price: 'Sob consulta',
          priceNote: 'adaptado ao seu grupo, horário ou edição',
          audience: 'Para grupos de 5–8 pessoas, pedidos de casamento, sessões ao nascer do sol ou marcas.',
          features: [
            'Aluguer de carrinha de 9 lugares para grupos de 5–8 pessoas',
            'Saídas exclusivas ao nascer/pôr do sol ou vários dias',
            'Roteiros para pedidos de casamento, vlogs ou conteúdo de marca',
            'Edição completa de Reels verticais e vídeos 4K horizontais',
          ],
          cta: 'Falar sobre a ideia',
          inquiryLabel: 'Pedido Personalizado',
        },
      ],
    },
    stepsSection: {
      eyebrow: 'Como funciona',
      title: 'Quatro passos simples até receber as suas imagens',
      steps: [
        { num: '01', title: 'Envie as datas e o estilo', text: 'Escolha o formato abaixo e escreva no WhatsApp ou Telegram com o número de pessoas e o que pretende ver.' },
        { num: '02', title: 'Verificamos as câmaras', text: 'Na véspera e de manhã confirmo nuvens, vento e luz para definir a melhor ordem de paragens.' },
        { num: '03', title: 'Aproveite e filmamos', text: 'Recolho-o no alojamento. Desfruta da ilha ao seu ritmo enquanto trato da rota e das captações aéreas.' },
        { num: '04', title: 'Recebe o material', text: 'No dia seguinte recebe o link com todas as fotos e vídeos em bruto — e os vídeos editados se combinados.' },
      ],
    },
    faqSection: {
      eyebrow: 'Perguntas frequentes',
      title: 'Dúvidas habituais antes de reservar',
      items: [
        { q: 'E se houver vento forte ou chuva para o drone?', a: 'Na Madeira o tempo muda rapidamente entre microclimas — adaptamos o percurso pelas câmaras. Se o vento impedir voos seguros em toda a ilha, reagendamos ou passamos para o formato de 200 € sem drone.' },
        { q: 'É legal voar drone na Madeira?', a: 'Sim, cumprindo as regras portuguesas (ANAC/AAN) e zonas permitidas. Conheço onde é seguro e autorizado voar.' },
        { q: 'Nunca posámos para vídeo — vai ficar natural?', a: 'Com drone o mais bonito é o movimento natural: caminhar, observar a paisagem, viver o momento. Dou indicações simples para tudo parecer autêntico.' },
        { q: 'Que ficheiros estão incluídos nos 300 €?', a: 'Todas as fotos e vídeos em bruto captados no dia, entregues por link no dia seguinte. A edição de Reels ou vídeo 4K pode ser adicionada mediante acordo.' },
        { q: 'Como funciona para 5–8 pessoas?', a: 'Até 4 pessoas viajamos no meu carro de 5 lugares. Para 5–8 pessoas trato de uma carrinha de 9 lugares e combinamos o valor total previamente.' },
      ],
    },
    booking: {
      eyebrow: 'Contacto direto com o Alex',
      title: 'Verifique a disponibilidade para a sua viagem',
      subtitle: 'Escolha o formato e o grupo para abrir uma mensagem pronta no WhatsApp ou Telegram — sem compromisso.',
      formatLabel: 'Formato',
      guestsLabel: 'Número de pessoas',
      guestsOptions: [
        { value: '1–2 pessoas (carro do Alex)', label: '1–2 pessoas (carro de 5 lugares)' },
        { value: '3–4 pessoas (carro do Alex)', label: '3–4 pessoas (carro de 5 lugares)' },
        { value: '5–8 pessoas (carrinha de 9 lugares)', label: '5–8 pessoas (aluguer carrinha 9 lugares)' },
      ],
      dateLabel: 'Datas aproximadas (opcional)',
      datePlaceholder: 'Ex.: 18–22 de maio',
      noteLabel: 'Preferências (opcional)',
      notePlaceholder: 'Nascer do sol, Fanal, casal, edição Reels, recolha no Funchal...',
      whatsappCta: 'Escrever no WhatsApp',
      telegramCta: 'Escrever no Telegram',
      directHint: 'Inglês ou ucraniano · resposta pessoal do Alex',
      stickyCta: 'Ver datas · desde €200',
      messageIntro: 'Olá Alex! Tenho interesse num tour privado de conteúdo na Madeira.',
      messageFormatPrefix: 'Formato:',
      messageGuestsPrefix: 'Grupo:',
      messageDatePrefix: 'Datas:',
      messageNotePrefix: 'Preferências:',
      messageOutro: 'Podes confirmar disponibilidade e como podemos planear a rota?',
    },
  },

  de: {
    navLabel: 'Content-Guide & Drohne',
    seoTitle: 'Privater Content-Guide & Drohnenaufnahmen auf Madeira — Alex',
    seoDescription:
      'Private Madeira-Touren nach Live-Webcams & Licht mit Alex. 8 Std. ab 200 €, mit 4K-Drohnenaufnahmen 300 € (Rohdaten am nächsten Tag). Bis 8 Personen.',
    breadcrumbHome: 'Startseite',
    breadcrumbPage: 'Content-Guide & Drohne',
    hero: {
      eyebrow: 'Privater Content-Guide · Madeira',
      telemetryTag: 'LIVE-CAM-ROUTING · 4K-DROHNE · BIS 8 PERSONEN',
      title: 'Madeira zur perfekten Zeit — und filmreife Drohnenaufnahmen mit Ihnen',
      subtitle:
        'Ich bin Alex, der Macher von Madeira Live Cams. Ich plane den Tag nach Live-Webcams und Licht, bringe Sie abseits der Massen zu Top-Spots und filme Sie mit der Drohne.',
      primaryCta: 'Freie Termine anfragen',
      secondaryCta: 'Formate & Preise ansehen',
      reassurance: 'Hotelabholung möglich · bis 8 Personen · direkte Antwort via WhatsApp oder Telegram',
      imageAlt: 'Küstenklippen auf Madeira im Morgenlicht',
    },
    proofStrip: [
      { value: '8 Std.', label: 'Voller privater Tag in Ihrem eigenen Tempo' },
      { value: 'Live-Cams', label: 'Flexible Route nach aktuellem Wetter & Wolken' },
      { value: '4K-Drohne', label: 'Luftaufnahmen von Ihnen + Rohdateien am nächsten Tag' },
      { value: '1–8 Pers.', label: 'Mein 5-Sitzer oder 9-Sitzer-Minivan für Gruppen' },
    ],
    showcase: {
      eyebrow: 'Ort + Timing + Licht',
      title: 'Auf Madeira zählt nicht nur der Ort, sondern der richtige Moment',
      subtitle:
        'Derselbe Aussichtspunkt um 07:00 und um 13:00 wirkt wie zwei verschiedene Welten. Ich stimme die Route auf Wolken, Nebel und Sonnenstand ab.',
      videoReadyNote: 'Alle Clips oben wurden auf Madeira gefilmt — echte Aufnahmen, kein Stockmaterial.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · ÜBER DEN WOLKEN', title: 'Pico do Arieiro zum Sonnenaufgang', description: 'Live-Cam-Check vor Abfahrt für ein echtes Wolkenmeer statt dichtem Nebel.', poster: SHOWCASE_MEDIA.pico.poster, videoSrc: SHOWCASE_MEDIA.pico.video, alt: 'Sonnenaufgang über dem Wolkenmeer am Pico do Arieiro' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · SONNENSTRAHLEN', title: 'Fanal-Lorbeerwald im Morgennebel', description: 'Abgepasst für Lichtstrahlen zwischen alten Bäumen, bevor die Busse kommen.', poster: SHOWCASE_MEDIA.fanal.poster, videoSrc: SHOWCASE_MEDIA.fanal.video, alt: 'Sonnenstrahlen im nebligen Fanal-Wald auf Madeira' },
        { id: 'seixal', telemetry: '07:30 · NORDKÜSTE · GOLDENE WELLEN', title: 'Seixal-Strand im Morgenlicht', description: 'Goldene Spiegelungen auf schwarzem Vulkansand und ruhiger Atlantikbrandung.', poster: SHOWCASE_MEDIA.seixal.poster, videoSrc: SHOWCASE_MEDIA.seixal.video, alt: 'Goldener Sonnenaufgang am Strand von Seixal' },
        { id: 'waterfall', telemetry: 'DJI DRONE · WASSERFALL · SIE IM BILD', title: 'Drohnenflug am Wasserfall', description: 'Echte Luftaufnahme mit Ihnen im Mittelpunkt — ganz ohne Stativ oder fremde Hilfe.', poster: SHOWCASE_MEDIA.waterfall.poster, videoSrc: SHOWCASE_MEDIA.waterfall.video, alt: 'Drohnenaufnahme an einem Wasserfall auf Madeira' },
      ],
    },
    contrast: {
      eyebrow: 'Der Unterschied',
      title: 'Wetter- & Content-Guide statt Standard-Bustour',
      standardTitle: 'Standardtour oder auf gut Glück',
      standardItems: [
        'Starrer Zeitplan — selbst wenn am Gipfel Null Sicht herrscht.',
        'Ankunft an Hotspots genau zur Stoßzeit mit Dutzenden Bussen.',
        'Gehetzte 5-Minuten-Stopps und schnelle Handy-Selfies im Gedränge.',
        'Stress mit steilen Bergstraßen, Parkplätzen und falscher Tageszeit.',
      ],
      alexTitle: 'Unterwegs mit Alex',
      alexItems: [
        'Live-Webcam- und Wettercheck vor Abfahrt — wir fahren dorthin, wo das Licht stimmt.',
        'Kluges Timing durch Nord-, Süd- und Berg-Mikroklimata ohne Massen.',
        'Sie genießen den Moment, während ich legale, filmreife Drohnenaufnahmen mache.',
        'Rohdaten am nächsten Tag; fertige Reels oder 4K-Clips nach Absprache möglich.',
      ],
    },
    about: {
      eyebrow: 'Über mich',
      title: 'Hi, ich bin Alex',
      paragraphs: [
        'Ich lebe auf Madeira und habe Madeira Live Cams gebaut, weil das Wetter hier 15 Autominuten entfernt komplett anders sein kann. Ich beobachte Kameras, Wind und Licht jeden Tag.',
        'Mich interessieren keine abgehakten Standardtouren. Ich bringe Sie zum richtigen Zeitpunkt an den richtigen Ort — und halte das Erlebnis aus der Luft fest.',
      ],
      facts: [
        { label: 'Gruppe', value: '1 bis 8 Personen (100 % privat, nur Ihre Gruppe)' },
        { label: 'Fahrzeug', value: 'Mein 5-Sitzer (bis 4 Gäste) oder gemieteter 9-Sitzer-Minivan (5–8 Gäste)' },
        { label: 'Abholung', value: 'Abholung und Rückfahrt direkt an Ihrer Unterkunft möglich' },
        { label: 'Dateien', value: 'Rohfotos & -videos am nächsten Tag; Schnitt für Reels / 4K nach Absprache' },
      ],
    },
    packagesSection: {
      eyebrow: 'Formate & Preise',
      title: 'Transparente Tagespreise ohne Überraschungen',
      subtitle: 'Alle Preise gelten für den gesamten privaten Tag — nicht pro Person.',
      transportNote:
        'Bis 4 Gäste fahren wir in meinem 5-Sitzer. Für 5–8 Gäste organisiere ich einen 9-Sitzer-Minivan — die Gesamtkosten klären wir transparent vorab.',
      items: [
        {
          id: 'day-tour',
          name: 'Insel-Tour zur besten Zeit',
          price: '€200',
          priceNote: 'pro Tag · 8 Stunden · privat',
          audience: 'Für alle, die Madeiras schönste Orte bei gutem Licht und ohne Gedränge erleben möchten.',
          features: [
            '8 Stunden private Tour in Ihrem Tempo',
            'Dynamische Route nach Live-Webcams und Wetterlage',
            'Cleveres Timing plus lokale Restaurant- und Spot-Tipps',
            'Abholung & Rückfahrt an der Unterkunft (bis 4 Gäste im eigenen Auto)',
          ],
          cta: 'Format wählen',
          inquiryLabel: 'Insel-Tour zur besten Zeit (8 Std., €200)',
        },
        {
          id: 'drone-tour',
          badge: 'Beliebteste Wahl',
          name: 'Tour + Drohnenaufnahmen',
          price: '€300',
          priceNote: 'pro Tag · 8 Stunden · Rohdaten am nächsten Tag',
          audience: 'Für Paare, Creator und Reisende, die einen starken Tag und beeindruckende Luftbilder wollen.',
          features: [
            'Alle Leistungen der 8-Stunden-Tour',
            'Drohnenaufnahmen von Ihnen an den besten Spots der Insel',
            'Entspannte Tipps für natürliche Bewegung — kein steifes Posen',
            'Alle rohen Drohnenfotos und -videos bereits am nächsten Tag',
            'Optionaler Schnitt für Reels oder 4K-Highlight-Video nach Absprache',
          ],
          cta: 'Tour mit Drohne wählen',
          inquiryLabel: 'Tour + Drohnenaufnahmen (8 Std., €300)',
        },
        {
          id: 'custom',
          name: 'Individuelle Anfrage',
          price: 'Auf Anfrage',
          priceNote: 'maßgeschneidert für Gruppe, Idee oder Videoschnitt',
          audience: 'Für Gruppen mit 5–8 Personen, Heiratsanträge, Sonnenaufgangs- oder Brand-Shoots.',
          features: [
            '9-Sitzer-Minivan für Gruppen von 5–8 Personen',
            'Sonnenaufgangs-/Sonnenuntergangs-Sessions oder mehrtägige Begleitung',
            'Individuelle Planung für Anträge, Vlogs oder Personal-Brand-Content',
            'Fertig geschnittene vertikale Reels und 4K-Videos aus einer Hand',
          ],
          cta: 'Idee besprechen',
          inquiryLabel: 'Individuelle Anfrage',
        },
      ],
    },
    stepsSection: {
      eyebrow: 'So läuft es ab',
      title: 'In vier Schritten von der Anfrage zu Ihren Aufnahmen',
      steps: [
        { num: '01', title: 'Termine & Wunsch senden', text: 'Format wählen und per WhatsApp oder Telegram schreiben: Gruppengröße, Zeitraum und Wünsche.' },
        { num: '02', title: 'Live-Wetter-Check', text: 'Am Vorabend und morgens prüfe ich Webcams und Wind für die optimale Reihenfolge.' },
        { num: '03', title: 'Entspannt erleben & filmen', text: 'Abholung an der Unterkunft. Sie genießen die Insel, ich kümmere mich um Route, Timing und Drohne.' },
        { num: '04', title: 'Material erhalten', text: 'Schon am nächsten Tag erhalten Sie den Link zu allen Rohdaten — plus Schnitt, falls vereinbart.' },
      ],
    },
    faqSection: {
      eyebrow: 'Häufige Fragen',
      title: 'Was vor der Buchung oft gefragt wird',
      items: [
        { q: 'Was passiert bei starkem Wind oder Regen?', a: 'Dank Madeiras Mikroklimata weichen wir per Live-Cams auf ruhigere, sonnige Regionen aus. Ist Fliegen inselweit unsicher, verschieben wir oder wechseln zur 200-€-Tour ohne Drohne.' },
        { q: 'Ist Drohnenfliegen auf Madeira erlaubt?', a: 'Ja, im Rahmen der portugiesischen Regeln (ANAC/AAN) und lokalen Flugzonen. Ich kenne die erlaubten, sicheren Spots.' },
        { q: 'Wir haben noch nie vor einer Kamera gestanden — klappt das?', a: 'Aus der Luft wirken natürliche Bewegungen am besten: einfach gehen, die Aussicht genießen, zusammen unterwegs sein. Ich gebe lockere Hinweise.' },
        { q: 'Welche Dateien sind im 300-€-Paket enthalten?', a: 'Alle gelungenen Rohfotos und -videos der Drohne per Download-Link am nächsten Tag. Fertige Reels oder 4K-Videos schneiden wir gern nach Absprache.' },
        { q: 'Wie funktioniert der Transport für 5–8 Personen?', a: 'Bis 4 Gäste fahren in meinem 5-Sitzer mit. Für 5–8 Gäste miete ich einen 9-Sitzer-Minivan und bestätige den Gesamtpreis vorab.' },
      ],
    },
    booking: {
      eyebrow: 'Direktkontakt zu Alex',
      title: 'Verfügbarkeit für Ihre Reise prüfen',
      subtitle: 'Wählen Sie Format und Gruppengröße — die Nachricht für WhatsApp oder Telegram wird direkt vorbereitet.',
      formatLabel: 'Format',
      guestsLabel: 'Personenzahl',
      guestsOptions: [
        { value: '1–2 Personen (Alex’ Auto)', label: '1–2 Personen (mein 5-Sitzer)' },
        { value: '3–4 Personen (Alex’ Auto)', label: '3–4 Personen (mein 5-Sitzer)' },
        { value: '5–8 Personen (9-Sitzer-Minivan)', label: '5–8 Personen (9-Sitzer-Minivan)' },
      ],
      dateLabel: 'Ungefähre Daten (optional)',
      datePlaceholder: 'z. B. 18.–22. Mai',
      noteLabel: 'Wünsche (optional)',
      notePlaceholder: 'Sonnenaufgang, Fanal, Paar-Shooting, Reels-Schnitt, Hotel in Funchal...',
      whatsappCta: 'Auf WhatsApp schreiben',
      telegramCta: 'Auf Telegram schreiben',
      directHint: 'Englisch oder Ukrainisch · persönliche Antwort von Alex',
      stickyCta: 'Termine prüfen · ab €200',
      messageIntro: 'Hi Alex! Ich interessiere mich für eine private Content-Tour auf Madeira.',
      messageFormatPrefix: 'Format:',
      messageGuestsPrefix: 'Gruppe:',
      messageDatePrefix: 'Daten:',
      messageNotePrefix: 'Wünsche:',
      messageOutro: 'Kannst du mir sagen, ob du Zeit hast und wie wir die Route planen können?',
    },
  },

  fr: {
    navLabel: 'Guide & Drone',
    seoTitle: 'Guide Privé & Film Drone à Madère — Alex',
    seoDescription:
      'Excursions privées à Madère guidées par les webcams et la lumière avec Alex. 8h dès 200 €, avec drone 4K 300 € (rushs le lendemain). Jusqu’à 8 personnes.',
    breadcrumbHome: 'Accueil',
    breadcrumbPage: 'Guide & Drone',
    hero: {
      eyebrow: 'Guide Contenu Privé · Madère',
      telemetryTag: 'ITINÉRAIRE WEBCAMS · DRONE 4K · JUSQU’À 8 PERS.',
      title: 'Madère au bon moment — et des images drone cinématiques avec vous',
      subtitle:
        'Je suis Alex, créateur de Madeira Live Cams. J’adapte votre journée aux webcams en direct et à la lumière, loin des foules, et je vous filme au drone.',
      primaryCta: 'Vérifier les disponibilités',
      secondaryCta: 'Voir les formules et tarifs',
      reassurance: 'Prise en charge à l’hôtel · jusqu’à 8 personnes · réponse directe sur WhatsApp ou Telegram',
      imageAlt: 'Falaises côtières de Madère au lever du soleil',
    },
    proofStrip: [
      { value: '8 heures', label: 'Journée privée complète à votre rythme' },
      { value: 'Webcams', label: 'Itinéraire ajusté aux nuages et à la lumière en direct' },
      { value: 'Drone 4K', label: 'Prises de vue aériennes + rushs dès le lendemain' },
      { value: '1–8 pers.', label: 'Ma voiture 5 places ou minivan 9 places pour groupes' },
    ],
    showcase: {
      eyebrow: 'Lieu + timing + lumière',
      title: 'À Madère, l’heure d’arrivée compte autant que le lieu',
      subtitle:
        'Un même belvédère à 07h00 et à 13h00 n’a rien à voir. J’organise l’ordre des arrêts selon les nuages, la brume et le soleil.',
      videoReadyNote: 'Toutes les vidéos ci-dessus ont été filmées à Madère — images réelles, aucun stock.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · AU-DESSUS DES NUAGES', title: 'Pico do Arieiro au lever du soleil', description: 'Vérification des webcams avant de monter pour capter la mer de nuages.', poster: SHOWCASE_MEDIA.pico.poster, videoSrc: SHOWCASE_MEDIA.pico.video, alt: 'Lever du soleil au-dessus des nuages au Pico do Arieiro' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · RAYONS DANS LA BRUME', title: 'Forêt de Fanal dans la brume dorée', description: 'Le créneau idéal pour les rayons de soleil dans la brume avant les cars.', poster: SHOWCASE_MEDIA.fanal.poster, videoSrc: SHOWCASE_MEDIA.fanal.video, alt: 'Rayons de soleil dans la forêt de Fanal à Madère' },
        { id: 'seixal', telemetry: '07:30 · CÔTE NORD · VAGUES DORÉES', title: 'Sable noir de Seixal à l’aube', description: 'Reflets dorés sur le sable volcanique humide et les vagues de l’Atlantique.', poster: SHOWCASE_MEDIA.seixal.poster, videoSrc: SHOWCASE_MEDIA.seixal.video, alt: 'Lever du soleil sur la plage de Seixal à Madère' },
        { id: 'waterfall', telemetry: 'DJI DRONE · CASCADE · VOUS À L’IMAGE', title: 'Prise de vue drone sur cascade', description: 'Vrai plan aérien qui vous place au cœur du décor — sans trépied ni foule.', poster: SHOWCASE_MEDIA.waterfall.poster, videoSrc: SHOWCASE_MEDIA.waterfall.video, alt: 'Prise de vue aérienne au drone sur une cascade à Madère' },
      ],
    },
    contrast: {
      eyebrow: 'Pourquoi c’est différent',
      title: 'Guide météo & contenu vs. excursion classique',
      standardTitle: 'Excursion classique ou itinéraire au hasard',
      standardItems: [
        'Programme figé même si le sommet est dans un brouillard total.',
        'Arrivée aux points de vue en pleine heure de pointe.',
        'Arrêts express de 5 minutes pour un selfie rapide au milieu de la foule.',
        'Stress des routes de montagne, du stationnement et des horaires.',
      ],
      alexTitle: 'Journée avec Alex',
      alexItems: [
        'Contrôle des webcams et de la météo avant départ — direction la meilleure lumière.',
        'Timing réfléchi entre microclimats du nord, du sud et des sommets.',
        'Vous profitez de l’instant pendant que je filme au drone dans les zones autorisées.',
        'Photos et vidéos brutes le lendemain ; montage Reels ou 4K disponible sur demande.',
      ],
    },
    about: {
      eyebrow: 'Votre guide',
      title: 'Bonjour, je suis Alex',
      paragraphs: [
        'Je vis à Madère et j’ai créé Madeira Live Cams parce qu’ici la météo change du tout au tout en 15 minutes de route. Je surveille les caméras, le vent et la lumière chaque jour.',
        'Je ne fais pas de visites standardisées au pas de course. Mon approche : vous emmener au bon endroit au bon moment et capturer votre journée au drone.',
      ],
      facts: [
        { label: 'Groupe', value: '1 à 8 personnes (100 % privé, uniquement votre groupe)' },
        { label: 'Véhicule', value: 'Ma voiture 5 places (jusqu’à 4 pers.) ou minivan 9 places loué (5–8 pers.)' },
        { label: 'Transfert', value: 'Prise en charge et retour à votre hôtel ou logement si besoin' },
        { label: 'Fichiers', value: 'Rushs photo/vidéo dès le lendemain ; montage Reels / 4K sur demande' },
      ],
    },
    packagesSection: {
      eyebrow: 'Formules & tarifs',
      title: 'Tarifs clairs par journée privée',
      subtitle: 'Prix forfaitaire pour la journée privée — jamais par personne dans un bus partagé.',
      transportNote:
        'Pour 1–4 personnes, nous voyageons dans ma voiture 5 places. Pour 5–8 personnes, j’organise un minivan 9 places avec tarif confirmé à l’avance.',
      items: [
        {
          id: 'day-tour',
          name: 'Itinéraire au Bon Moment',
          price: '€200',
          priceNote: 'par jour · 8 heures · privé',
          audience: 'Pour découvrir les plus beaux spots sous la bonne lumière, loin des foules.',
          features: [
            '8 heures d’excursion privée à votre rythme',
            'Parcours ajusté en temps réel selon les webcams et la météo',
            'Timing anti-foule + bonnes adresses locales',
            'Prise en charge et retour au logement (jusqu’à 4 pers. en voiture)',
          ],
          cta: 'Choisir cette formule',
          inquiryLabel: 'Itinéraire au Bon Moment (8h, €200)',
        },
        {
          id: 'drone-tour',
          badge: 'La plus choisie',
          name: 'Itinéraire + Film Drone',
          price: '€300',
          priceNote: 'par jour · 8 heures · rushs le lendemain',
          audience: 'Pour couples, créateurs et voyageurs qui veulent une superbe journée et des images aériennes.',
          features: [
            'Tout le contenu de la journée 8 heures',
            'Prises de vue aériennes au drone dans les meilleurs spots',
            'Indications naturelles — pas besoin de savoir poser',
            'Toutes les photos et vidéos brutes livrées dès le lendemain',
            'Montage Reels ou film 4K en option sur demande',
          ],
          cta: 'Choisir tour + drone',
          inquiryLabel: 'Itinéraire + Film Drone (8h, €300)',
        },
        {
          id: 'custom',
          name: 'Demande sur mesure',
          price: 'Sur devis',
          priceNote: 'selon votre groupe, scénario ou montage',
          audience: 'Pour groupes de 5–8 personnes, demandes en mariage, levers de soleil ou marques.',
          features: [
            'Location d’un minivan 9 places pour 5–8 personnes',
            'Sessions dédiées lever/coucher du soleil ou plusieurs jours',
            'Scénario sur mesure (demande en mariage, vlog, marque personnelle)',
            'Montage clé en main Reels verticaux et vidéo 4K horizontale',
          ],
          cta: 'Discuter du projet',
          inquiryLabel: 'Demande sur mesure',
        },
      ],
    },
    stepsSection: {
      eyebrow: 'Déroulement',
      title: 'Quatre étapes simples du message à vos images',
      steps: [
        { num: '01', title: 'Partagez vos dates', text: 'Choisissez la formule ci-dessous et écrivez sur WhatsApp ou Telegram avec votre groupe et vos envies.' },
        { num: '02', title: 'Check météo en direct', text: 'La veille et le matin même, je vérifie les webcams et le vent pour fixer le meilleur ordre.' },
        { num: '03', title: 'Profitez et filmons', text: 'Je passe vous prendre. Vous vivez la journée tranquillement pendant que je gère l’itinéraire et le drone.' },
        { num: '04', title: 'Recevez vos fichiers', text: 'Dès le lendemain vous recevez le lien avec tous les rushs — plus le montage si convenu.' },
      ],
    },
    faqSection: {
      eyebrow: 'FAQ',
      title: 'Questions fréquentes avant de réserver',
      items: [
        { q: 'Et s’il y a trop de vent ou de pluie pour le drone ?', a: 'Grâce aux microclimats de Madère, nous adaptons la route via les webcams vers les zones dégagées. Si le vent rend le vol impossible sur toute l’île, nous reportons ou passons à la formule 200 € sans drone.' },
        { q: 'Est-il légal de faire voler un drone à Madère ?', a: 'Oui, dans le respect des règles portugaises (ANAC/AAN) et des zones autorisées. Je connais les lieux sûrs et permis.' },
        { q: 'Nous n’avons pas l’habitude de poser — le rendu sera-t-il naturel ?', a: 'Au drone, le naturel fonctionne le mieux : marcher, regarder le paysage, profiter ensemble. Je vous guide simplement.' },
        { q: 'Quels fichiers sont inclus dans les 300 € ?', a: 'Toutes les photos et vidéos brutes livrées par lien dès le lendemain. Le montage Reels ou 4K peut être ajouté sur demande.' },
        { q: 'Comment cela se passe pour 5–8 personnes ?', a: 'Jusqu’à 4 personnes dans ma voiture 5 places. Pour 5–8 personnes, j’organise un minivan 9 places et nous validons le total avant réservation.' },
      ],
    },
    booking: {
      eyebrow: 'Contact direct avec Alex',
      title: 'Vérifiez les dates pour votre séjour',
      subtitle: 'Sélectionnez votre formule et votre groupe pour ouvrir un message pré-rempli sur WhatsApp ou Telegram.',
      formatLabel: 'Formule',
      guestsLabel: 'Nombre de personnes',
      guestsOptions: [
        { value: '1–2 personnes (voiture d’Alex)', label: '1–2 personnes (voiture 5 places)' },
        { value: '3–4 personnes (voiture d’Alex)', label: '3–4 personnes (voiture 5 places)' },
        { value: '5–8 personnes (minivan 9 places)', label: '5–8 personnes (location minivan 9 places)' },
      ],
      dateLabel: 'Dates approximatives (optionnel)',
      datePlaceholder: 'Ex. : 18–22 mai',
      noteLabel: 'Précisions (optionnel)',
      notePlaceholder: 'Lever du soleil, Fanal, couple, montage Reels, hôtel à Funchal...',
      whatsappCta: 'Écrire sur WhatsApp',
      telegramCta: 'Écrire sur Telegram',
      directHint: 'Anglais ou ukrainien · réponse personnelle d’Alex',
      stickyCta: 'Voir dates · dès €200',
      messageIntro: 'Bonjour Alex ! Je suis intéressé(e) par une journée guide & contenu à Madère.',
      messageFormatPrefix: 'Formule :',
      messageGuestsPrefix: 'Groupe :',
      messageDatePrefix: 'Dates :',
      messageNotePrefix: 'Notes :',
      messageOutro: 'Peux-tu me dire tes disponibilités et comment organiser l’itinéraire ?',
    },
  },

  es: {
    navLabel: 'Guía y Dron',
    seoTitle: 'Guía Privado y Grabación con Dron en Madeira — Alex',
    seoDescription:
      'Rutas privadas en Madeira guiadas por webcams y luz con Alex. 8h por 200 €, con grabación de dron 4K 300 € (archivos en bruto al día siguiente). Hasta 8 personas.',
    breadcrumbHome: 'Inicio',
    breadcrumbPage: 'Guía y Dron',
    hero: {
      eyebrow: 'Guía de Contenido Privado · Madeira',
      telemetryTag: 'RUTA POR WEBCAMS · DRON 4K · HASTA 8 PERSONAS',
      title: 'Madeira en el momento justo — y tomas de dron de cine contigo',
      subtitle:
        'Soy Alex, creador de Madeira Live Cams. Planifico tu día con cámaras en directo y la mejor luz, evitamos multitudes y, si quieres, te grabo con dron.',
      primaryCta: 'Consultar fechas libres',
      secondaryCta: 'Ver formatos y precios',
      reassurance: 'Recogida en tu alojamiento · hasta 8 personas · respuesta directa por WhatsApp o Telegram',
      imageAlt: 'Acantilados costeros de Madeira al amanecer',
    },
    proofStrip: [
      { value: '8 horas', label: 'Día privado completo a tu ritmo, sin prisas' },
      { value: 'Webcams', label: 'Ruta flexible según nubes y luz en tiempo real' },
      { value: 'Dron 4K', label: 'Tomas aéreas contigo + archivos en bruto al día siguiente' },
      { value: '1–8 pers.', label: 'Mi coche de 5 plazas o minivan de 9 plazas para grupos' },
    ],
    showcase: {
      eyebrow: 'Lugar + hora + luz',
      title: 'En Madeira importa tanto cuándo llegas como adónde vas',
      subtitle:
        'El mismo mirador a las 07:00 y a las 13:00 parece otro planeta. Ordeno las paradas según nubes, niebla y posición del sol.',
      videoReadyNote: 'Todos los vídeos de arriba están grabados en Madeira — tomas reales, cero stock.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · SOBRE LAS NUBES', title: 'Pico do Arieiro al amanecer', description: 'Revisamos el mar de nubes en las webcams antes de subir para asegurar vistas limpias.', poster: SHOWCASE_MEDIA.pico.poster, videoSrc: SHOWCASE_MEDIA.pico.video, alt: 'Amanecer sobre el mar de nubes en Pico do Arieiro' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · RAYOS EN LA NIEBLA', title: 'Bosque de Fanal en niebla soleada', description: 'El instante exacto de rayos de sol entre árboles centenarios antes de los autobuses.', poster: SHOWCASE_MEDIA.fanal.poster, videoSrc: SHOWCASE_MEDIA.fanal.video, alt: 'Rayos de sol en el bosque de Fanal en Madeira' },
        { id: 'seixal', telemetry: '07:30 · COSTA NORTE · OLAS DORADAS', title: 'Arena negra de Seixal al alba', description: 'Reflejos dorados sobre la arena volcánica húmeda y el oleaje del Atlántico.', poster: SHOWCASE_MEDIA.seixal.poster, videoSrc: SHOWCASE_MEDIA.seixal.video, alt: 'Amanecer dorado en la playa de Seixal en Madeira' },
        { id: 'waterfall', telemetry: 'DJI DRONE · CASCADA · TÚ EN PLANO', title: 'Grabación con dron en cascada', description: 'Toma aérea real contigo en el centro del paisaje — sin trípodes ni desconocidos.', poster: SHOWCASE_MEDIA.waterfall.poster, videoSrc: SHOWCASE_MEDIA.waterfall.video, alt: 'Toma aérea con dron en una cascada en Madeira' },
      ],
    },
    contrast: {
      eyebrow: 'Por qué es diferente',
      title: 'Guía de contenido y clima vs. excursión tradicional',
      standardTitle: 'Excursión estándar o improvisar',
      standardItems: [
        'Itinerario rígido aunque en la montaña no se vea nada por la niebla.',
        'Llegar a los miradores más famosos justo en hora punta.',
        'Paradas de 5 minutos para selfies con prisa entre desconocidos.',
        'Estrés por carreteras empinadas, aparcamiento y horarios.',
      ],
      alexTitle: 'Día privado con Alex',
      alexItems: [
        'Reviso webcams y previsión antes de salir — vamos donde hay mejor visibilidad y luz.',
        'Horarios pensados para los microclimas de la isla y lejos de las masas.',
        'Disfrutas el momento mientras grabo tomas de dron en zonas legales y seguras.',
        'Fotos y vídeos en bruto al día siguiente; edición de Reels o 4K bajo acuerdo.',
      ],
    },
    about: {
      eyebrow: 'Conoce a tu guía',
      title: 'Hola, soy Alex',
      paragraphs: [
        'Vivo en Madeira y creé Madeira Live Cams porque aquí el tiempo cambia por completo a 15 minutos en coche. Sigo las cámaras, el viento y la luz de la isla cada día.',
        'No hago tours en serie con prisas. Mi objetivo es llevarte al lugar ideal en el momento perfecto y capturarlo desde el aire con dron.',
      ],
      facts: [
        { label: 'Grupo', value: '1 a 8 personas (100 % privado, solo tu grupo)' },
        { label: 'Vehículo', value: 'Mi coche de 5 plazas (hasta 4 personas) o minivan de 9 plazas en alquiler (5–8)' },
        { label: 'Recogida', value: 'Recogida y regreso a tu hotel o apartamento si lo necesitas' },
        { label: 'Entrega', value: 'Fotos y vídeos en bruto al día siguiente; edición Reels / 4K a convenir' },
      ],
    },
    packagesSection: {
      eyebrow: 'Formatos y precios',
      title: 'Precios claros por día privado',
      subtitle: 'Precio total por el día privado — nunca por persona en un grupo con desconocidos.',
      transportNote:
        'De 1 a 4 personas vamos en mi coche de 5 plazas. Para 5–8 personas organizo el alquiler de una minivan de 9 plazas con total confirmado antes de reservar.',
      items: [
        {
          id: 'day-tour',
          name: 'Ruta en el Momento Justo',
          price: '€200',
          priceNote: 'por día · 8 horas · privado',
          audience: 'Para quienes quieren ver los mejores lugares con buena luz, buen tiempo y sin multitudes.',
          features: [
            '8 horas de ruta privada por Madeira a tu ritmo',
            'Recorrido dinámico según webcams en directo y clima',
            'Timing inteligente más recomendaciones locales',
            'Recogida y regreso en tu alojamiento (hasta 4 personas en mi coche)',
          ],
          cta: 'Elegir este formato',
          inquiryLabel: 'Ruta en el Momento Justo (8h, €200)',
        },
        {
          id: 'drone-tour',
          badge: 'Más elegido',
          name: 'Ruta + Grabación con Dron',
          price: '€300',
          priceNote: 'por día · 8 horas · archivos en bruto al día siguiente',
          audience: 'Para parejas, creadores y viajeros que quieren un gran día y tomas aéreas memorables.',
          features: [
            'Todo lo incluido en la Ruta de 8 horas',
            'Grabación aérea con dron contigo en los mejores paisajes',
            'Indicaciones naturales — sin poses incómodas',
            'Todas las fotos y vídeos en bruto entregados al día siguiente',
            'Edición opcional de Reels o vídeo 4K bajo acuerdo',
          ],
          cta: 'Elegir tour + dron',
          inquiryLabel: 'Ruta + Grabación con Dron (8h, €300)',
        },
        {
          id: 'custom',
          name: 'Solicitud a medida',
          price: 'A consultar',
          priceNote: 'adaptado a tu grupo, idea o edición',
          audience: 'Para grupos de 5–8 personas, pedidas de mano, amaneceres o contenido de marca.',
          features: [
            'Minivan de 9 plazas para grupos de 5–8 personas',
            'Salidas especiales de amanecer/atardecer o varios días',
            'Planificación para pedidas, vlogs o marca personal',
            'Edición llave en mano de Reels verticales y vídeo 4K horizontal',
          ],
          cta: 'Hablar de tu idea',
          inquiryLabel: 'Solicitud a medida',
        },
      ],
    },
    stepsSection: {
      eyebrow: 'Cómo funciona',
      title: 'Cuatro pasos sencillos hasta recibir tus vídeos',
      steps: [
        { num: '01', title: 'Cuéntame fechas e idea', text: 'Elige el formato y escríbeme por WhatsApp o Telegram con cuántas personas sois y qué buscáis.' },
        { num: '02', title: 'Revisamos las cámaras', text: 'La tarde anterior y por la mañana reviso nubes, viento y luz para definir el mejor orden.' },
        { num: '03', title: 'Disfrutamos y grabamos', text: 'Te recojo en tu alojamiento. Disfrutas la isla a tu ritmo mientras llevo la ruta y el dron.' },
        { num: '04', title: 'Recibes el material', text: 'Al día siguiente recibes el enlace con todas las fotos y vídeos en bruto — más la edición si la acordamos.' },
      ],
    },
    faqSection: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Dudas habituales antes de reservar',
      items: [
        { q: '¿Qué pasa si hay viento fuerte o lluvia para el dron?', a: 'En Madeira los microclimas cambian rápido: adaptamos la ruta con las webcams hacia zonas despejadas. Si volar no es seguro en toda la isla, movemos la fecha o cambiamos al formato de 200 € sin dron.' },
        { q: '¿Es legal volar dron en Madeira?', a: 'Sí, cumpliendo la normativa portuguesa (ANAC/AAN) y zonas permitidas. Conozco dónde es seguro y legal volar.' },
        { q: 'Nunca hemos posado ante una cámara — ¿quedará natural?', a: 'Con dron lo más cinematográfico es moverse con naturalidad: caminar, mirar el paisaje, disfrutar juntos. Yo te guío sin presiones.' },
        { q: '¿Qué archivos incluye el paquete de 300 €?', a: 'Todas las fotos y vídeos en bruto del dron entregados por enlace al día siguiente. Podemos añadir edición de Reels o vídeo 4K si lo deseas.' },
        { q: '¿Cómo funciona para 5–8 personas?', a: 'Hasta 4 personas viajamos en mi coche de 5 plazas. Para 5–8 personas alquilo una minivan de 9 plazas y confirmamos el precio total antes de reservar.' },
      ],
    },
    booking: {
      eyebrow: 'Contacto directo con Alex',
      title: 'Consulta fechas libres para tu viaje',
      subtitle: 'Elige formato y grupo para abrir un mensaje listo en WhatsApp o Telegram — sin compromiso.',
      formatLabel: 'Formato',
      guestsLabel: 'Personas',
      guestsOptions: [
        { value: '1–2 personas (coche de Alex)', label: '1–2 personas (mi coche de 5 plazas)' },
        { value: '3–4 personas (coche de Alex)', label: '3–4 personas (mi coche de 5 plazas)' },
        { value: '5–8 personas (minivan 9 plazas)', label: '5–8 personas (alquiler minivan 9 plazas)' },
      ],
      dateLabel: 'Fechas aproximadas (opcional)',
      datePlaceholder: 'Ej.: 18–22 de mayo',
      noteLabel: 'Detalles (opcional)',
      notePlaceholder: 'Amanecer, Fanal, pareja, edición Reels, hotel en Funchal...',
      whatsappCta: 'Escribir por WhatsApp',
      telegramCta: 'Escribir por Telegram',
      directHint: 'Inglés o ucraniano · respuesta personal de Alex',
      stickyCta: 'Ver fechas · desde €200',
      messageIntro: '¡Hola Alex! Me interesa un tour privado de contenido en Madeira.',
      messageFormatPrefix: 'Formato:',
      messageGuestsPrefix: 'Grupo:',
      messageDatePrefix: 'Fechas:',
      messageNotePrefix: 'Detalles:',
      messageOutro: '¿Me confirmas disponibilidad y cómo podríamos planificar la ruta?',
    },
  },

  pl: {
    navLabel: 'Przewodnik i Dron',
    seoTitle: 'Prywatny Przewodnik i Filmowanie Dronem na Maderze — Alex',
    seoDescription:
      'Prywatne wycieczki po Maderze pod kamery na żywo i światło z Alexem. 8 godz. 200 €, z filmowaniem dronem 4K 300 € (surowe pliki następnego dnia). Do 8 osób.',
    breadcrumbHome: 'Strona główna',
    breadcrumbPage: 'Przewodnik i Dron',
    hero: {
      eyebrow: 'Prywatny Content-Guide · Madera',
      telemetryTag: 'TRASA WG KAMER · DRON 4K · DO 8 OSÓB',
      title: 'Madera o właściwej porze — i filmowe ujęcia z drona z wami w roli głównej',
      subtitle:
        'Jestem Alex, twórca Madeira Live Cams. Planuję dzień na podstawie kamer na żywo i światła, zabieram was w topowe miejsca bez tłumów i filmuję z drona.',
      primaryCta: 'Sprawdź wolne terminy',
      secondaryCta: 'Zobacz pakiety i ceny',
      reassurance: 'Odbiór z hotelu · do 8 osób · bezpośrednia odpowiedź na WhatsApp lub Telegram',
      imageAlt: 'Klify Madery o poranku w miękkim świetle',
    },
    proofStrip: [
      { value: '8 godz.', label: 'Cały prywatny dzień w waszym tempie bez pośpiechu' },
      { value: 'Kamery', label: 'Elastyczna trasa dopasowana do chmur i światła na żywo' },
      { value: 'Dron 4K', label: 'Ujęcia z powietrza + surowe materiały już następnego dnia' },
      { value: '1–8 osób', label: 'Moje 5-osobowe auto lub 9-osobowy minivan dla grup' },
    ],
    showcase: {
      eyebrow: 'Miejsce + pora + światło',
      title: 'Na Maderze liczy się nie tylko dokąd jedziesz, ale kiedy tam jesteś',
      subtitle:
        'To samo miejsce o 07:00 i 13:00 to dwa różne światy. Układam kolejność punktów pod inwersję chmur, mgłę i kąt słońca.',
      videoReadyNote: 'Wszystkie powyższe ujęcia zostały nagrane na Maderze — prawdziwe wideo, bez stocków.',
      spots: [
        { id: 'pico', telemetry: '06:40 · 1771 M · PONAD CHMURAMI', title: 'Pico do Arieiro o wschodzie słońca', description: 'Sprawdzamy morze chmur na kamerach przed wyjazdem, żeby trafić w czysty wschód.', poster: SHOWCASE_MEDIA.pico.poster, videoSrc: SHOWCASE_MEDIA.pico.video, alt: 'Wschód słońca nad morzem chmur na Pico do Arieiro' },
        { id: 'fanal', telemetry: '09:15 · 1145 M · PROMIENIE WE MGLE', title: 'Las Fanal w słonecznej mgle', description: 'Idealne okno na promienie słońca między starymi drzewami zanim przyjadą autokary.', poster: SHOWCASE_MEDIA.fanal.poster, videoSrc: SHOWCASE_MEDIA.fanal.video, alt: 'Promienie słońca we mgle w lesie Fanal na Maderze' },
        { id: 'seixal', telemetry: '07:30 · PÓŁNOC · ZŁOTE FALE', title: 'Czarny piasek Seixal o świcie', description: 'Złote odbicia słońca na mokrym wulkanicznym piasku i falach Atlantyku.', poster: SHOWCASE_MEDIA.seixal.poster, videoSrc: SHOWCASE_MEDIA.seixal.video, alt: 'Złoty wschód słońca na plaży Seixal na Maderze' },
        { id: 'waterfall', telemetry: 'DJI DRONE · WODOSPAD · WY W KADRZE', title: 'Ujęcie z drona przy wodospadzie', description: 'Prawdziwe ujęcie z powietrza z wami w centrum kadru — bez statywów i tłumów.', poster: SHOWCASE_MEDIA.waterfall.poster, videoSrc: SHOWCASE_MEDIA.waterfall.video, alt: 'Ujęcie z drona przy wodospadzie na Maderze' },
      ],
    },
    contrast: {
      eyebrow: 'Na czym polega różnica',
      title: 'Przewodnik od pogody i ujęć vs. zwykła wycieczka',
      standardTitle: 'Zwykła wycieczka lub jazda w ciemno',
      standardItems: [
        'Sztywny harmonogram nawet wtedy, gdy na szczycie jest gęsta mgła.',
        'Przyjazd na znane punkty widokowe w godzinach szczytu.',
        '5 minut na szybkie selfie telefonem w tłumie.',
        'Stres związany z serpentynami, parkowaniem i wyczuciem pory dnia.',
      ],
      alexTitle: 'Wyjazd z Alexem',
      alexItems: [
        'Sprawdzam kamery na żywo i prognozę przed wyjazdem — jedziemy tam, gdzie jest najlepsze światło.',
        'Mądry timing między mikroklimatami północy, południa i gór bez tłumów.',
        'Cieszycie się chwilą, a ja filmuję was dronem w bezpiecznych i legalnych strefach.',
        'Surowe zdjęcia i wideo następnego dnia; montaż Reels lub 4K na życzenie.',
      ],
    },
    about: {
      eyebrow: 'Poznaj przewodnika',
      title: 'Cześć, jestem Alex',
      paragraphs: [
        'Mieszkam na Maderze i stworzyłem Madeira Live Cams, bo pogoda 15 minut dalej potrafi zmienić się z deszczu w pełne słońce. Codziennie obserwuję kamery, wiatr i światło na wyspie.',
        'Nie robię masowych wycieczek „do odhaczenia”. Zależy mi na tym, żebyście zobaczyli Maderę w najlepszym momencie i wrócili z ujęciami z drona jak z filmu.',
      ],
      facts: [
        { label: 'Grupa', value: '1 do 8 osób (100% prywatnie, tylko wasza ekipa)' },
        { label: 'Transport', value: 'Moje auto 5-osobowe (do 4 osób) lub wynajęty minivan 9-osobowy (5–8 osób)' },
        { label: 'Odbiór', value: 'Odbiór i powrót pod hotel lub apartament, jeśli potrzebujecie' },
        { label: 'Materiały', value: 'Surowe pliki następnego dnia; montaż Reels / 4K po uzgodnieniu' },
      ],
    },
    packagesSection: {
      eyebrow: 'Pakiety i ceny',
      title: 'Przejrzyste ceny za cały prywatny dzień',
      subtitle: 'Podana cena dotyczy całego prywatnego dnia — nie jednej osoby w grupie z obcymi.',
      transportNote:
        'Dla 1–4 osób jedziemy moim 5-osobowym autem. Dla grupy 5–8 osób organizuję wynajem 9-osobowego minivana — pełną kwotę ustalamy z góry.',
      items: [
        {
          id: 'day-tour',
          name: 'Trasa o Właściwej Porze',
          price: '€200',
          priceNote: 'za dzień · 8 godzin · prywatnie',
          audience: 'Dla osób, które chcą zobaczyć najpiękniejsze miejsca przy świetnej pogodzie i bez tłumów.',
          features: [
            '8 godzin prywatnej wycieczki po Maderze w waszym tempie',
            'Dynamiczna trasa według kamer na żywo i światła',
            'Sprawdzony timing plus lokalne polecenia miejsc i restauracji',
            'Odbiór i odwiezienie do noclegu (do 4 osób moim autem)',
          ],
          cta: 'Wybierz ten pakiet',
          inquiryLabel: 'Trasa o Właściwej Porze (8 godz., €200)',
        },
        {
          id: 'drone-tour',
          badge: 'Najczęściej wybierany',
          name: 'Trasa + Filmowanie Dronem',
          price: '€300',
          priceNote: 'za dzień · 8 godzin · surowe pliki następnego dnia',
          audience: 'Dla par, twórców i podróżników, którzy chcą świetnego dnia i mocnych ujęć z powietrza.',
          features: [
            'Wszystko z 8-godzinnej trasy pod pogodę i światło',
            'Filmowanie was dronem w najpiękniejszych lokalizacjach',
            'Naturalne wskazówki w ruchu — bez sztywnego pozowania',
            'Wszystkie surowe zdjęcia i nagrania z drona już następnego dnia',
            'Opcjonalny montaż Reels lub filmu 4K po uzgodnieniu',
          ],
          cta: 'Wybierz trasę + drona',
          inquiryLabel: 'Trasa + Filmowanie Dronem (8 godz., €300)',
        },
        {
          id: 'custom',
          name: 'Zapytanie indywidualne',
          price: 'Indywidualnie',
          priceNote: 'dopasowane do grupy, scenariusza lub montażu',
          audience: 'Dla grup 5–8 osób, zaręczyn, sesji o wschodzie słońca lub contentu dla marki.',
          features: [
            'Organizacja 9-osobowego minivana dla 5–8 osób',
            'Wyjazdy na wschód/zachód słońca lub kilkudniowa opieka',
            'Scenariusz pod zaręczyny, vlog lub markę osobistą',
            'Gotowy montaż pionowych Reels i poziomego wideo 4K',
          ],
          cta: 'Omów pomysł',
          inquiryLabel: 'Zapytanie indywidualne',
        },
      ],
    },
    stepsSection: {
      eyebrow: 'Jak to działa',
      title: 'Cztery proste kroki od wiadomości do gotowych plików',
      steps: [
        { num: '01', title: 'Napisz termin i plan', text: 'Wybierz pakiet poniżej i napisz na WhatsApp lub Telegram: ile osób, kiedy jesteście i co was kręci.' },
        { num: '02', title: 'Sprawdzamy kamery', text: 'Dzień wcześniej i rano analizuję chmury, wiatr i światło, żeby ułożyć najlepszą kolejność miejsc.' },
        { num: '03', title: 'Jedziemy i filmujemy', text: 'Odbieram was z hotelu. Wy cieszycie się wyspą, ja ogarniam trasę, timing i ujęcia z drona.' },
        { num: '04', title: 'Otrzymujecie pliki', text: 'Już następnego dnia wysyłam link ze wszystkimi surowymi zdjęciami i wideo — plus montaż, jeśli ustaliliśmy.' },
      ],
    },
    faqSection: {
      eyebrow: 'FAQ',
      title: 'Najczęstsze pytania przed rezerwacją',
      items: [
        { q: 'Co jeśli w dniu wycieczki będzie silny wiatr lub deszcz?', a: 'Na Maderze mikroklimat zmienia się co kilkanaście kilometrów — dopasowujemy trasę według kamer. Jeśli loty będą niebezpieczne na całej wyspie, przełożymy dzień albo wybierzemy opcję za 200 € bez drona.' },
        { q: 'Czy latanie dronem na Maderze jest legalne?', a: 'Tak, zgodnie z portugalskimi przepisami (ANAC/AAN) i strefami lotów. Znam dozwolone i bezpieczne miejsca.' },
        { q: 'Nie umiemy pozować przed kamerą — czy wyjdzie naturalnie?', a: 'Z drona najlepiej wygląda naturalny ruch: spacer, trzymanie się za ręce, podziwianie widoków. Podpowiem proste ujęcia bez stresu.' },
        { q: 'Jakie pliki są w cenie 300 €?', a: 'Wszystkie udane surowe zdjęcia i klipy wideo z drona wysyłane linkiem już następnego dnia. Montaż Reels lub 4K możemy dodać po uzgodnieniu.' },
        { q: 'Jak wygląda transport dla 5–8 osób?', a: 'Do 4 gości jedziemy moim 5-osobowym autem. Dla 5–8 osób wynajmuję 9-osobowy minivan i wcześniej potwierdzamy pełną cenę.' },
      ],
    },
    booking: {
      eyebrow: 'Bezpośredni kontakt z Alexem',
      title: 'Sprawdź wolne terminy na swój pobyt',
      subtitle: 'Wybierz pakiet i wielkość grupy — przycisk otworzy gotową wiadomość w WhatsApp lub Telegram.',
      formatLabel: 'Pakiet',
      guestsLabel: 'Liczba osób',
      guestsOptions: [
        { value: '1–2 osoby (auto Alexa)', label: '1–2 osoby (moje 5-osobowe auto)' },
        { value: '3–4 osoby (auto Alexa)', label: '3–4 osoby (moje 5-osobowe auto)' },
        { value: '5–8 osób (minivan 9-osobowy)', label: '5–8 osób (wynajem minivana 9-os.)' },
      ],
      dateLabel: 'Orientacyjne daty (opcjonalnie)',
      datePlaceholder: 'Np. 18–22 maja',
      noteLabel: 'Uwagi (opcjonalnie)',
      notePlaceholder: 'Wschód słońca, Fanal, para, montaż Reels, hotel w Funchal...',
      whatsappCta: 'Napisz na WhatsApp',
      telegramCta: 'Napisz na Telegram',
      directHint: 'Po angielsku lub ukraińsku · osobista odpowiedź Alexa',
      stickyCta: 'Sprawdź terminy · od €200',
      messageIntro: 'Cześć Alex! Interesuje mnie prywatny content-tour na Maderze.',
      messageFormatPrefix: 'Pakiet:',
      messageGuestsPrefix: 'Grupa:',
      messageDatePrefix: 'Termin:',
      messageNotePrefix: 'Uwagi:',
      messageOutro: 'Daj znać, czy masz wolny termin i jak najlepiej zaplanować trasę.',
    },
  },
};
