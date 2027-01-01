import type { Locale } from './i18n/config';

export type ExploreHubSlug =
  | 'where-is-it-sunny-madeira'
  | 'sunrise-viewpoints'
  | 'levada-walks'
  | 'beaches-and-natural-pools'
  | 'cable-cars';

export type ExploreHubSpot = {
  slug: string;
  cameraId?: string;
  badge?: string;
};

export type ExploreHubLocaleCopy = {
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  answerFirst: string;
  faqHeading: string;
  faqs: Array<{ question: string; answer: string }>;
};

export type ExploreHubConfig = {
  slug: ExploreHubSlug;
  ctaHref: string;
  ctaLabel: Record<Locale, string>;
  spots: ExploreHubSpot[];
  copy: Record<Locale, ExploreHubLocaleCopy>;
};

export const EXPLORE_HUB_SLUGS: ExploreHubSlug[] = [
  'where-is-it-sunny-madeira',
  'sunrise-viewpoints',
  'levada-walks',
  'beaches-and-natural-pools',
  'cable-cars',
];

export const EXPLORE_HUBS: Record<ExploreHubSlug, ExploreHubConfig> = {
  'where-is-it-sunny-madeira': {
    slug: 'where-is-it-sunny-madeira',
    ctaHref: '/#weather-map',
    ctaLabel: {
      en: 'Open 7-Day Microclimate Weather Map',
      pt: 'Abrir Mapa de Microclimas (7 dias)',
      de: '7-Tage-Mikroklima-Wetterkarte öffnen',
      fr: 'Ouvrir la carte météo des microclimats',
      es: 'Abrir mapa de microclimas (7 días)',
      pl: 'Otwórz 7-dniową mapę mikroklimatu',
      uk: 'Відкрити карту мікроклімату на 7 днів',
      ru: 'Open 7-Day Microclimate Weather Map'
    },
    spots: [
      { slug: 'calheta-beach', cameraId: 'calheta-beach', badge: 'South-West Sun Belt' },
      { slug: 'anjos-waterfall', cameraId: 'ponta-do-sol', badge: 'Ponta do Sol · Sunniest' },
      { slug: 'funchal', cameraId: 'funchal-pontinha', badge: 'South Coast · Funchal' },
      { slug: 'machico-beach', cameraId: 'machico-beach', badge: 'East Coast Bay' },
      { slug: 'ponta-de-sao-lourenco', cameraId: 'canical', badge: 'Dry Eastern Peninsula' },
      { slug: 'porto-moniz-natural-pools', cameraId: 'porto-moniz', badge: 'North-West Coast' },
      { slug: 'praia-do-porto-do-seixal', cameraId: 'seixal-beach', badge: 'North Coast' },
      { slug: 'pico-do-arieiro', cameraId: 'pico-do-arieiro', badge: '1,818 m · Above Clouds' },
    ],
    copy: {
      en: {
        navLabel: 'Where Is It Sunny?',
        title: 'Where Is It Sunny in Madeira Right Now? Microclimates',
        description: 'Check where the sun is shining in Madeira right now. Compare live webcams and microclimates across Ponta do Sol, Calheta, Funchal, the north coast and peaks.',
        h1: 'Where Is It Sunny in Madeira Right Now?',
        answerFirst: 'Because Madeira’s central mountains block northeast trade winds, the south-west coast (Ponta do Sol, Calheta, Ribeira Brava) and eastern peninsula (Ponta de São Lourenço) are frequently sunny even when the north coast or Funchal hills are cloudy. Compare the 25 live webcams and Open-Meteo microclimate forecasts below before driving.',
        faqHeading: 'Madeira microclimate FAQ',
        faqs: [
          {
            question: 'Which part of Madeira is sunniest when the north is cloudy?',
            answer: 'Ponta do Sol, Madalena do Mar, and Calheta on the south-west coast sit in the island’s rain shadow and receive the highest sunshine hours year-round.',
          },
          {
            question: 'Can the mountains be sunny while Funchal is overcast?',
            answer: 'Yes. Madeira frequently has a cloud inversion between 900 m and 1,400 m, leaving Pico do Arieiro (1,818 m) and Bica da Cana (1,580 m) in bright sun above a sea of clouds.',
          },
        ],
      },
      pt: {
        navLabel: 'Onde Há Sol Agora?',
        title: 'Onde Está Sol na Madeira Agora? Microclimas e Webcams',
        description: 'Veja onde há sol na Madeira agora mesmo. Compare webcams em direto e microclimas na Ponta do Sol, Calheta, Funchal, costa norte e montanhas.',
        h1: 'Onde Está Sol na Madeira Agora?',
        answerFirst: 'As montanhas centrais da Madeira travam os ventos alísios de nordeste, deixando a costa sudoeste (Ponta do Sol, Calheta) e a ponta leste frequentemente soalheiras mesmo quando o norte está nublado. Compare abaixo as 25 webcams em direto e previsões Open-Meteo antes de sair.',
        faqHeading: 'Perguntas sobre microclimas na Madeira',
        faqs: [
          {
            question: 'Qual é a zona com mais sol na Madeira?',
            answer: 'A Ponta do Sol e a Calheta, na costa sudoeste, ficam protegidas dos ventos alísios e registam mais horas de sol durante todo o ano.',
          },
          {
            question: 'Pode haver sol nas montanhas quando há nuvens no Funchal?',
            answer: 'Sim. As inversões térmicas entre 900 m e 1 400 m deixam o Pico do Arieiro (1 818 m) e a Bica da Cana acima do mar de nuvens.',
          },
        ],
      },
      de: {
        navLabel: 'Wo scheint die Sonne?',
        title: 'Wo scheint auf Madeira gerade die Sonne? Mikroklima',
        description: 'Prüfen Sie live, wo auf Madeira gerade die Sonne scheint. Vergleichen Sie Webcams und Mikroklimas von Ponta do Sol, Calheta, Funchal, Nordküste und Gipfeln.',
        h1: 'Wo scheint auf Madeira gerade die Sonne?',
        answerFirst: 'Da Madeiras Zentralgebirge die Nordost-Passatwinde abblockt, sind die Südwestküste (Ponta do Sol, Calheta) und die Osthalbinsel oft sonnig, selbst wenn im Norden Wolken hängen. Vergleichen Sie unten 25 Live-Webcams und Open-Meteo-Prognosen.',
        faqHeading: 'Häufige Fragen zum Madeira-Mikroklima',
        faqs: [
          {
            question: 'Wo ist es auf Madeira am sonnigsten?',
            answer: 'Ponta do Sol und Calheta an der Südwestküste liegen im Regenschatten und bieten das ganze Jahr über die meisten Sonnenstunden.',
          },
          {
            question: 'Kann es in den Bergen sonnig sein, wenn Funchal bewölkt ist?',
            answer: 'Ja. Bei einer Wolkendecke zwischen 900 m und 1.400 m liegen Pico do Arieiro (1.818 m) und Bica da Cana oft strahlend über dem Wolkenmeer.',
          },
        ],
      },
      fr: {
        navLabel: 'Où est le soleil ?',
        title: 'Où fait-il soleil à Madère maintenant ? Microclimats',
        description: 'Vérifiez en direct où brille le soleil à Madère. Comparez webcams et microclimats entre Ponta do Sol, Calheta, Funchal, côte nord et sommets.',
        h1: 'Où fait-il soleil à Madère maintenant ?',
        answerFirst: 'Les montagnes centrales de Madère bloquent les alizés du nord-est : la côte sud-ouest (Ponta do Sol, Calheta) et la pointe est restent souvent ensoleillées même lorsque le nord est nuageux. Comparez nos 25 webcams en direct et prévisions Open-Meteo ci-dessous.',
        faqHeading: 'Questions fréquentes sur les microclimats',
        faqs: [
          {
            question: 'Quelle zone de Madère est la plus ensoleillée ?',
            answer: 'Ponta do Sol et Calheta sur la côte sud-ouest bénéficient du plus fort ensoleillement toute l’année.',
          },
          {
            question: 'Peut-il faire soleil en montagne si Funchal est couvert ?',
            answer: 'Oui, la mer de nuages se situe souvent entre 900 m et 1 400 m, laissant le Pico do Arieiro (1 818 m) au grand soleil.',
          },
        ],
      },
      es: {
        navLabel: '¿Dónde hace sol?',
        title: '¿Dónde hace sol en Madeira ahora? Microclimas y Cams',
        description: 'Comprueba en directo dónde brilla el sol en Madeira ahora mismo. Compara webcams y microclimas en Ponta do Sol, Calheta, Funchal, costa norte y cumbres.',
        h1: '¿Dónde hace sol en Madeira ahora mismo?',
        answerFirst: 'Las montañas centrales de Madeira frenan los vientos alisios del noreste, dejando la costa suroeste (Ponta do Sol, Calheta) y el este frecuentemente soleados aunque el norte tenga nubes. Compara abajo las 25 webcams en directo y previsiones Open-Meteo.',
        faqHeading: 'Preguntas frecuentes sobre microclimas',
        faqs: [
          {
            question: '¿Cuál es la zona más soleada de Madeira?',
            answer: 'Ponta do Sol y Calheta en la costa suroeste disfrutan del mayor número de horas de sol durante todo el año.',
          },
          {
            question: '¿Puede haber sol en las cumbres con nubes en Funchal?',
            answer: 'Sí, las inversiones de nubes entre 900 m y 1.400 m dejan Pico do Arieiro (1.818 m) y Bica da Cana soleados sobre el mar de nubes.',
          },
        ],
      },
      pl: {
        navLabel: 'Gdzie jest słońce?',
        title: 'Gdzie na Maderze jest teraz słońce? Mikroklimat',
        description: 'Sprawdź na żywo, gdzie na Maderze świeci teraz słońce. Porównaj kamery i mikroklimaty w Ponta do Sol, Calheta, Funchal, na północy i w górach.',
        h1: 'Gdzie na Maderze jest teraz słońce?',
        answerFirst: 'Centralne góry Madery zatrzymują pasaty z północnego wschodu, dzięki czemu południowy zachód (Ponta do Sol, Calheta) i wschodni półwysep często są słoneczne, gdy północ jest w chmurach. Porównaj poniżej 25 kamer na żywo i prognozy Open-Meteo.',
        faqHeading: 'Pytania o mikroklimat Madery',
        faqs: [
          {
            question: 'Gdzie na Maderze jest najbardziej słonecznie?',
            answer: 'Ponta do Sol i Calheta na południowym zachodzie mają najwięcej słonecznych godzin przez cały rok.',
          },
          {
            question: 'Czy w górach może być słońce, gdy w Funchal są chmury?',
            answer: 'Tak, inwersja chmur między 900 a 1400 m często sprawia, że na Pico do Arieiro (1818 m) świeci słońce ponad morzem chmur.',
          },
        ],
      },
      uk: {
        navLabel: 'Де зараз сонце?',
        title: 'Де зараз сонце на Мадейрі? Мікроклімат і вебкамери',
        description: 'Перевірте наживо, де зараз сонячно на Мадейрі. Порівняйте вебкамери та мікроклімат у Понта-ду-Сол, Кальєті, Фуншалі, на півночі та в горах.',
        h1: 'Де зараз сонячно на Мадейрі?',
        answerFirst: 'Центральний гірський хребет Мадейри затримує північно-східні пасати, тому південний захід (Понта-ду-Сол, Кальєта) та східний мис часто залишаються сонячними, навіть коли північ у хмарах. Порівняйте 25 живих вебкамер і прогнози Open-Meteo нижче перед виїздом.',
        faqHeading: 'Питання про мікроклімат Мадейри',
        faqs: [
          {
            question: 'Де на Мадейрі найбільше сонця?',
            answer: 'Понта-ду-Сол і Кальєта на південному заході острова мають найбільше сонячних годин упродовж усього року.',
          },
          {
            question: 'Чи може в горах бути сонце, коли у Фуншалі хмарно?',
            answer: 'Так. Хмарна інверсія на висоті 900–1 400 м часто залишає Піку-ду-Аріейру (1 818 м) і Біка-да-Кана в ясному сонці над морем хмар.',
          },
        ],
      },
      ru: {
        navLabel: 'Where Is It Sunny?',
        title: 'Where Is It Sunny in Madeira Right Now? Microclimates',
        description: 'Check where the sun is shining in Madeira right now. Compare live webcams and microclimates across Ponta do Sol, Calheta, Funchal, the north coast and peaks.',
        h1: 'Where Is It Sunny in Madeira Right Now?',
        answerFirst: 'Because Madeira’s central mountains block northeast trade winds, the south-west coast (Ponta do Sol, Calheta, Ribeira Brava) and eastern peninsula (Ponta de São Lourenço) are frequently sunny even when the north coast or Funchal hills are cloudy. Compare the 25 live webcams and Open-Meteo microclimate forecasts below before driving.',
        faqHeading: 'Madeira microclimate FAQ',
        faqs: [
          {
            question: 'Which part of Madeira is sunniest when the north is cloudy?',
            answer: 'Ponta do Sol, Madalena do Mar, and Calheta on the south-west coast sit in the island’s rain shadow and receive the highest sunshine hours year-round.',
          },
          {
            question: 'Can the mountains be sunny while Funchal is overcast?',
            answer: 'Yes. Madeira frequently has a cloud inversion between 900 m and 1,400 m, leaving Pico do Arieiro (1,818 m) and Bica da Cana (1,580 m) in bright sun above a sea of clouds.',
          },
        ],
      }
    },
  },
  'sunrise-viewpoints': {
    slug: 'sunrise-viewpoints',
    ctaHref: '/explore/pico-do-arieiro',
    ctaLabel: {
      en: 'Open 10-Day Pico do Arieiro Sunrise Radar',
      pt: 'Abrir Radar de Nascer do Sol (10 dias)',
      de: '10-Tage-Sonnenaufgangsradar öffnen',
      fr: 'Ouvrir le radar lever du soleil (10 j)',
      es: 'Abrir radar de amanecer (10 días)',
      pl: 'Otwórz 10-dniowy radar wschodu słońca',
      uk: 'Відкрити 10-денний радар світанків Піку',
      ru: 'Open 10-Day Pico do Arieiro Sunrise Radar'
    },
    spots: [
      { slug: 'pico-do-arieiro', cameraId: 'pico-do-arieiro', badge: '1,818 m · Cloud Inversion' },
      { slug: 'bica-da-cana', cameraId: 'rabacal', badge: '1,580 m · Paul da Serra' },
      { slug: 'pico-ruivo', cameraId: 'achada-do-teixeira', badge: '1,862 m · Highest Peak' },
      { slug: 'ponta-do-rosto', cameraId: 'canical', badge: 'East Cliffs · Ocean Sunrise' },
      { slug: 'miradouro-do-guindaste', cameraId: 'praia-do-faial', badge: 'North-East Glass Skywalk' },
      { slug: 'eira-do-serrado', cameraId: 'eira-do-serrado', badge: '1,095 m · Valley Views' },
    ],
    copy: {
      en: {
        navLabel: 'Sunrise Viewpoints',
        title: 'Best Madeira Sunrise Viewpoints: Cloud Forecast & Cams',
        description: 'Compare Madeira’s best sunrise viewpoints with live cloud-height forecasts and nearby webcams: Pico do Arieiro, Bica da Cana, Pico Ruivo, Ponta do Rosto.',
        h1: 'Best Madeira Sunrise Viewpoints & Live Cloud Forecast',
        answerFirst: 'For an above-the-clouds sunrise in Madeira, check cloud altitude before leaving: Pico do Arieiro (1,818 m), Bica da Cana (1,580 m), and Pico Ruivo (1,862 m) shine above inversions under 1,400 m, while Ponta do Rosto and Miradouro do Guindaste offer dramatic eastern ocean sunrises when peaks are in fog.',
        faqHeading: 'Madeira sunrise planning FAQ',
        faqs: [
          {
            question: 'What is the best alternative if Pico do Arieiro is in fog?',
            answer: 'Check Bica da Cana (1,580 m) on Paul da Serra or head to the east coast at Ponta do Rosto and Miradouro do Guindaste, which sit below the mountain cloud cap.',
          },
          {
            question: 'How early should I arrive for sunrise at Pico do Arieiro?',
            answer: 'Arrive 45–60 minutes before sunrise to secure parking at the upper lot and check our live webcam and cloud-layer forecast before driving up.',
          },
        ],
      },
      pt: {
        navLabel: 'Nascer do Sol',
        title: 'Melhores Miradouros para o Nascer do Sol na Madeira',
        description: 'Compare os melhores miradouros para o nascer do sol na Madeira com previsão de nuvens e webcams: Pico do Arieiro, Bica da Cana, Pico Ruivo e Ponta do Rosto.',
        h1: 'Melhores Miradouros para o Nascer do Sol na Madeira',
        answerFirst: 'Para ver o nascer do sol acima das nuvens na Madeira, confirme a altitude das nuvens: Pico do Arieiro (1 818 m), Bica da Cana (1 580 m) e Pico Ruivo (1 862 m) brilham sobre inversões, enquanto Ponta do Rosto e Guindaste são ideais na costa leste quando há nevoeiro na serra.',
        faqHeading: 'Perguntas sobre o nascer do sol na Madeira',
        faqs: [
          {
            question: 'Qual a melhor alternativa se o Pico do Arieiro estiver com nevoeiro?',
            answer: 'Verifique a Bica da Cana (1 580 m) ou escolha a Ponta do Rosto e o Miradouro do Guindaste na costa leste.',
          },
          {
            question: 'Com quanta antecedência chegar ao Pico do Arieiro?',
            answer: 'Chegue 45 a 60 minutos antes do nascer do sol para estacionar facilmente e confirme antes a webcam em direto.',
          },
        ],
      },
      de: {
        navLabel: 'Sonnenaufgang',
        title: 'Beste Sonnenaufgang-Spots auf Madeira & Wolkenprognose',
        description: 'Vergleichen Sie Madeiras beste Sonnenaufgang-Aussichtspunkte mit Live-Wolkenprognose und Webcams: Pico do Arieiro, Bica da Cana, Pico Ruivo, Ponta do Rosto.',
        h1: 'Beste Sonnenaufgang-Aussichtspunkte auf Madeira',
        answerFirst: 'Für einen Sonnenaufgang über den Wolken prüfen Sie vorab die Wolkenhöhe: Pico do Arieiro (1.818 m), Bica da Cana (1.580 m) und Pico Ruivo (1.862 m) liegen oft über der Inversion, während Ponta do Rosto und Guindaste klare Meer-Sonnenaufgänge im Osten bieten.',
        faqHeading: 'FAQ zum Sonnenaufgang auf Madeira',
        faqs: [
          {
            question: 'Was ist die beste Alternative bei Nebel am Pico do Arieiro?',
            answer: 'Prüfen Sie Bica da Cana (1.580 m) oder weichen Sie an die Ostküste zu Ponta do Rosto und Miradouro do Guindaste aus.',
          },
          {
            question: 'Wann sollte man am Pico do Arieiro ankommen?',
            answer: 'Planen Sie 45–60 Minuten vor Sonnenaufgang ein, um einen Parkplatz zu bekommen.',
          },
        ],
      },
      fr: {
        navLabel: 'Lever du Soleil',
        title: 'Meilleurs Spots Lever du Soleil à Madère & Nuages',
        description: 'Comparez les meilleurs points de vue pour le lever du soleil à Madère avec prévision des nuages et webcams : Pico do Arieiro, Bica da Cana, Pico Ruivo.',
        h1: 'Meilleurs Points de Vue Lever du Soleil à Madère',
        answerFirst: 'Pour un lever du soleil au-dessus des nuages, vérifiez l’altitude de la mer de nuages : Pico do Arieiro (1 818 m), Bica da Cana (1 580 m) et Pico Ruivo (1 862 m) dominent l’inversion, tandis que Ponta do Rosto et Guindaste brillent sur la côte est.',
        faqHeading: 'FAQ lever du soleil à Madère',
        faqs: [
          {
            question: 'Quelle alternative si le Pico do Arieiro est dans le brouillard ?',
            answer: 'Regardez la prévision de Bica da Cana (1 580 m) ou optez pour Ponta do Rosto et Miradouro do Guindaste sur la côte est.',
          },
          {
            question: 'Combien de temps avant le lever du soleil arriver ?',
            answer: 'Arrivez 45 à 60 minutes avant le lever du soleil pour stationner sans stress au Pico do Arieiro.',
          },
        ],
      },
      es: {
        navLabel: 'Amaneceres',
        title: 'Mejores Miradores para el Amanecer en Madeira y Nubes',
        description: 'Compara los mejores miradores para ver el amanecer en Madeira con previsión de nubes y webcams: Pico do Arieiro, Bica da Cana, Pico Ruivo y Ponta do Rosto.',
        h1: 'Mejores Miradores para el Amanecer en Madeira',
        answerFirst: 'Para ver el amanecer sobre el mar de nubes comprueba la altura de las nubes: Pico do Arieiro (1.818 m), Bica da Cana (1.580 m) y Pico Ruivo (1.862 m) destacan sobre inversiones, mientras Ponta do Rosto y Guindaste ofrecen amaneceres claros junto al océano.',
        faqHeading: 'Preguntas sobre amaneceres en Madeira',
        faqs: [
          {
            question: '¿Qué alternativa elegir si hay niebla en Pico do Arieiro?',
            answer: 'Consulta Bica da Cana (1.580 m) o baja a la costa este en Ponta do Rosto y Miradouro do Guindaste.',
          },
          {
            question: '¿Con cuánta antelación llegar a Pico do Arieiro?',
            answer: 'Llega 45–60 minutos antes del amanecer para aparcar cerca del mirador.',
          },
        ],
      },
      pl: {
        navLabel: 'Wschody Słońca',
        title: 'Najlepsze Punkty na Wschód Słońca na Maderze i Chmury',
        description: 'Porównaj najlepsze punkty widokowe na wschód słońca na Maderze z prognozą chmur i kamerami: Pico do Arieiro, Bica da Cana, Pico Ruivo, Ponta do Rosto.',
        h1: 'Najlepsze Punkty na Wschód Słońca na Maderze',
        answerFirst: 'Aby zobaczyć wschód słońca ponad chmurami, sprawdź wysokość chmur przed wyjazdem: Pico do Arieiro (1818 m), Bica da Cana (1580 m) i Pico Ruivo (1862 m) wyrastają nad inwersję, a Ponta do Rosto i Guindaste dają czyste wschody nad oceanem.',
        faqHeading: 'Pytania o wschody słońca na Maderze',
        faqs: [
          {
            question: 'Co wybrać, gdy Pico do Arieiro jest we mgle?',
            answer: 'Sprawdź Bica da Cana (1580 m) albo wschodnie wybrzeże: Ponta do Rosto i Miradouro do Guindaste.',
          },
          {
            question: 'Ile wcześniej przyjechać na Pico do Arieiro?',
            answer: 'Przyjedź 45–60 minut przed wschodem słońca, aby zająć miejsce na górnym parkingu.',
          },
        ],
      },
      uk: {
        navLabel: 'Точки для світанку',
        title: 'Найкращі точки для світанку на Мадейрі та прогноз хмар',
        description: 'Порівняйте найкращі оглядові точки для світанку на Мадейрі з прогнозом хмарності та камерами: Піку-ду-Аріейру, Біка-да-Кана, Піку-Руйву, Понта-ду-Рошту.',
        h1: 'Найкращі точки для світанку на Мадейрі',
        answerFirst: 'Щоб зловити світанок над морем хмар, перевірте висоту хмарності перед виїздом: Піку-ду-Аріейру (1 818 м), Біка-да-Кана (1 580 м) та Піку-Руйву (1 862 м) піднімаються над інверсією, а Понта-ду-Рошту й Гіндаште дають чисті світанки над океаном, коли вершини в тумані.',
        faqHeading: 'Питання про світанки на Мадейрі',
        faqs: [
          {
            question: 'Куди поїхати на світанок, якщо Піку-ду-Аріейру в тумані?',
            answer: 'Перевірте Біка-да-Кана (1 580 м) або східне узбережжя — Понта-ду-Рошту та Мірадоуру-ду-Гіндаште.',
          },
          {
            question: 'За скільки часу приїжджати на Піку-ду-Аріейру?',
            answer: 'Приїжджайте за 45–60 хвилин до сходу сонця, щоб встигнути зайняти місце на верхньому паркінгу.',
          },
        ],
      },
      ru: {
        navLabel: 'Sunrise Viewpoints',
        title: 'Best Madeira Sunrise Viewpoints: Cloud Forecast & Cams',
        description: 'Compare Madeira’s best sunrise viewpoints with live cloud-height forecasts and nearby webcams: Pico do Arieiro, Bica da Cana, Pico Ruivo, Ponta do Rosto.',
        h1: 'Best Madeira Sunrise Viewpoints & Live Cloud Forecast',
        answerFirst: 'For an above-the-clouds sunrise in Madeira, check cloud altitude before leaving: Pico do Arieiro (1,818 m), Bica da Cana (1,580 m), and Pico Ruivo (1,862 m) shine above inversions under 1,400 m, while Ponta do Rosto and Miradouro do Guindaste offer dramatic eastern ocean sunrises when peaks are in fog.',
        faqHeading: 'Madeira sunrise planning FAQ',
        faqs: [
          {
            question: 'What is the best alternative if Pico do Arieiro is in fog?',
            answer: 'Check Bica da Cana (1,580 m) on Paul da Serra or head to the east coast at Ponta do Rosto and Miradouro do Guindaste, which sit below the mountain cloud cap.',
          },
          {
            question: 'How early should I arrive for sunrise at Pico do Arieiro?',
            answer: 'Arrive 45–60 minutes before sunrise to secure parking at the upper lot and check our live webcam and cloud-layer forecast before driving up.',
          },
        ],
      }
    },
  },
  'levada-walks': {
    slug: 'levada-walks',
    ctaHref: '/trail-availability',
    ctaLabel: {
      en: 'Check Live SIMplifica PR Trail Slots',
      pt: 'Ver Vagas SIMplifica dos Trilhos PR',
      de: 'Freie SIMplifica PR-Zeitfenster prüfen',
      fr: 'Voir les créneaux SIMplifica PR',
      es: 'Ver plazas SIMplifica de rutas PR',
      pl: 'Sprawdź wolne sloty SIMplifica PR',
      uk: 'Перевірити вільні слоти SIMplifica PR',
      ru: 'Check Live SIMplifica PR Trail Slots'
    },
    spots: [
      { slug: 'pr6-25-fontes', cameraId: 'rabacal', badge: 'PR6 · Waterfalls' },
      { slug: 'pr9-levada-do-caldeirao-verde', cameraId: 'achada-do-teixeira', badge: 'PR9 · Tunnels & Falls' },
      { slug: 'ponta-de-sao-lourenco', cameraId: 'canical', badge: 'PR8 · Coastal Cliffs' },
      { slug: 'pr13-vereda-do-fanal', cameraId: 'rabacal', badge: 'PR13 · Laurel Forest' },
      { slug: 'pr11-vereda-dos-balcoes', cameraId: 'pico-do-arieiro', badge: 'PR11 · Easy Viewpoint' },
      { slug: 'pr18-levada-do-rei', cameraId: 'sao-jorge', badge: 'PR18 · Laurissilva' },
      { slug: 'levada-nova-levada-do-moinho', cameraId: 'ponta-do-sol', badge: 'South-West Waterfall' },
    ],
    copy: {
      en: {
        navLabel: 'Levada Walks & PR',
        title: 'Madeira Levada Walks (PR): Weather, Rain & SIMplifica',
        description: 'Plan Madeira’s best levada walks and PR trails with hourly rain, fog forecasts, nearby webcams, and live SIMplifica / IFCN entry slot availability.',
        h1: 'Madeira Levada Walks & Official PR Trails',
        answerFirst: 'Official Madeira PR trails (including PR1, PR6 Levada das 25 Fontes, PR8 Ponta de São Lourenço, and PR9 Caldeirão Verde) require an online entry fee and 30-minute time slot via IFCN / SIMplifica for non-residents. Check live rain, mountain fog, and open entry slots below before hiking.',
        faqHeading: 'Madeira levada & PR trail FAQ',
        faqs: [
          {
            question: 'Do I need to book Madeira PR levada walks in advance?',
            answer: 'Yes. Non-resident hikers must book a 30-minute entry slot on SIMplifica (simplifica.madeira.gov.pt). Use our Trail Availability tool to scan 7–60 days of open slots.',
          },
          {
            question: 'Which levada walk is best on a rainy day?',
            answer: 'South-west trails like Levada Nova / Levada do Moinho stay drier than north-coast valleys, while PR11 Balcões is short and easy if mountain weather is mixed.',
          },
        ],
      },
      pt: {
        navLabel: 'Levadas e PR',
        title: 'Levadas e Trilhos PR na Madeira: Tempo e SIMplifica',
        description: 'Planeie as melhores levadas e trilhos PR da Madeira com previsão de chuva, nevoeiro, webcams próximas e vagas em direto no SIMplifica / IFCN.',
        h1: 'Levadas e Trilhos Oficiais PR na Madeira',
        answerFirst: 'Os percursos oficiais PR da Madeira (PR1, PR6 25 Fontes, PR8 Ponta de São Lourenço, PR9 Caldeirão Verde) exigem reserva de horário de 30 minutos no portal SIMplifica / IFCN para não residentes. Confirme chuva, nevoeiro e vagas abaixo antes de caminhar.',
        faqHeading: 'Perguntas sobre levadas e trilhos PR',
        faqs: [
          {
            question: 'É obrigatório reservar os trilhos PR na Madeira?',
            answer: 'Sim, para não residentes é necessária reserva de taxa e horário no SIMplifica. Consulte a disponibilidade para 7 a 60 dias na nossa ferramenta.',
          },
          {
            question: 'Que levada escolher em dias com chuva?',
            answer: 'A costa sudoeste (Levada Nova / Moinho) costuma estar mais seca e o PR11 Balcões é curto e acessível.',
          },
        ],
      },
      de: {
        navLabel: 'Levadas & PR',
        title: 'Madeira Levada-Wanderungen (PR): Wetter & SIMplifica',
        description: 'Planen Sie Madeiras schönste Levadas und PR-Wanderungen mit Regen-, Nebelprognose, Webcams und freien SIMplifica / IFCN Zeitfenstern.',
        h1: 'Madeira Levada-Wanderungen & PR-Routen',
        answerFirst: 'Für offizielle PR-Wanderwege auf Madeira (PR1, PR6 25 Fontes, PR8, PR9 Caldeirão Verde) benötigen Nicht-Residenten ein 30-Minuten-Zeitfenster über SIMplifica / IFCN. Prüfen Sie unten Regen, Nebel und freie Slots vor dem Start.',
        faqHeading: 'FAQ zu Levadas & PR-Wegen auf Madeira',
        faqs: [
          {
            question: 'Muss man PR-Wanderwege auf Madeira vorab buchen?',
            answer: 'Ja, Nicht-Residenten buchen ein Zeitfenster über SIMplifica. Mit unserem Tool prüfen Sie freie Slots für die nächsten 7–60 Tage.',
          },
          {
            question: 'Welche Levada eignet sich bei wechselhaftem Wetter?',
            answer: 'Im Südwesten bleibt die Levada Nova oft trockener, und PR11 Balcões ist kurz und leicht erreichbar.',
          },
        ],
      },
      fr: {
        navLabel: 'Levadas & PR',
        title: 'Randonnées Levadas Madère (PR) : Météo & SIMplifica',
        description: 'Préparez vos randonnées levadas et sentiers PR à Madère avec pluie horaire, brouillard, webcams et créneaux SIMplifica / IFCN en direct.',
        h1: 'Levadas et Sentiers Officiels PR à Madère',
        answerFirst: 'Les sentiers officiels PR de Madère (PR1, PR6 25 Fontes, PR8, PR9 Caldeirão Verde) nécessitent la réservation d’un créneau de 30 minutes via SIMplifica / IFCN pour les non-résidents. Vérifiez la pluie, le brouillard et les créneaux ci-dessous.',
        faqHeading: 'FAQ sur les levadas et sentiers PR',
        faqs: [
          {
            question: 'Faut-il réserver les sentiers PR à Madère ?',
            answer: 'Oui, les non-résidents doivent réserver un créneau sur SIMplifica. Consultez les disponibilités sur 7 à 60 jours via notre outil dédié.',
          },
          {
            question: 'Quelle levada choisir par temps humide ?',
            answer: 'La côte sud-ouest (Levada Nova) est souvent plus sèche, et le PR11 Balcões reste court et facile.',
          },
        ],
      },
      es: {
        navLabel: 'Levadas y PR',
        title: 'Rutas de Levadas en Madeira (PR): Clima y SIMplifica',
        description: 'Planifica las mejores levadas y rutas PR de Madeira con lluvia horaria, niebla, webcams y disponibilidad en directo de plazas SIMplifica / IFCN.',
        h1: 'Levadas y Rutas Oficiales PR en Madeira',
        answerFirst: 'Las rutas oficiales PR de Madeira (PR1, PR6 25 Fontes, PR8, PR9 Caldeirão Verde) requieren reserva de franja de 30 minutos en SIMplifica / IFCN para no residentes. Consulta lluvia, niebla y plazas abiertas abajo.',
        faqHeading: 'Preguntas sobre levadas y rutas PR',
        faqs: [
          {
            question: '¿Hay que reservar las rutas PR en Madeira?',
            answer: 'Sí, los no residentes deben reservar franja horaria en SIMplifica. Puedes revisar plazas de 7 a 60 días en nuestra página de disponibilidad.',
          },
          {
            question: '¿Qué levada hacer si llueve en el norte?',
            answer: 'Levada Nova en el suroeste suele estar más seca y PR11 Balcões es corta y muy accesible.',
          },
        ],
      },
      pl: {
        navLabel: 'Lewady i PR',
        title: 'Lewady i Szlaki PR na Maderze: Pogoda i SIMplifica',
        description: 'Zaplanuj najlepsze lewady i szlaki PR na Maderze z prognozą deszczu, mgły, kamerami oraz dostępnością slotów SIMplifica / IFCN na żywo.',
        h1: 'Lewady i Oficjalne Szlaki PR na Maderze',
        answerFirst: 'Oficjalne szlaki PR na Maderze (PR1, PR6 25 Fontes, PR8, PR9 Caldeirão Verde) wymagają rezerwacji 30-minutowego okna wejścia w SIMplifica / IFCN dla nierezydentów. Sprawdź opady, mgłę i wolne sloty poniżej.',
        faqHeading: 'Pytania o lewady i szlaki PR',
        faqs: [
          {
            question: 'Czy trzeba wcześniej rezerwować szlaki PR na Maderze?',
            answer: 'Tak, turyści rezerwują godzinę wejścia w SIMplifica. Nasze narzędzie pozwala sprawdzić wolne terminy na 7–60 dni.',
          },
          {
            question: 'Jaką lewadę wybrać przy gorszej pogodzie?',
            answer: 'Południowo-zachodnia Levada Nova bywa bardziej sucha, a PR11 Balcões to krótki i łatwy spacer.',
          },
        ],
      },
      uk: {
        navLabel: 'Левади та PR',
        title: 'Левади і маршрути PR на Мадейрі: погода та SIMplifica',
        description: 'Плануйте найкращі левади та маршрути PR на Мадейрі з прогнозом дощу, туману, камерами й живими слотами бронювання SIMplifica / IFCN.',
        h1: 'Левади та офіційні маршрути PR на Мадейрі',
        answerFirst: 'Для відвідування офіційних маршрутів PR на Мадейрі (PR1, PR6 25 Фонтеш, PR8, PR9 Кальдейран-Верде) нерезидентам потрібне онлайн-бронювання 30-хвилинного слоту в SIMplifica / IFCN. Перевірте опади, туман і вільні слоти нижче перед виходом.',
        faqHeading: 'Питання про левади та маршрути PR',
        faqs: [
          {
            question: 'Чи потрібно заздалегідь бронювати маршрути PR?',
            answer: 'Так, туристи бронюють часове вікно на SIMplifica. У нашому інструменті завантаженості можна перевірити вільні слоти на 7–60 днів уперед.',
          },
          {
            question: 'Яку леваду обрати в дощову погоду?',
            answer: 'На південному заході (Levada Nova) зазвичай сухіше, а PR11 Balcões — короткий і зручний маршрут за мінливої погоди.',
          },
        ],
      },
      ru: {
        navLabel: 'Levada Walks & PR',
        title: 'Madeira Levada Walks (PR): Weather, Rain & SIMplifica',
        description: 'Plan Madeira’s best levada walks and PR trails with hourly rain, fog forecasts, nearby webcams, and live SIMplifica / IFCN entry slot availability.',
        h1: 'Madeira Levada Walks & Official PR Trails',
        answerFirst: 'Official Madeira PR trails (including PR1, PR6 Levada das 25 Fontes, PR8 Ponta de São Lourenço, and PR9 Caldeirão Verde) require an online entry fee and 30-minute time slot via IFCN / SIMplifica for non-residents. Check live rain, mountain fog, and open entry slots below before hiking.',
        faqHeading: 'Madeira levada & PR trail FAQ',
        faqs: [
          {
            question: 'Do I need to book Madeira PR levada walks in advance?',
            answer: 'Yes. Non-resident hikers must book a 30-minute entry slot on SIMplifica (simplifica.madeira.gov.pt). Use our Trail Availability tool to scan 7–60 days of open slots.',
          },
          {
            question: 'Which levada walk is best on a rainy day?',
            answer: 'South-west trails like Levada Nova / Levada do Moinho stay drier than north-coast valleys, while PR11 Balcões is short and easy if mountain weather is mixed.',
          },
        ],
      }
    },
  },
  'beaches-and-natural-pools': {
    slug: 'beaches-and-natural-pools',
    ctaHref: '/live-cams',
    ctaLabel: {
      en: 'Watch All Coastal & Beach Live Cams',
      pt: 'Ver Todas as Webcams de Praias',
      de: 'Alle Strand- & Küsten-Webcams ansehen',
      fr: 'Voir toutes les webcams plages & côtes',
      es: 'Ver todas las webcams de playas',
      pl: 'Zobacz wszystkie kamery z plaż',
      uk: 'Дивитися всі пляжні вебкамери',
      ru: 'Watch All Coastal & Beach Live Cams'
    },
    spots: [
      { slug: 'porto-moniz-natural-pools', cameraId: 'porto-moniz', badge: 'Volcanic Lava Pools' },
      { slug: 'praia-do-porto-do-seixal', cameraId: 'seixal-beach', badge: 'Black Sand Beach' },
      { slug: 'calheta-beach', cameraId: 'calheta-beach', badge: 'Golden Sand · Sheltered' },
      { slug: 'machico-beach', cameraId: 'machico-beach', badge: 'Golden Sand · East Bay' },
      { slug: 'ribeira-brava-beach', cameraId: 'ribeira-brava', badge: 'South Coast' },
      { slug: 'prainha-do-canical', cameraId: 'canical', badge: 'Natural Sand Cove' },
    ],
    copy: {
      en: {
        navLabel: 'Beaches & Pools',
        title: 'Madeira Beaches & Natural Pools: Live Cams & Weather',
        description: 'Check Madeira’s best beaches and volcanic natural pools with live webcams and ocean conditions: Porto Moniz, Seixal black sand beach, Calheta and Machico.',
        h1: 'Madeira Beaches & Volcanic Natural Pools',
        answerFirst: 'Madeira combines sheltered golden-sand beaches on the south and east coasts (Calheta, Machico) with dramatic volcanic lava pools and black sand on the north coast (Porto Moniz, Seixal). Always check live ocean webcams below before swimming on the north coast, where Atlantic swells can temporarily close natural pools.',
        faqHeading: 'Madeira swimming & pools FAQ',
        faqs: [
          {
            question: 'Which beaches in Madeira are safest when Atlantic waves are big?',
            answer: 'Calheta Beach and Machico Beach have protective breakwaters, keeping water calm even when north-coast surf is rough.',
          },
          {
            question: 'Can I check if Porto Moniz natural pools are open before driving?',
            answer: 'Yes — watch our live Porto Moniz Pools webcam to see real-time swell height and whether waves are breaking over the lava walls.',
          },
        ],
      },
      pt: {
        navLabel: 'Praias e Piscinas',
        title: 'Praias e Piscinas Naturais da Madeira: Webcams e Mar',
        description: 'Veja as melhores praias e piscinas naturais da Madeira com webcams em direto e estado do mar: Porto Moniz, Seixal, Calheta e Machico.',
        h1: 'Praias e Piscinas Naturais da Madeira',
        answerFirst: 'A Madeira junta praias abrigadas de areia dourada no sul e leste (Calheta, Machico) com piscinas vulcânicas e areia preta no norte (Porto Moniz, Seixal). Confirme sempre as webcams em direto abaixo antes de nadar na costa norte.',
        faqHeading: 'Perguntas sobre praias e piscinas naturais',
        faqs: [
          {
            question: 'Quais as praias mais abrigadas quando há ondulação forte?',
            answer: 'As praias da Calheta e de Machico têm molhes de proteção que mantêm o mar calmo.',
          },
          {
            question: 'Como saber se o mar permite nadar em Porto Moniz?',
            answer: 'Consulte a nossa webcam em direto das Piscinas de Porto Moniz para avaliar a ondulação em tempo real.',
          },
        ],
      },
      de: {
        navLabel: 'Strände & Pools',
        title: 'Madeira Strände & Naturpools: Live-Webcams & Wetter',
        description: 'Entdecken Sie Madeiras schönste Strände und Lava-Naturpools mit Live-Webcams und Seegang: Porto Moniz, Seixal Schwarzsandstrand, Calheta und Machico.',
        h1: 'Madeira Strände & Vulkanische Naturpools',
        answerFirst: 'Madeira bietet geschützte Sandstrände im Süden und Osten (Calheta, Machico) sowie vulkanische Naturpools und schwarzen Sand im Norden (Porto Moniz, Seixal). Prüfen Sie vor dem Schwimmen im Norden die Live-Webcams unten.',
        faqHeading: 'FAQ zu Stränden & Naturpools',
        faqs: [
          {
            question: 'Welche Strände sind bei starkem Atlantik-Wellengang sicher?',
            answer: 'Calheta und Machico sind durch Wellenbrecher geschützt und bleiben meist ruhig.',
          },
          {
            question: 'Kann man den Seegang in Porto Moniz live prüfen?',
            answer: 'Ja, über unsere Live-Webcam der Porto-Moniz-Naturpools sehen Sie sofort die aktuelle Wellenhöhe.',
          },
        ],
      },
      fr: {
        navLabel: 'Plages & Piscines',
        title: 'Plages et Piscines Naturelles à Madère : Webcams',
        description: 'Découvrez les meilleures plages et piscines naturelles de Madère avec webcams en direct : Porto Moniz, plage de sable noir de Seixal, Calheta et Machico.',
        h1: 'Plages et Piscines Naturelles de Madère',
        answerFirst: 'Madère réunit des plages abritées de sable doré au sud et à l’est (Calheta, Machico) et des piscines volcaniques ainsi que du sable noir au nord (Porto Moniz, Seixal). Vérifiez toujours la houle via les webcams ci-dessous avant de vous baigner au nord.',
        faqHeading: 'FAQ plages et piscines naturelles',
        faqs: [
          {
            question: 'Quelles plages sont les plus calmes par forte houle ?',
            answer: 'Calheta et Machico disposent de digues de protection qui gardent l’eau calme.',
          },
          {
            question: 'Peut-on vérifier l’état de la mer à Porto Moniz en direct ?',
            answer: 'Oui, notre webcam en direct des piscines de Porto Moniz montre la houle en temps réel.',
          },
        ],
      },
      es: {
        navLabel: 'Playas y Piscinas',
        title: 'Playas y Piscinas Naturales de Madeira: Webcams y Mar',
        description: 'Descubre las mejores playas y piscinas naturales volcánicas de Madeira con webcams en directo: Porto Moniz, Seixal, Calheta y Machico.',
        h1: 'Playas y Piscinas Naturales de Madeira',
        answerFirst: 'Madeira combina playas protegidas de arena dorada en el sur y este (Calheta, Machico) con piscinas volcánicas y arena negra en el norte (Porto Moniz, Seixal). Revisa las webcams en directo abajo antes de bañarte en la costa norte.',
        faqHeading: 'Preguntas sobre playas y piscinas',
        faqs: [
          {
            question: '¿Qué playas son más tranquilas cuando hay oleaje fuerte?',
            answer: 'Calheta y Machico cuentan con espigones que mantienen el agua protegida.',
          },
          {
            question: '¿Puedo ver el oleaje en Porto Moniz antes de ir?',
            answer: 'Sí, nuestra webcam en directo de las piscinas de Porto Moniz muestra el estado del mar al instante.',
          },
        ],
      },
      pl: {
        navLabel: 'Plaże i Baseny',
        title: 'Plaże i Baseny Naturalne na Maderze: Kamery na Żywo',
        description: 'Sprawdź najlepsze plaże i wulkaniczne baseny naturalne na Maderze z kamerami na żywo: Porto Moniz, czarna plaża Seixal, Calheta i Machico.',
        h1: 'Plaże i Wulkaniczne Baseny Naturalne Madery',
        answerFirst: 'Madera łączy osłonięte piaszczyste plaże na południu i wschodzie (Calheta, Machico) z wulkanicznymi basenami i czarnym piaskiem na północy (Porto Moniz, Seixal). Przed kąpielą na północy sprawdź fale na kamerach na żywo poniżej.',
        faqHeading: 'Pytania o plaże i baseny naturalne',
        faqs: [
          {
            question: 'Które plaże są najspokojniejsze przy dużych falach?',
            answer: 'Calheta i Machico są chronione falochronami, dzięki czemu woda pozostaje tam spokojna.',
          },
          {
            question: 'Czy można sprawdzić fale w Porto Moniz przed wyjazdem?',
            answer: 'Tak, kamera na żywo z basenów Porto Moniz pokazuje aktualną wysokość fal.',
          },
        ],
      },
      uk: {
        navLabel: 'Пляжі та басейни',
        title: 'Пляжі та природні басейни Мадейри: вебкамери і хвилі',
        description: 'Перевірте найкращі пляжі та вулканічні басейни Мадейри з живими вебкамерами й умовами океану: Порту-Моніш, чорний пляж Сейшал, Кальєта і Машіку.',
        h1: 'Пляжі та вулканічні басейни Мадейри',
        answerFirst: 'На Мадейрі поєднуються захищені піщані пляжі півдня та сходу (Кальєта, Машіку) і вулканічні лавові басейни з чорним пляжем на півночі (Порту-Моніш, Сейшал). Перед купанням на північному узбережжі обов’язково перевіряйте хвилі на живих камерах нижче.',
        faqHeading: 'Питання про пляжі та басейни Мадейри',
        faqs: [
          {
            question: 'Які пляжі найспокійніші, коли в океані великі хвилі?',
            answer: 'Кальєта та Машіку захищені хвилерізами, тому вода там залишається спокійною навіть за шторму на півночі.',
          },
          {
            question: 'Як перевірити стан хвиль у басейнах Порту-Моніш?',
            answer: 'Відкрийте нашу живу вебкамеру басейнів Порту-Моніш, щоб оцінити хвилі в реальному часі перед поїздкою.',
          },
        ],
      },
      ru: {
        navLabel: 'Beaches & Pools',
        title: 'Madeira Beaches & Natural Pools: Live Cams & Weather',
        description: 'Check Madeira’s best beaches and volcanic natural pools with live webcams and ocean conditions: Porto Moniz, Seixal black sand beach, Calheta and Machico.',
        h1: 'Madeira Beaches & Volcanic Natural Pools',
        answerFirst: 'Madeira combines sheltered golden-sand beaches on the south and east coasts (Calheta, Machico) with dramatic volcanic lava pools and black sand on the north coast (Porto Moniz, Seixal). Always check live ocean webcams below before swimming on the north coast, where Atlantic swells can temporarily close natural pools.',
        faqHeading: 'Madeira swimming & pools FAQ',
        faqs: [
          {
            question: 'Which beaches in Madeira are safest when Atlantic waves are big?',
            answer: 'Calheta Beach and Machico Beach have protective breakwaters, keeping water calm even when north-coast surf is rough.',
          },
          {
            question: 'Can I check if Porto Moniz natural pools are open before driving?',
            answer: 'Yes — watch our live Porto Moniz Pools webcam to see real-time swell height and whether waves are breaking over the lava walls.',
          },
        ],
      }
    },
  },
  'cable-cars': {
    slug: 'cable-cars',
    ctaHref: '/cameras',
    ctaLabel: {
      en: 'Browse All Madeira Locations',
      pt: 'Ver Todos os Locais da Madeira',
      de: 'Alle Orte auf Madeira entdecken',
      fr: 'Explorer tous les lieux de Madère',
      es: 'Explorar todos los lugares de Madeira',
      pl: 'Przeglądaj wszystkie miejsca na Maderze',
      uk: 'Переглянути всі локації Мадейри',
      ru: 'Browse All Madeira Locations'
    },
    spots: [
      { slug: 'achadas-da-cruz-cable-car', cameraId: 'porto-moniz', badge: 'Steepest Cliff Descent' },
      { slug: 'faja-dos-padres', cameraId: 'camara-de-lobos', badge: 'Cliff Lift & Beach' },
      { slug: 'monte-palace-tropical-garden', cameraId: 'funchal-pontinha', badge: 'Funchal → Monte' },
      { slug: 'cabo-girao-skywalk', cameraId: 'camara-de-lobos', badge: 'Rancho Cable Car Nearby' },
    ],
    copy: {
      en: {
        navLabel: 'Cable Cars',
        title: 'Madeira Cable Cars: Wind Status, Viewpoints & Guides',
        description: 'Plan Madeira’s scenic cable cars (Achadas da Cruz, Fajã dos Padres, Funchal–Monte, Rancho) with live wind, visibility forecasts, and nearby webcams.',
        h1: 'Madeira Cable Cars & Cliff Lifts',
        answerFirst: 'Madeira’s dramatic cliffside cable cars — including Achadas da Cruz (one of Europe’s steepest descents), Fajã dos Padres, and Funchal–Monte — can pause during strong coastal gusts. Check live wind, cloud cover, and nearby webcams below before driving.',
        faqHeading: 'Madeira cable cars FAQ',
        faqs: [
          {
            question: 'Can wind close Madeira’s coastal cable cars?',
            answer: 'Yes, exposed northwest cable cars like Achadas da Cruz may temporarily pause in high winds. Check our hourly wind & visibility forecast before driving out.',
          },
          {
            question: 'Which cable car is closest to Funchal?',
            answer: 'The Funchal–Monte cable car departs directly from Funchal Old Town up to Monte Palace Tropical Garden.',
          },
        ],
      },
      pt: {
        navLabel: 'Teleféricos',
        title: 'Teleféricos da Madeira: Vento, Miradouros e Guias',
        description: 'Planeie a visita aos teleféricos da Madeira (Achadas da Cruz, Fajã dos Padres, Funchal–Monte) com previsão de vento, nuvens e webcams próximas.',
        h1: 'Teleféricos e Elevadores Panorâmicos da Madeira',
        answerFirst: 'Os teleféricos nas falésias da Madeira — como Achadas da Cruz, Fajã dos Padres e Funchal–Monte — podem encerrar temporariamente com rajadas fortes. Consulte abaixo o vento, visibilidade e webcams antes de ir.',
        faqHeading: 'Perguntas sobre teleféricos na Madeira',
        faqs: [
          {
            question: 'O vento pode encerrar o Teleférico das Achadas da Cruz?',
            answer: 'Sim, rajadas fortes na costa noroeste podem suspender o funcionamento. Consulte a previsão horária de vento antes da viagem.',
          },
          {
            question: 'Qual o teleférico mais próximo do Funchal?',
            answer: 'O Teleférico do Funchal parte da Zona Velha diretamente para o Monte e o Jardim Tropical Monte Palace.',
          },
        ],
      },
      de: {
        navLabel: 'Seilbahnen',
        title: 'Madeira Seilbahnen: Wind, Aussichtspunkte & Tipps',
        description: 'Planen Sie Madeiras spektakuläre Seilbahnen (Achadas da Cruz, Fajã dos Padres, Funchal–Monte) mit Live-Wind, Sichtprognose und Webcams.',
        h1: 'Seilbahnen & Klippenlifte auf Madeira',
        answerFirst: 'Madeiras steile Küstenseilbahnen — darunter Achadas da Cruz, Fajã dos Padres und Funchal–Monte — können bei starken Böen pausieren. Prüfen Sie unten Wind, Wolken und nahe Webcams vor der Fahrt.',
        faqHeading: 'FAQ zu Seilbahnen auf Madeira',
        faqs: [
          {
            question: 'Schließen Seilbahnen auf Madeira bei starkem Wind?',
            answer: 'Ja, besonders an der Nordwestküste (Achadas da Cruz) kann starker Wind zu kurzen Pausen führen.',
          },
          {
            question: 'Welche Seilbahn liegt direkt in Funchal?',
            answer: 'Die Seilbahn Funchal–Monte startet in der Altstadt von Funchal bis zum Monte Palace Tropical Garden.',
          },
        ],
      },
      fr: {
        navLabel: 'Téléphériques',
        title: 'Téléphériques de Madère : Vent, Vues & Guides',
        description: 'Préparez vos visites des téléphériques de Madère (Achadas da Cruz, Fajã dos Padres, Funchal–Monte) avec prévisions de vent, visibilité et webcams.',
        h1: 'Téléphériques et Ascenseurs Panoramiques de Madère',
        answerFirst: 'Les téléphériques vertigineux de Madère — Achadas da Cruz, Fajã dos Padres, Funchal–Monte — peuvent s’arrêter en cas de fortes rafales. Vérifiez le vent et les webcams ci-dessous avant de partir.',
        faqHeading: 'FAQ téléphériques à Madère',
        faqs: [
          {
            question: 'Le vent peut-il fermer le téléphérique d’Achadas da Cruz ?',
            answer: 'Oui, de fortes rafales sur la côte nord-ouest peuvent suspendre temporairement le service.',
          },
          {
            question: 'Quel téléphérique part du centre de Funchal ?',
            answer: 'Le téléphérique Funchal–Monte relie la vieille ville au jardin tropical de Monte Palace.',
          },
        ],
      },
      es: {
        navLabel: 'Teleféricos',
        title: 'Teleféricos de Madeira: Viento, Miradores y Guías',
        description: 'Planifica los teleféricos panorámicos de Madeira (Achadas da Cruz, Fajã dos Padres, Funchal–Monte) con previsión de viento, visibilidad y webcams.',
        h1: 'Teleféricos y Ascensores Panorámicos de Madeira',
        answerFirst: 'Los teleféricos de acantilado de Madeira — como Achadas da Cruz, Fajã dos Padres y Funchal–Monte — pueden detenerse con rachas fuertes de viento. Consulta abajo el viento y las webcams antes de ir.',
        faqHeading: 'Preguntas sobre teleféricos en Madeira',
        faqs: [
          {
            question: '¿Puede cerrar el teleférico de Achadas da Cruz por viento?',
            answer: 'Sí, rachas intensas en la costa noroeste pueden pausar temporalmente el servicio.',
          },
          {
            question: '¿Qué teleférico sale desde Funchal?',
            answer: 'El teleférico Funchal–Monte sale desde el casco antiguo hasta el Jardín Tropical Monte Palace.',
          },
        ],
      },
      pl: {
        navLabel: 'Kolejki linowe',
        title: 'Kolejki Linowe na Maderze: Wiatr, Widoki i Przewodnik',
        description: 'Zaplanuj przejazd kolejkami linowymi na Maderze (Achadas da Cruz, Fajã dos Padres, Funchal–Monte) z prognozą wiatru, widoczności i kamerami.',
        h1: 'Kolejki Linowe i Windy Klifowe na Maderze',
        answerFirst: 'Spektakularne kolejki klifowe na Maderze — Achadas da Cruz, Fajã dos Padres i Funchal–Monte — mogą wstrzymywać kursy przy silnych porywach wiatru. Sprawdź wiatr i kamery poniżej przed wyjazdem.',
        faqHeading: 'Pytania o kolejki linowe na Maderze',
        faqs: [
          {
            question: 'Czy wiatr może zamknąć kolejkę Achadas da Cruz?',
            answer: 'Tak, silne porywy na północnym zachodzie potrafią chwilowo wstrzymać przejazdy.',
          },
          {
            question: 'Która kolejka startuje w Funchal?',
            answer: 'Kolejka Funchal–Monte kursuje ze starego miasta prosto do ogrodu Monte Palace.',
          },
        ],
      },
      uk: {
        navLabel: 'Канатні дороги',
        title: 'Канатні дороги Мадейри: вітер, оглядові точки і гіди',
        description: 'Плануйте поїздку на канатні дороги Мадейри (Ашадаш-да-Круш, Фажа-душ-Падреш, Фуншал–Монте) з прогнозом вітру, видимості та вебкамерами.',
        h1: 'Канатні дороги та скельні підйомники Мадейри',
        answerFirst: 'Скельні канатні дороги Мадейри — зокрема Ашадаш-да-Круш (один із найкрутіших спусків Європи), Фажа-душ-Падреш та Фуншал–Монте — можуть призупиняти роботу за сильних поривів вітру. Перевірте вітер і найближчі камери нижче перед поїздкою.',
        faqHeading: 'Питання про канатні дороги Мадейри',
        faqs: [
          {
            question: 'Чи може сильний вітер зупинити канатну дорогу Ашадаш-да-Круш?',
            answer: 'Так, на відкритому північно-західному узбережжі сильні пориви вітру можуть тимчасово призупинити роботу канатки.',
          },
          {
            question: 'Яка канатна дорога розташована у Фуншалі?',
            answer: 'Канатна дорога Фуншал–Монте стартує зі Старого міста просто до тропічного саду Monte Palace.',
          },
        ],
      },
      ru: {
        navLabel: 'Cable Cars',
        title: 'Madeira Cable Cars: Wind Status, Viewpoints & Guides',
        description: 'Plan Madeira’s scenic cable cars (Achadas da Cruz, Fajã dos Padres, Funchal–Monte, Rancho) with live wind, visibility forecasts, and nearby webcams.',
        h1: 'Madeira Cable Cars & Cliff Lifts',
        answerFirst: 'Madeira’s dramatic cliffside cable cars — including Achadas da Cruz (one of Europe’s steepest descents), Fajã dos Padres, and Funchal–Monte — can pause during strong coastal gusts. Check live wind, cloud cover, and nearby webcams below before driving.',
        faqHeading: 'Madeira cable cars FAQ',
        faqs: [
          {
            question: 'Can wind close Madeira’s coastal cable cars?',
            answer: 'Yes, exposed northwest cable cars like Achadas da Cruz may temporarily pause in high winds. Check our hourly wind & visibility forecast before driving out.',
          },
          {
            question: 'Which cable car is closest to Funchal?',
            answer: 'The Funchal–Monte cable car departs directly from Funchal Old Town up to Monte Palace Tropical Garden.',
          },
        ],
      }
    },
  },
};
