import type { Locale } from './i18n/config';

export type HubSeoCopy = {
  title: string;
  description: string;
  guidesHeading: string;
  guidesIntro: string;
};

export type LiveCamsGuideCopy = {
  heading: string;
  intro: string;
  regions: Array<{ title: string; body: string }>;
  faqHeading: string;
  faqs: Array<{ question: string; answer: string }>;
};

export const breadcrumbNavLabels: Record<Locale, { home: string; liveCams: string; locations: string }> = {
  en: { home: 'Home', liveCams: 'Live Webcams', locations: 'Locations' },
  pt: { home: 'Início', liveCams: 'Webcams em direto', locations: 'Locais' },
  de: { home: 'Start', liveCams: 'Live-Webcams', locations: 'Orte' },
  fr: { home: 'Accueil', liveCams: 'Webcams en direct', locations: 'Lieux' },
  es: { home: 'Inicio', liveCams: 'Webcams en directo', locations: 'Lugares' },
  pl: { home: 'Start', liveCams: 'Kamery na żywo', locations: 'Miejsca' },
  uk: { home: 'Головна', liveCams: 'Живі вебкамери', locations: 'Локації' },
  ru: { home: 'Главная', liveCams: 'Онлайн-камеры', locations: 'Локации' }
};

export const trailAvailabilitySeo: Record<Locale, HubSeoCopy> = {
  en: {
    title: 'Madeira PR Trail Availability & SIMplifica Slots (PR1–PR18)',
    description: 'Check live 7–60 day SIMplifica booking slots for official Madeira PR hiking trails (PR1, PR6, PR8, PR9, PR11, PR13) with weather per entry window.',
    guidesHeading: 'Popular Madeira PR trail guides',
    guidesIntro: 'Read route details, coordinates, weather tips, and nearby webcams before booking your SIMplifica entry slot:',
  },
  pt: {
    title: 'Trilhos PR Madeira: Vagas e Disponibilidade SIMplifica',
    description: 'Consulte vagas oficiais no SIMplifica para os trilhos PR da Madeira (PR1, PR6, PR8, PR9, PR11, PR13) nos próximos 7 a 60 dias com previsão por horário.',
    guidesHeading: 'Guias dos trilhos PR mais procurados na Madeira',
    guidesIntro: 'Veja detalhes do percurso, mapa, dicas de meteorologia e webcams próximas antes de reservar no SIMplifica:',
  },
  de: {
    title: 'Madeira PR Wanderwege: SIMplifica-Slots & Verfügbarkeit',
    description: 'Prüfen Sie freie SIMplifica-Zeitfenster für offizielle Madeira PR-Wanderwege (PR1, PR6, PR8, PR9, PR11, PR13) für 7–60 Tage inkl. Wetter pro Zeitfenster.',
    guidesHeading: 'Beliebte PR-Wanderweg-Guides auf Madeira',
    guidesIntro: 'Entdecken Sie Routeninfos, Koordinaten, Wettertipps und nahe Webcams vor Ihrer SIMplifica-Buchung:',
  },
  fr: {
    title: 'Sentiers PR Madère : Disponibilité & Créneaux SIMplifica',
    description: 'Vérifiez les créneaux officiels SIMplifica des sentiers PR de Madère (PR1, PR6, PR8, PR9, PR11, PR13) sur 7 à 60 jours avec météo par horaire.',
    guidesHeading: 'Guides des sentiers PR populaires à Madère',
    guidesIntro: 'Consultez les détails, coordonnées, conseils météo et webcams proches avant de réserver votre créneau SIMplifica :',
  },
  es: {
    title: 'Rutas PR Madeira: Plazas y Disponibilidad SIMplifica',
    description: 'Consulta plazas libres en SIMplifica para rutas PR oficiales de Madeira (PR1, PR6, PR8, PR9, PR11, PR13) de 7 a 60 días con el tiempo por horario.',
    guidesHeading: 'Guías de las rutas PR más populares de Madeira',
    guidesIntro: 'Revisa detalles de la ruta, coordenadas, consejos de tiempo y webcams cercanas antes de reservar en SIMplifica:',
  },
  pl: {
    title: 'Szlaki PR Madera: Dostępność i Sloty SIMplifica (PR1–PR18)',
    description: 'Sprawdź wolne sloty SIMplifica na oficjalne szlaki PR na Maderze (PR1, PR6, PR8, PR9, PR11, PR13) na 7–60 dni wraz z prognozą pogody na godzinę.',
    guidesHeading: 'Popularne przewodniki po szlakach PR na Maderze',
    guidesIntro: 'Sprawdź szczegóły trasy, współrzędne, pogodę i najbliższe kamery przed rezerwacją wejścia w SIMplifica:',
  },
  uk: {
    title: 'Маршрути PR Мадейри: вільні слоти SIMplifica (PR1–PR18)',
    description: 'Перевіряйте вільні слоти SIMplifica для офіційних маршрутів PR на Мадейрі (PR1, PR6, PR8, PR9, PR11, PR13) на 7–60 днів із прогнозом погоди по годинах.',
    guidesHeading: 'Гіди по популярних маршрутах PR на Мадейрі',
    guidesIntro: 'Перегляньте опис маршруту, координати, поради щодо погоди й найближчі камери перед бронюванням у SIMplifica:',
  },
  ru: {
    title: 'Маршруты PR Мадейры: свободные слоты SIMplifica (PR1–PR18)',
    description: 'Проверяйте свободные слоты SIMplifica для официальных маршрутов PR на Мадейре (PR1, PR6, PR8, PR9, PR11, PR13) на 7–60 дней с прогнозом погоды по часам.',
    guidesHeading: 'Гиды по популярным маршрутам PR на Мадейре',
    guidesIntro: 'Посмотрите описание маршрута, координаты, советы по погоде и ближайшие камеры перед бронированием в SIMplifica:',
  }
};

export const POPULAR_PR_GUIDES = [
  { slug: 'pico-do-arieiro', label: 'PR1 · Pico do Arieiro' },
  { slug: 'pico-ruivo', label: 'PR1.2 · Pico Ruivo' },
  { slug: 'pr6-25-fontes', label: 'PR6 · Levada das 25 Fontes' },
  { slug: 'pr6-levada-do-risco', label: 'PR6.1 · Levada do Risco' },
  { slug: 'ponta-de-sao-lourenco', label: 'PR8 · Ponta de São Lourenço' },
  { slug: 'pr9-levada-do-caldeirao-verde', label: 'PR9 · Caldeirão Verde' },
  { slug: 'pr11-vereda-dos-balcoes', label: 'PR11 · Vereda dos Balcões' },
  { slug: 'pr13-vereda-do-fanal', label: 'PR13 · Vereda do Fanal' },
] as const;

export const liveCamsGuideCopy: Record<Locale, LiveCamsGuideCopy> = {
  en: {
    heading: 'How to use Madeira live webcams for microclimate planning',
    intro: 'Madeira has sharp microclimates: one coast can sit under low cloud while another valley 20 minutes away has clear sun. Check cameras by elevation and coast before driving.',
    regions: [
      {
        title: 'Mountains & Sunrise Peaks',
        body: 'Check Pico do Arieiro (1,818 m), Achada do Teixeira (1,592 m), Eira do Serrado, and Rabaçal to see if summits sit above a sea of clouds or inside fog.',
      },
      {
        title: 'South & West Coast',
        body: 'Funchal Pontinha, Ponta do Sol, Ribeira Brava, and Calheta Beach usually get the highest sunshine hours and warmest afternoon sea conditions.',
      },
      {
        title: 'North & East Coast + Airport',
        body: 'Check Madeira Airport (FNC) for runway visibility and wind, plus Seixal, Porto Moniz, Boaventura, and Machico before heading to north-coast pools or beaches.',
      },
    ],
    faqHeading: 'Madeira webcams FAQ',
    faqs: [
      {
        question: 'Which webcam shows Madeira Airport (Funchal FNC) landings live?',
        answer: 'Open our dedicated Madeira Airport (FNC) live webcam page to watch the 24/7 runway stream alongside current IPMA wind warnings and recent landing history.',
      },
      {
        question: 'How can I check if Pico do Arieiro or Bica da Cana is above the clouds?',
        answer: 'Combine the Pico do Arieiro and Rabaçal live cameras with the hourly cloud-height and sunrise visibility forecasts on our Pico do Arieiro and Bica da Cana guides.',
      },
    ],
  },
  pt: {
    heading: 'Como usar as webcams da Madeira para planear por microclima',
    intro: 'A Madeira tem microclimas muito distintos: uma encosta pode estar encoberta enquanto a costa oposta a 20 minutos tem sol limpo. Compare câmaras por altitude e costa antes de sair.',
    regions: [
      {
        title: 'Montanha e Nascer do Sol',
        body: 'Veja o Pico do Arieiro (1 818 m), Achada do Teixeira (1 592 m), Eira do Serrado e Rabaçal para confirmar se os cumes estão acima das nuvens ou com nevoeiro.',
      },
      {
        title: 'Costa Sul e Oeste',
        body: 'Funchal Pontinha, Ponta do Sol, Ribeira Brava e Praia da Calheta concentram geralmente mais horas de sol e mar mais calmo.',
      },
      {
        title: 'Costa Norte, Leste e Aeroporto',
        body: 'Consulte o Aeroporto da Madeira (FNC) para pista e vento, e Seixal, Porto Moniz, Boaventura e Machico antes de seguir para o norte ou leste.',
      },
    ],
    faqHeading: 'Perguntas frequentes sobre webcams na Madeira',
    faqs: [
      {
        question: 'Qual é a webcam em direto do Aeroporto da Madeira (FNC)?',
        answer: 'Abra a página da webcam do Aeroporto da Madeira (FNC) para ver a pista em direto 24h juntamente com os avisos de vento IPMA e o histórico de aterragens.',
      },
      {
        question: 'Como confirmar se o Pico do Arieiro ou a Bica da Cana estão acima das nuvens?',
        answer: 'Combine as câmaras do Pico do Arieiro e do Rabaçal com a previsão horária de nuvens e nascer do sol nos nossos guias do Pico do Arieiro e da Bica da Cana.',
      },
    ],
  },
  de: {
    heading: 'Madeira Live-Webcams richtig für Mikroklima-Planung nutzen',
    intro: 'Madeira besitzt starke Mikroklimata: Während an einer Küste Wolken hängen, scheint 20 Minuten entfernt oft die Sonne. Vergleichen Sie Kameras nach Höhe und Küste vor der Abfahrt.',
    regions: [
      {
        title: 'Berge & Sonnenaufgang',
        body: 'Prüfen Sie Pico do Arieiro (1.818 m), Achada do Teixeira (1.592 m), Eira do Serrado und Rabaçal, um freie Sicht über dem Wolkenmeer oder Nebel zu erkennen.',
      },
      {
        title: 'Süd- & Westküste',
        body: 'Funchal Pontinha, Ponta do Sol, Ribeira Brava und Calheta Beach bieten meist die meisten Sonnenstunden und milderes Strandwetter.',
      },
      {
        title: 'Nord- & Ostküste + Flughafen',
        body: 'Sehen Sie die Landebahn am Flughafen Madeira (FNC) sowie Seixal, Porto Moniz, Boaventura und Machico vor Ausflügen in den Norden oder Osten.',
      },
    ],
    faqHeading: 'Häufige Fragen zu Madeira-Webcams',
    faqs: [
      {
        question: 'Welche Webcam zeigt Landungen am Flughafen Madeira (FNC) live?',
        answer: 'Auf unserer Seite zur Flughafen-Madeira-Webcam (FNC) sehen Sie den 24/7-Livestream der Landebahn zusammen mit aktuellen IPMA-Windwarnungen.',
      },
      {
        question: 'Wie prüfe ich, ob Pico do Arieiro oder Bica da Cana über den Wolken liegen?',
        answer: 'Kombinieren Sie die Kameras Pico do Arieiro und Rabaçal mit der stündlichen Wolken- und Sonnenaufgangsprognose auf unseren Guides zu Pico do Arieiro und Bica da Cana.',
      },
    ],
  },
  fr: {
    heading: 'Comment utiliser les webcams de Madère selon les microclimats',
    intro: 'Madère présente des microclimats marqués : une côte peut être nuageuse tandis qu’une vallée à 20 minutes profite du soleil. Vérifiez les caméras par altitude avant de partir.',
    regions: [
      {
        title: 'Montagnes & Lever du soleil',
        body: 'Consultez Pico do Arieiro (1 818 m), Achada do Teixeira (1 592 m), Eira do Serrado et Rabaçal pour voir si les sommets dominent la mer de nuages.',
      },
      {
        title: 'Côte Sud & Ouest',
        body: 'Funchal Pontinha, Ponta do Sol, Ribeira Brava et Calheta Beach offrent généralement le meilleur ensoleillement de l’île.',
      },
      {
        title: 'Côte Nord, Est & Aéroport',
        body: 'Vérifiez l’aéroport de Madère (FNC) pour la piste et le vent, ainsi que Seixal, Porto Moniz, Boaventura et Machico avant vos trajets.',
      },
    ],
    faqHeading: 'Questions fréquentes sur les webcams de Madère',
    faqs: [
      {
        question: 'Quelle webcam montre la piste de l’aéroport de Madère (FNC) en direct ?',
        answer: 'Ouvrez notre page webcam de l’aéroport de Madère (FNC) pour regarder la piste 24h/24 avec les alertes vent IPMA et le suivi des atterrissages.',
      },
      {
        question: 'Comment savoir si le Pico do Arieiro ou Bica da Cana sont au-dessus des nuages ?',
        answer: 'Associez les webcams du Pico do Arieiro et de Rabaçal aux prévisions horaires de nuages sur nos guides Pico do Arieiro et Bica da Cana.',
      },
    ],
  },
  es: {
    heading: 'Cómo usar las webcams de Madeira para planificar por microclima',
    intro: 'Madeira tiene microclimas muy marcados: una costa puede estar cubierta mientras otra a 20 minutos tiene sol. Compara cámaras por altitud y vertiente antes de conducir.',
    regions: [
      {
        title: 'Montañas y Amanecer',
        body: 'Consulta Pico do Arieiro (1.818 m), Achada do Teixeira (1.592 m), Eira do Serrado y Rabaçal para comprobar si las cumbres están sobre el mar de nubes.',
      },
      {
        title: 'Costa Sur y Oeste',
        body: 'Funchal Pontinha, Ponta do Sol, Ribeira Brava y Calheta Beach suelen concentrar más horas de sol y mar más tranquilo.',
      },
      {
        title: 'Costa Norte, Este y Aeropuerto',
        body: 'Revisa el Aeropuerto de Madeira (FNC) para pista y viento, junto con Seixal, Porto Moniz, Boaventura y Machico antes de ir al norte o al este.',
      },
    ],
    faqHeading: 'Preguntas frecuentes sobre webcams de Madeira',
    faqs: [
      {
        question: '¿Qué webcam muestra en directo la pista del Aeropuerto de Madeira (FNC)?',
        answer: 'Abre nuestra página de la webcam del Aeropuerto de Madeira (FNC) para ver la pista 24/7 junto con avisos de viento IPMA e historial de aterrizajes.',
      },
      {
        question: '¿Cómo comprobar si Pico do Arieiro o Bica da Cana están sobre las nubes?',
        answer: 'Combina las cámaras de Pico do Arieiro y Rabaçal con las previsiones horarias de nubes en nuestras guías de Pico do Arieiro y Bica da Cana.',
      },
    ],
  },
  pl: {
    heading: 'Jak planować dzień na Maderze z kamerami na żywo',
    intro: 'Madera ma wyraźne mikroklimaty: jedna część wyspy bywa w chmurach, podczas gdy 20 minut dalej świeci słońce. Przed wyjazdem porównaj kamery według wysokości i wybrzeża.',
    regions: [
      {
        title: 'Góry i Wschód Słońca',
        body: 'Sprawdź Pico do Arieiro (1818 m), Achada do Teixeira (1592 m), Eira do Serrado i Rabaçal, aby ocenić morze chmur i mgłę w górach.',
      },
      {
        title: 'Południe i Zachód',
        body: 'Funchal Pontinha, Ponta do Sol, Ribeira Brava i Calheta Beach mają zwykle najwięcej słońca i spokojniejsze warunki nad oceanem.',
      },
      {
        title: 'Północ, Wschód i Lotnisko',
        body: 'Sprawdź kamerę lotniska Madera (FNC) oraz Seixal, Porto Moniz, Boaventura i Machico przed wycieczką na północ lub wschód wyspy.',
      },
    ],
    faqHeading: 'Najczęstsze pytania o kamery na Maderze',
    faqs: [
      {
        question: 'Która kamera pokazuje na żywo pas lotniska na Maderze (FNC)?',
        answer: 'Otwórz naszą stronę kamery lotniska na Maderze (FNC), aby oglądać transmisję 24/7 razem z ostrzeżeniami wiatrowymi IPMA i historią lądowań.',
      },
      {
        question: 'Jak sprawdzić, czy Pico do Arieiro lub Bica da Cana są ponad chmurami?',
        answer: 'Połącz podgląd z kamer Pico do Arieiro i Rabaçal z godzinową prognozą chmur w naszych przewodnikach po Pico do Arieiro i Bica da Cana.',
      },
    ],
  },
  uk: {
    heading: 'Як планувати день на Мадейрі за онлайн-камерами та мікрокліматом',
    intro: 'На Мадейрі дуже контрастні мікроклімати: на одному узбережжі може бути хмарно, а за 20 хвилин їзди — яскраве сонце. Порівнюйте камери по висоті й сторонах острова перед виїздом.',
    regions: [
      {
        title: 'Гори та світанки',
        body: 'Перевіряйте Піку-ду-Аріейру (1 818 м), Ашада-ду-Тейшейра (1 592 м), Ейра-ду-Серраду та Рабасал, щоб побачити, чи вершини над хмарами, чи в тумані.',
      },
      {
        title: 'Південне й західне узбережжя',
        body: 'Фуншал Понтінья, Понта-ду-Сол, Рібейра-Брава та пляж Кальєта зазвичай мають найбільше сонячних годин і спокійніше море.',
      },
      {
        title: 'Північ, схід і аеропорт FNC',
        body: 'Дивіться камеру аеропорту Мадейри (FNC) для контролю вітру й посадок, а також Сейшал, Порту-Моніш, Боавентуру й Машіку перед поїздкою на північ.',
      },
    ],
    faqHeading: 'Часті запитання про вебкамери Мадейри',
    faqs: [
      {
        question: 'Яка вебкамера показує злітну смугу аеропорту Мадейри (FNC) наживо?',
        answer: 'Відкрийте сторінку камери аеропорту Мадейри (FNC), щоб дивитися трансляцію 24/7 разом із попередженнями IPMA про вітер та історією посадок.',
      },
      {
        question: 'Як перевірити, чи Піку-ду-Аріейру або Bica da Cana зараз над хмарами?',
        answer: 'Поєднуйте камери Піку-ду-Аріейру та Рабасал із погодинним прогнозом висоти хмар на наших сторінках Піку-ду-Аріейру та Bica da Cana.',
      },
    ],
  },
  ru: {
    heading: 'Как использовать онлайн-камеры Мадейры для планирования по микроклимату',
    intro: 'На Мадейре очень контрастные микроклиматические зоны: на одном побережье может быть облачно, а в 20 минутах езды — яркое солнце. Сравнивайте камеры по высоте и сторонам острова перед выездом.',
    regions: [
      {
        title: 'Горы и рассветы',
        body: 'Проверяйте Пику-ду-Ариейру (1 818 м), Ашада-ду-Тейшейра (1 592 м), Эйра-ду-Серраду и Рабасал, чтобы увидеть, находятся ли вершины над облаками или в тумане.',
      },
      {
        title: 'Южное и западное побережье',
        body: 'Фуншал Понтинья, Понта-ду-Сол, Рибейра-Брава и пляж Кальета обычно получают больше всего солнечных часов и более спокойное море.',
      },
      {
        title: 'Север, восток и аэропорт FNC',
        body: 'Смотрите камеру аэропорта Мадейры (FNC) для контроля ветра и посадок, а также Сейшал, Порту-Мониш, Боавентуру и Машику перед поездкой на север.',
      },
    ],
    faqHeading: 'Частые вопросы о вебкамерах Мадейры',
    faqs: [
      {
        question: 'Какая вебкамера показывает взлётно-посадочную полосу аэропорта Мадейры (FNC) в прямом эфире?',
        answer: 'Откройте страницу камеры аэропорта Мадейры (FNC), чтобы смотреть трансляцию 24/7 вместе с предупреждениями IPMA о ветре и историей посадок.',
      },
      {
        question: 'Как проверить, находятся ли Пику-ду-Ариейру или Bica da Cana сейчас над облаками?',
        answer: 'Сочетайте камеры Пику-ду-Ариейру и Рабасал с почасовым прогнозом высоты облаков на наших страницах Пику-ду-Ариейру и Bica da Cana.',
      },
    ],
  }
};
