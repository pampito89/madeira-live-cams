import type { Locale } from './config';

export type ArchiveHighlight = {
  date: string;
  title: string;
  summary: string;
  href: string;
  linkLabel: string;
  cameraHref?: string;
  cameraLabel?: string;
};

export type MadeiraIn2006Copy = {
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  authorLabel: string;
  authorName: string;
  publishedLabel: string;
  publishedDateFormatted: string;
  stats: Array<{
    value: string;
    label: string;
  }>;
  introHeading: string;
  introP1BeforeLink: string;
  introP1LinkText: string;
  introP1AfterLink: string;
  introP2BeforeArchive: string;
  introP2ArchiveLinkText: string;
  introP2AfterArchive: string;
  introP3BeforeWayback: string;
  introP3WaybackLinkText: string;
  introP3AfterWayback: string;
  thenNowHeading: string;
  thenNowLead: string;
  thenNowCards: Array<{
    tag: string;
    title: string;
    text: string;
    cameraHref: string;
    cameraLabel: string;
  }>;
  archiveHeading: string;
  archiveLead: string;
  archiveHighlights: ArchiveHighlight[];
  todayHeading: string;
  todayP1BeforeLink: string;
  todayP1LinkText: string;
  todayP1AfterLink: string;
  todayP2BeforeArchive: string;
  todayP2ArchiveLinkText: string;
  todayP2AfterArchive: string;
  ctaHeading: string;
  ctaText: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
};

const EN_COPY: MadeiraIn2006Copy = {
  navLabel: 'Madeira in 2006',
  seoTitle: 'Madeira in 2006: Looking Back Through the First Blog About Madeira',
  seoDescription:
    'What Madeira looked like in 2006–2012 through the returned archive of Madeira Blog (madeirablog.eu) — and how the same airport, Funchal and mountain roads look on live webcams today.',
  eyebrow: 'Explore Madeira · Island Archive & Live View',
  h1: 'Madeira in 2006: How the Island Looked Before Low-Cost Flights and Live Webcams',
  lead: 'Every day we watch Madeira unfold in real time across live webcams — landings over the runway pillars, mist drifting over the peaks, and Funchal waking up along the bay. Reading the recently restored 2006–2012 archive of Madeira Blog feels like opening a time capsule from a quieter island.',
  authorLabel: 'Author',
  authorName: 'Madeira Live Cams Editorial',
  publishedLabel: 'Published',
  publishedDateFormatted: 'December 27, 2026',
  stats: [
    { value: 'Feb 2006', label: 'Launch of Madeira Blog, the first blog about Madeira' },
    { value: '143 posts', label: 'Original 2006–2012 entries restored at their original URLs' },
    { value: '2.4M → 5.4M', label: 'Madeira Airport annual passengers: 2006 vs 2025' },
  ],
  introHeading: 'A 2006 time capsule back online',
  introP1BeforeLink: 'Started in February 2006, ',
  introP1LinkText: 'Madeira Blog',
  introP1AfterLink:
    ' is the first blog about Madeira. Between 2006 and February 2012, its author, Don Amaro, documented everyday island life — local festivals, mountain roads, new flight routes, and the small details that rarely made it into printed travel brochures. Then the blog went quiet.',
  introP2BeforeArchive: 'In November 2026, the site returned with its ',
  introP2ArchiveLinkText: 'full archive of 143 posts from 2006–2012',
  introP2AfterArchive:
    ' back online at their original addresses, preserved with Don Amaro’s original byline.',
  introP3BeforeWayback: 'You can even verify its 2006 roots directly in the ',
  introP3WaybackLinkText: 'Internet Archive snapshot from August 27, 2006',
  introP3AfterWayback:
    ', which preserves August 2006 entries signed by Don Amaro.',
  thenNowHeading: '2006 on the page vs. today on live webcams',
  thenNowLead:
    'What makes the old posts genuinely interesting to read today is comparing what changed — and what stayed unmistakably Madeira.',
  thenNowCards: [
    {
      tag: 'Runway & arrivals',
      title: '2.4 million passengers then, 5.4 million in 2025',
      text: 'In February 2007, Don Amaro reported that Madeira’s aviation market was opening to low-cost carriers, adding a “Latest Update!” that easyJet would launch regular flights in October 2007. Today, passenger numbers have more than doubled, and the runway extension pillars once nominated among the island’s wonders are one of the most watched sights on our cameras.',
      cameraHref: '/cameras/madeira-airport',
      cameraLabel: 'Watch Madeira Airport (FNC) live',
    },
    {
      tag: 'Daily life in Funchal',
      title: 'Carrying groceries past terrace tourists',
      text: 'In one of the earliest surviving entries from March 2006, Don Amaro noted that moving to Madeira is not an endless holiday: sooner or later, you are the one walking home with grocery bags while watching visitors relax on a sunny terrace. Look at Funchal’s bay today and the same rhythm plays out from morning ferry arrivals to sunset.',
      cameraHref: '/cameras/funchal-pontinha',
      cameraLabel: 'Watch Funchal Pontinha live',
    },
    {
      tag: 'Mountain roads & wonders',
      title: 'Roller-coaster roads and timeless landscapes',
      text: 'Back in May 2006, driving across the island already felt like a roller coaster of narrow lanes, oncoming buses, and fast local drivers you were better off letting pass. A year later, islanders voted on the Seven Wonders of Madeira from 14 nominees — Funchal Cathedral, fortresses, Mercado dos Lavradores, levadas, terraced vineyards, and the giant airport runway pillars.',
      cameraHref: '/cameras/pico-do-arieiro',
      cameraLabel: 'Check Pico do Arieiro live',
    },
  ],
  archiveHeading: 'Five posts from the 2006–2007 archive worth reading',
  archiveLead:
    'Each of these original entries captures a distinct moment in how Madeira lived, drove, and welcomed travelers nearly twenty years ago.',
  archiveHighlights: [
    {
      date: 'March 25, 2006',
      title: 'Life on Madeira when you stop being a tourist',
      summary:
        'One of the earliest surviving posts on the blog: everyday reality for people who moved to the island — walking home with shopping bags while tourists sit on the terrace.',
      href: 'https://madeirablog.eu/2006/03/25/non-tourist/',
      linkLabel: 'Read the March 2006 post',
    },
    {
      date: 'May 16, 2006',
      title: 'Driving in Madeira like a roller coaster',
      summary:
        'Narrow roads, oncoming buses, and quick local drivers — with timeless practical advice to simply let faster locals pass.',
      href: 'https://madeirablog.eu/2006/05/16/madeira-easy-driving/',
      linkLabel: 'Read the driving post',
    },
    {
      date: 'February 28, 2007',
      title: 'When low-cost flights first arrived',
      summary:
        'Covering the opening of Madeira’s air travel market to budget airlines, complete with the “Latest Update!” announcing regular easyJet flights starting October 2007.',
      href: 'https://madeirablog.eu/2007/02/28/easyjet/',
      linkLabel: 'Read the easyJet update',
      cameraHref: '/cameras/madeira-airport',
      cameraLabel: 'Live FNC Airport cam',
    },
    {
      date: 'May 13, 2007',
      title: 'Voting for the Seven Wonders of Madeira',
      summary:
        'A look at the 14 local nominees, from Funchal Cathedral, fortresses, Mercado dos Lavradores, levadas, and terraced vineyards to the massive pillars supporting the extended airport runway.',
      href: 'https://madeirablog.eu/2007/05/13/seven-wonders-of-madeira/',
      linkLabel: 'Read the Seven Wonders post',
    },
    {
      date: 'October 12, 2007',
      title: 'A “blog from 1954” discovered',
      summary:
        'Don Amaro uncovered the travel diary of Frances A. Roper describing her September–October 1954 trip to Madeira, calling it a blog from 1954 — adding another half-century of island memory.',
      href: 'https://madeirablog.eu/2007/10/12/visiting-madeira-in-1954/',
      linkLabel: 'Read the 1954 diary post',
    },
  ],
  todayHeading: 'What Madeira Blog looks like today',
  todayP1BeforeLink: 'Alongside the untouched 2006–2012 archive signed by Don Amaro, ',
  todayP1LinkText: 'madeirablog.eu',
  todayP1AfterLink:
    ' now runs as a modern island guide in 10 languages — including Ukrainian — with a weekly updated Madeira events calendar, live airport weather and wind, trail status, and local guides.',
  todayP2BeforeArchive: 'If you enjoy seeing how the island felt twenty years ago before checking what the sky looks like right now, start with the ',
  todayP2ArchiveLinkText: 'Madeira Blog 2006–2012 archive',
  todayP2AfterArchive:
    ' and then switch back to our live webcams to see the same coastline, peaks, and runway in real time.',
  ctaHeading: 'See Madeira live right now',
  ctaText:
    'Compare twenty years of island history with today’s weather, cloud cover, and runway conditions across our live cameras.',
  ctaPrimaryLabel: 'Open all live webcams',
  ctaSecondaryLabel: 'Watch Madeira Airport (FNC)',
};

const UK_COPY: MadeiraIn2006Copy = {
  navLabel: 'Мадейра у 2006 році',
  seoTitle: 'Мадейра у 2006 році: яким був острів в архіві першого блогу про Мадейру',
  seoDescription:
    'Якою була Мадейра у 2006–2012 роках за відновленим архівом Madeira Blog (madeirablog.eu) — і як той самий аеропорт, Фуншал та гірські дороги виглядають на живих вебкамерах сьогодні.',
  eyebrow: 'Локації та історія · Архів острова й живий ефір',
  h1: 'Мадейра у 2006 році: яким був острів до епохи лоукостерів і живих вебкамер',
  lead: 'Щодня ми бачимо Мадейру наживо через вебкамери: посадки літаків на опорах злітної смуги, туман над гірськими перевалами й ранковий Фуншал біля океану. Нещодавно відновлений архів Madeira Blog за 2006–2012 роки читається як капсула часу — погляд на тихіший острів двадцять років тому.',
  authorLabel: 'Автор',
  authorName: 'Редакція Madeira Live Cams',
  publishedLabel: 'Опубліковано',
  publishedDateFormatted: '27 грудня 2026',
  stats: [
    { value: 'Лютий 2006', label: 'Старт Madeira Blog — першого блогу про Мадейру' },
    { value: '143 записи', label: 'Оригінальні тексти 2006–2012 років повернулися на старі адреси' },
    { value: '2,4 → 5,4 млн', label: 'Пасажиропотік аеропорту Мадейри: 2006 проти 2025 року' },
  ],
  introHeading: 'Капсула часу 2006 року знову онлайн',
  introP1BeforeLink: 'Запущений у лютому 2006 року ',
  introP1LinkText: 'Madeira Blog',
  introP1AfterLink:
    ' — перший блог про Мадейру. З 2006 по лютий 2012 року його автор Don Amaro писав про повсякденне життя острова: місцеві свята, дороги, авіарейси, новини й побутові дрібниці, які рідко потрапляли до друкованих путівників. Після лютого 2012-го блог замовк.',
  introP2BeforeArchive: 'У листопаді 2026 року сайт повернувся: ',
  introP2ArchiveLinkText: 'архів із 143 записів 2006–2012 років',
  introP2AfterArchive:
    ' знову відкритий за колишніми адресами, а старі нотатки зберегли без змін — із підписом Don Amaro.',
  introP3BeforeWayback: 'Той самий 2006 рік можна побачити на власні очі у ',
  introP3WaybackLinkText: 'знімку Internet Archive від 27 серпня 2006 року',
  introP3AfterWayback:
    ' — там збереглися серпневі записи 2006-го з підписом Don Amaro.',
  thenNowHeading: 'Мадейра 2006 року в нотатках і сьогодні на вебкамерах',
  thenNowLead:
    'Найцікавіше у старих записах — порівнювати, наскільки змінився масштаб туризму і що на острові залишилося незмінним.',
  thenNowCards: [
    {
      tag: 'Смуга та авіарейси',
      title: '2,4 млн пасажирів тоді й 5,4 млн у 2025 році',
      text: 'У лютому 2007-го блог писав, що авіаринок Мадейри відкривають для лоукостерів, і дописав «Latest Update!»: easyJet запускає регулярні рейси з жовтня 2007 року. Відтоді пасажиропотік аеропорту виріс більш ніж удвічі, а подовжена смуга на гігантських опорах стала одним із найпопулярніших ракурсів на наших камерах.',
      cameraHref: '/cameras/madeira-airport',
      cameraLabel: 'Дивитись аеропорт FNC наживо',
    },
    {
      tag: 'Побут у Фуншалі',
      title: 'З пакетами продуктів повз туристів на терасі',
      text: 'В одному з найперших збережених дописів від березня 2006 року автор писав, що переїзд на Мадейру — це не вічна відпустка: настає момент, коли ти йдеш додому з пакетами з магазину й дивишся на туристів, які відпочивають на сонячній терасі. Погляньте на бухту Фуншала сьогодні — цей ритм острова нікуди не зник.',
      cameraHref: '/cameras/funchal-pontinha',
      cameraLabel: 'Дивитись камеру Фуншала',
    },
    {
      tag: 'Гірські дороги та дива',
      title: 'Дороги як американські гірки й незмінні краєвиди',
      text: 'У травні 2006-го їзду островом уже порівнювали з американськими гірками: вузькі вулиці, автобуси назустріч і швидкі місцеві водії, яких краще просто пропустити. А за рік острів обирав «сім чудес Мадейри» серед 14 кандидатів — собору Фуншала, фортець, ринку Лаврадореш, левад, терасних виноградників і велетенських опор злітної смуги.',
      cameraHref: '/cameras/pico-do-arieiro',
      cameraLabel: 'Перевірити Піку-ду-Аріейру',
    },
  ],
  archiveHeading: 'П’ять записів 2006–2007 років, з яких варто почати',
  archiveLead:
    'Кожен із цих оригінальних постів добре передає настрій Мадейри майже двадцятирічної давнини.',
  archiveHighlights: [
    {
      date: '25 березня 2006',
      title: 'Коли Мадейра перестає бути відпусткою',
      summary:
        'Один із найраніших збережених записів: побут людей, які переїхали на острів, — нести додому пакети з продуктами, дивлячись на туристів на терасі.',
      href: 'https://madeirablog.eu/2006/03/25/non-tourist/',
      linkLabel: 'Читати запис від 25.03.2006',
    },
    {
      date: '16 травня 2006',
      title: 'Водіння на Мадейрі як американські гірки',
      summary:
        'Вузькі дороги, автобуси назустріч і темпераментні місцеві водії — з простою й досі актуальною порадою: пропускайте тих, хто поспішає.',
      href: 'https://madeirablog.eu/2006/05/16/madeira-easy-driving/',
      linkLabel: 'Читати про дороги 2006-го',
    },
    {
      date: '28 лютого 2007',
      title: 'Прихід лоукостерів та анонс easyJet',
      summary:
        'Новина про відкриття авіаринку Мадейри для бюджетних перевізників і гаряча приписка «Latest Update!»: easyJet починає регулярні рейси з жовтня 2007 року.',
      href: 'https://madeirablog.eu/2007/02/28/easyjet/',
      linkLabel: 'Читати запис про easyJet',
      cameraHref: '/cameras/madeira-airport',
      cameraLabel: 'Камера аеропорту FNC',
    },
    {
      date: '13 травня 2007',
      title: 'Вибори «Семи чудес Мадейри»',
      summary:
        'Огляд 14 кандидатів: собор Фуншала, фортеці, ринок Лаврадореш, левади, терасні виноградники та гігантські опори подовженої смуги аеропорту.',
      href: 'https://madeirablog.eu/2007/05/13/seven-wonders-of-madeira/',
      linkLabel: 'Читати про 14 кандидатів',
    },
    {
      date: '12 жовтня 2007',
      title: 'Знахідка «блогу з 1954 року»',
      summary:
        'Автор відшукав дорожній щоденник мандрівниці Frances A. Roper про поїздку на Мадейру у вересні–жовтні 1954 року й назвав його «блогом із 1954 року».',
      href: 'https://madeirablog.eu/2007/10/12/visiting-madeira-in-1954/',
      linkLabel: 'Читати історію 1954 року',
    },
  ],
  todayHeading: 'Яким Madeira Blog став сьогодні',
  todayP1BeforeLink: 'Поруч із недоторканим архівом 2006–2012 років від Don Amaro на ',
  todayP1LinkText: 'madeirablog.eu',
  todayP1AfterLink:
    ' сьогодні працюють щотижневий календар подій острова, погода й вітер в аеропорту в реальному часі, стан стежок та гіди 10 мовами, включно з українською.',
  todayP2BeforeArchive: 'Якщо цікаво відчути, чим жив острів двадцять років тому, зазирніть в ',
  todayP2ArchiveLinkText: 'архів Madeira Blog за 2006–2012 роки',
  todayP2AfterArchive:
    ', а потім повертайтеся до наших живих вебкамер — подивитися на ті самі гори, узбережжя й злітну смугу просто зараз.',
  ctaHeading: 'Подивитися на Мадейру просто зараз',
  ctaText:
    'Порівняйте архівні історії острова з тим, яка погода, хмарність і видимість над Мадейрою в цю хвилину.',
  ctaPrimaryLabel: 'Усі живі вебкамери',
  ctaSecondaryLabel: 'Камера аеропорту (FNC)',
};

export const madeiraIn2006Copy: Record<Locale, MadeiraIn2006Copy> = {
  en: EN_COPY,
  uk: UK_COPY,
  pt: EN_COPY,
  de: EN_COPY,
  fr: EN_COPY,
  es: EN_COPY,
  pl: EN_COPY,
  ru: EN_COPY
};
