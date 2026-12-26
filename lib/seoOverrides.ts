import type { Camera } from '../components/cameraData';
import type { Locale } from './i18n/config';

export type SeoMetaOverride = {
  title: string;
  description: string;
};

export type CameraSeoOverride = SeoMetaOverride & {
  localContext: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type LocationCameraBanner = {
  eyebrow: string;
  title: string;
  description: string;
  links: Array<{ href: string; label: string }>;
};

const SITE_URL = 'https://madeiralivecams.com';

const SHORT_EXPLORE_TITLE_SUFFIX: Record<Locale, string> = {
  en: 'Madeira Guide',
  pt: 'Guia Madeira',
  de: 'Madeira Guide',
  fr: 'Guide Madère',
  es: 'Guía Madeira',
  pl: 'Madera',
  uk: 'Гід Мадейрою',
};

export function shortExploreTitleSuffix(locale: Locale): string {
  return SHORT_EXPLORE_TITLE_SUFFIX[locale];
}

const CAMERA_FALLBACK_IMAGES: Record<string, string> = {
  'pico-do-arieiro': '/images/explore/pico-do-arieiro.jpg',
  'eira-do-serrado': '/images/explore/eira-do-serrado.jpg',
  'achada-do-teixeira': '/images/explore/pico-ruivo.jpg',
  boaventura: '/images/explore/miradouro-sao-cristovao.jpg',
  canical: '/images/explore/prainha-do-canical.jpg',
  machico: '/images/explore/machico-beach.jpg',
  'porto-da-cruz': '/images/explore/miradouro-da-portela.jpg',
  'praia-do-faial': '/images/explore/miradouro-do-guindaste.jpg',
  santana: '/images/explore/santana-houses.jpg',
  'santa-cruz': '/images/explore/airport_madeira.jpg',
  'santo-da-serra-golf': '/images/explore/miradouro-da-portela.jpg',
  'camara-de-lobos': '/images/explore/cabo-girao-skywalk.jpg',
  'ponta-delgada': '/images/explore/miradouro-sao-cristovao.jpg',
  'sao-jorge': '/images/explore/miradouro-sao-cristovao.jpg',
};

export function getCameraSocialImage(camera: Pick<Camera, 'id' | 'youtubeId'>): string {
  if (camera.youtubeId) {
    return `https://i.ytimg.com/vi/${camera.youtubeId}/hqdefault.jpg`;
  }
  const localPath = CAMERA_FALLBACK_IMAGES[camera.id] ?? '/images/madeira-coast-heading-v1.png';
  return `${SITE_URL}${localPath}`;
}

const CAMERA_SEO_OVERRIDES: Record<string, Record<Locale, CameraSeoOverride>> = {
  'madeira-airport': {
    en: {
      title: 'Madeira (Funchal) Airport Live Webcam (FNC) & Flights',
      description: 'Watch the Madeira Funchal Airport (FNC) runway live stream 24/7. Check current wind warnings, live arrivals, departures, and weather conditions.',
      localContext: 'Cristiano Ronaldo Madeira International Airport (FNC/LPMA) in Santa Cruz is famous for crosswinds and low coastal clouds that can delay or divert landings. Check the live runway stream alongside the wind alerts and landing history below before heading to the terminal.',
    },
    pt: {
      title: 'Webcam Aeroporto da Madeira (Funchal FNC) em Direto',
      description: 'Veja a webcam em direto da pista do Aeroporto da Madeira (FNC/Funchal). Consulte vento, avisos IPMA, chegadas e partidas em tempo real.',
      localContext: 'O Aeroporto Internacional da Madeira (FNC/LPMA), em Santa Cruz, é conhecido pelo vento cruzado e pela nebulosidade costeira que podem causar atrasos ou desvios. Combine a imagem em direto da pista com os avisos de vento e o histórico de aterragens abaixo.',
    },
    de: {
      title: 'Flughafen Madeira (Funchal FNC) Live-Webcam & Flüge',
      description: 'Live-Webcam der Landebahn am Flughafen Madeira (Funchal FNC) rund um die Uhr. Prüfen Sie Windwarnungen, Ankünfte, Abflüge und Wetter.',
      localContext: 'Der Flughafen Madeira Cristiano Ronaldo (FNC/LPMA) bei Santa Cruz ist für Seitenwind bekannt, der Landungen verzögern oder umleiten kann. Vergleichen Sie den Live-Stream der Landebahn mit den aktuellen Windwarnungen und der Flugübersicht unten.',
    },
    fr: {
      title: 'Webcam Aéroport de Madère (Funchal FNC) en Direct',
      description: 'Regardez la webcam en direct de la piste de l’aéroport de Madère (Funchal FNC) 24h/24 : vent, alertes météo, arrivées et départs en temps réel.',
      localContext: 'L’aéroport international de Madère (FNC/LPMA) à Santa Cruz est réputé pour ses vents traversiers pouvant perturber les atterrissages. Consultez le flux en direct de la piste avec les alertes vent et le suivi des vols ci-dessous.',
    },
    es: {
      title: 'Webcam Aeropuerto de Madeira (Funchal FNC) en Directo',
      description: 'Mira en directo la pista del Aeropuerto de Madeira (Funchal FNC) 24/7. Consulta avisos de viento, llegadas, salidas y el tiempo en tiempo real.',
      localContext: 'El Aeropuerto Internacional de Madeira (FNC/LPMA) en Santa Cruz es conocido por el viento lateral que puede retrasar o desviar aterrizajes. Comprueba la cámara en directo junto con los avisos meteorológicos y el historial de aterrizajes.',
    },
    pl: {
      title: 'Lotnisko Madera (Funchal FNC) Kamera na Żywo i Loty',
      description: 'Oglądaj kamerę na żywo z pasa startowego lotniska na Maderze (Funchal FNC). Sprawdź ostrzeżenia wiatrowe, przyloty, odloty i aktualną pogodę.',
      localContext: 'Międzynarodowe lotnisko na Maderze (FNC/LPMA) w Santa Cruz słynie z bocznego wiatru wpływającego na lądowania. Sprawdź transmisję na żywo razem z ostrzeżeniami IPMA i historią lądowań poniżej.',
    },
    uk: {
      title: 'Камера аеропорту Мадейри (Фуншал FNC) наживо і рейси',
      description: 'Дивіться онлайн-камеру злітної смуги аеропорту Мадейри (FNC/Фуншал) 24/7: вітер, погодні попередження, прибуття та вильоти в реальному часі.',
      localContext: 'Аеропорт Мадейри (FNC/LPMA) у Санта-Круш відомий сильним боковим вітром, через який рейси інколи затримують або перенаправляють. Перевіряйте трансляцію смуги разом із попередженнями IPMA та історією посадок нижче.',
    },
  },
  'funchal-pontinha': {
    en: {
      title: 'Funchal Pontinha Live Webcam (HD) — Harbour & Bay',
      description: 'Watch the live HD webcam at Funchal Pontinha pier in Madeira. Check cruise ships in Funchal harbour, ocean waves, sunshine, and south-coast weather now.',
      localContext: 'Positioned beside Funchal’s Pontinha pier, this live HD stream looks over the cruise harbour, marina, and amphitheatre of Funchal bay. It is the quickest way to see whether the south coast is sunny, check docked cruise ships, or gauge sea conditions.',
    },
    pt: {
      title: 'Webcam Pontinha Funchal em Direto (HD) — Porto e Tempo',
      description: 'Veja a webcam da Pontinha no Funchal em direto 24h (HD). Confira navios de cruzeiro no Porto do Funchal, estado do mar e tempo na baía agora.',
      localContext: 'Localizada junto ao cais da Pontinha, esta transmissão HD mostra o Porto do Funchal, os navios de cruzeiro atracados, a marina e o anfiteatro da cidade. Ideal para confirmar em segundos se há sol no Funchal e como está o mar na costa sul.',
    },
    de: {
      title: 'Funchal Pontinha Live-Webcam (HD) — Hafen & Wetter',
      description: 'Live-HD-Webcam am Hafen Funchal Pontinha auf Madeira. Sehen Sie Kreuzfahrtschiffe, Seegang, Sonnenschein und das aktuelle Wetter in der Bucht.',
      localContext: 'Die HD-Kamera an der Mole Pontinha zeigt den Kreuzfahrthafen von Funchal, die Bucht und die umliegenden Hänge. So prüfen Sie sofort, ob an der Südküste Sonne scheint und welche Kreuzfahrtschiffe im Hafen liegen.',
    },
    fr: {
      title: 'Webcam Funchal Pontinha en Direct (HD) — Port & Météo',
      description: 'Regardez la webcam HD en direct du port de Funchal Pontinha à Madère : paquebots, mer, ensoleillement et météo actuelle sur la côte sud.',
      localContext: 'Située près du quai de Pontinha, cette caméra HD offre une vue directe sur le port de croisière, la baie et les collines de Funchal. Pratique pour vérifier le soleil sur la côte sud et l’état de la mer en temps réel.',
    },
    es: {
      title: 'Webcam Funchal Pontinha en Directo (HD) — Puerto',
      description: 'Mira la webcam HD en directo de Pontinha en Funchal, Madeira. Comprueba cruceros en el puerto, estado del mar y el tiempo actual en la bahía.',
      localContext: 'Ubicada junto al muelle de Pontinha, esta transmisión HD muestra el puerto de cruceros de Funchal, la bahía y el anfiteatro urbano. Permite comprobar al instante el sol en la costa sur y el estado del Atlántico.',
    },
    pl: {
      title: 'Funchal Pontinha Kamera na Żywo (HD) — Port i Pogoda',
      description: 'Oglądaj kamerę HD na żywo z portu Funchal Pontinha na Maderze. Sprawdź statki wycieczkowe w porcie, fale i aktualną pogodę w stolicy.',
      localContext: 'Kamera HD przy nabrzeżu Pontinha pokazuje port wycieczkowy w Funchal, zatokę oraz południowe wybrzeże Madery. To najszybszy sposób, aby sprawdzić słońce w stolicy i ruch statków w porcie.',
    },
    uk: {
      title: 'Фуншал Понтінья: вебкамера наживо (HD) — Порт і погода',
      description: 'Дивіться HD-вебкамеру причалу Понтінья у Фуншалі (Мадейра) 24/7: круїзні лайнери в порту, стан океану та погода на південному узбережжі зараз.',
      localContext: 'Ця HD-камера біля пірсу Понтінья показує порт Фуншала, круїзні лайнери, набережну та амфітеатр міста. Зручно миттєво перевірити, чи сонячно на південному узбережжі та яка ситуація на морі.',
    },
  },
  'achada-do-teixeira': {
    en: {
      title: 'Achada do Teixeira Live Webcam — Pico Ruivo Weather',
      description: 'Check the live Achada do Teixeira webcam (1,592 m) before hiking PR1.2 to Pico Ruivo. See current cloud cover, fog, and mountain visibility now.',
      localContext: 'Achada do Teixeira (1,592 m) is the starting point for the PR1.2 trail to Pico Ruivo, Madeira’s highest peak. Checking this camera before driving up from Santana helps you see whether the upper ridge sits above the clouds or inside thick mountain fog.',
    },
    pt: {
      title: 'Webcam Achada do Teixeira em Direto — Pico Ruivo',
      description: 'Veja a webcam da Achada do Teixeira em direto antes de fazer o trilho PR1.2 até ao Pico Ruivo. Confirme nuvens, nevoeiro e visibilidade agora.',
      localContext: 'A Achada do Teixeira (1 592 m) é o ponto de partida do trilho PR1.2 até ao Pico Ruivo, o ponto mais alto da Madeira. Consulte a imagem atual antes de subir desde Santana para confirmar se os cumes estão acima das nuvens ou com nevoeiro.',
    },
    de: {
      title: 'Achada do Teixeira Live-Webcam — Pico Ruivo Wetter',
      description: 'Prüfen Sie die Live-Webcam Achada do Teixeira (1.592 m) vor der Wanderung PR1.2 zum Pico Ruivo: Wolken, Nebel und aktuelle Bergsicht.',
      localContext: 'Achada do Teixeira auf 1.592 m ist der Startpunkt der Wanderung PR1.2 zum Pico Ruivo. Ein Blick auf diese Webcam vor der Auffahrt ab Santana zeigt sofort, ob die Gipfel über dem Wolkenmeer oder im Nebel liegen.',
    },
    fr: {
      title: 'Webcam Achada do Teixeira en Direct — Pico Ruivo',
      description: 'Consultez la webcam d’Achada do Teixeira (1 592 m) avant la randonnée PR1.2 vers le Pico Ruivo : nuages, brouillard et visibilité en montagne.',
      localContext: 'Achada do Teixeira (1 592 m) est le point de départ du sentier PR1.2 vers le Pico Ruivo. Vérifiez cette vue avant de monter depuis Santana pour savoir si les crêtes sont dégagées ou dans les nuages.',
    },
    es: {
      title: 'Webcam Achada do Teixeira en Directo — Pico Ruivo',
      description: 'Consulta la webcam de Achada do Teixeira (1.592 m) antes de hacer la ruta PR1.2 al Pico Ruivo: nubes, niebla y visibilidad actual en la montaña.',
      localContext: 'Achada do Teixeira (1.592 m) es el punto de inicio de la ruta PR1.2 hacia Pico Ruivo, la cima más alta de Madeira. Revisa esta cámara antes de subir desde Santana para comprobar si hay niebla o cielo despejado.',
    },
    pl: {
      title: 'Achada do Teixeira Kamera na Żywo — Pogoda Pico Ruivo',
      description: 'Sprawdź kamerę na żywo z Achada do Teixeira (1592 m) przed szlakiem PR1.2 na Pico Ruivo. Zobacz zachmurzenie, mgłę i widoczność w górach.',
      localContext: 'Achada do Teixeira (1592 m) to punkt startowy szlaku PR1.2 na najwyższy szczyt Madery, Pico Ruivo. Przed wjazdem z Santany sprawdź obraz z kamery, aby ocenić, czy szczyty są ponad chmurami, czy we mgle.',
    },
    uk: {
      title: 'Ашада-ду-Тейшейра: вебкамера наживо — Погода Піку-Руйву',
      description: 'Перевірте вебкамеру Ашада-ду-Тейшейра (1592 м) перед виходом на маршрут PR1.2 до Піку-Руйву: хмарність, туман і видимість у горах зараз.',
      localContext: 'Ашада-ду-Тейшейра (1 592 м) — точка старту маршруту PR1.2 до найвищої вершини Мадейри, Піку-Руйву. Подивіться кадр перед підйомом із Сантани, щоб зрозуміти, чи відкриті хребти над хмарами, чи все в густому тумані.',
    },
  },
  boaventura: {
    en: {
      title: 'Boaventura Live Webcam — Madeira North Coast Weather',
      description: 'Check the Boaventura live webcam on Madeira’s north coast. See real-time cloud cover, rain, and green valley visibility before driving north.',
      localContext: 'Boaventura sits on Madeira’s lush north coast, where trade winds frequently bring clouds and showers even when Funchal is bright and dry. Use this camera to check north-coast visibility before visiting São Cristóvão or nearby levadas.',
    },
    pt: {
      title: 'Webcam Boaventura em Direto — Tempo na Costa Norte',
      description: 'Veja a webcam em direto de Boaventura na costa norte da Madeira. Confirme nuvens, chuva e visibilidade nos vales verdes antes de sair.',
      localContext: 'Boaventura fica na costa norte da Madeira, onde os ventos alísios trazem nuvens e chuva com frequência, mesmo com sol no Funchal. Consulte a imagem atual antes de seguir para o Miradouro de São Cristóvão ou para os trilhos do norte.',
    },
    de: {
      title: 'Boaventura Live-Webcam — Wetter Nordküste Madeira',
      description: 'Sehen Sie die Live-Webcam von Boaventura an Madeiras Nordküste: aktuelle Wolken, Regen und Sicht in den grünen Tälern vor der Fahrt.',
      localContext: 'Boaventura liegt an Madeiras grüner Nordküste, wo Passatwinde oft Wolken bringen, selbst wenn im Süden die Sonne scheint. Prüfen Sie hier die aktuelle Sicht vor einem Ausflug in den Norden.',
    },
    fr: {
      title: 'Webcam Boaventura en Direct — Météo Côte Nord Madère',
      description: 'Consultez la webcam en direct de Boaventura sur la côte nord de Madère : nuages, pluie et visibilité dans les vallées avant votre trajet.',
      localContext: 'Boaventura se trouve sur la côte nord de Madère, souvent plus nuageuse que Funchal sous l’effet des alizés. Cette vue permet de vérifier les conditions avant de partir vers le nord.',
    },
    es: {
      title: 'Webcam Boaventura en Directo — Tiempo Costa Norte',
      description: 'Consulta la webcam en directo de Boaventura en la costa norte de Madeira: nubes, lluvia y visibilidad actual en los valles antes de conducir.',
      localContext: 'Boaventura está en la costa norte de Madeira, donde los vientos alisios suelen traer nubes aunque en Funchal haga sol. Comprueba esta vista antes de recorrer el norte de la isla.',
    },
    pl: {
      title: 'Boaventura Kamera na Żywo — Pogoda Północ Madery',
      description: 'Sprawdź kamerę na żywo z Boaventura na północnym wybrzeżu Madery. Zobacz chmury, deszcz i widoczność w zielonych dolinach przed wyjazdem.',
      localContext: 'Boaventura leży na północnym wybrzeżu Madery, gdzie pogoda często różni się od słonecznego Funchal. Kamera pozwala szybko ocenić zachmurzenie i opady przed wycieczką na północ wyspy.',
    },
    uk: {
      title: 'Боавентура: вебкамера наживо — Північ Мадейри',
      description: 'Дивіться вебкамеру Боавентури на північному узбережжі Мадейри: поточна хмарність, дощ і видимість у зелених долинах перед поїздкою.',
      localContext: 'Боавентура розташована на північному узбережжі Мадейри, де часто хмарно або йде дощ навіть тоді, коли у Фуншалі сонячно. Перевірте камеру перед поїздкою на північ острова.',
    },
  },
  'eira-do-serrado': {
    en: {
      title: 'Eira do Serrado Live Webcam — Curral das Freiras',
      description: 'Check the Eira do Serrado live webcam overlooking Curral das Freiras (Nuns Valley), Madeira. See mountain clouds and valley visibility before driving up.',
      localContext: 'At 1,095 m above Curral das Freiras (Nuns Valley), Eira do Serrado can shift from clear panoramas to dense valley cloud in minutes. Check this live webcam before taking the winding mountain road up from Funchal.',
    },
    pt: {
      title: 'Webcam Eira do Serrado em Direto — Curral das Freiras',
      description: 'Veja a webcam da Eira do Serrado em direto sobre o Curral das Freiras, Madeira. Confirme se o miradouro está limpo ou com nevoeiro agora.',
      localContext: 'A 1 095 m sobre o Curral das Freiras, o miradouro da Eira do Serrado alterna rapidamente entre vistas abertas e nevoeiro cerrado. Consulte esta webcam antes de subir a estrada de montanha a partir do Funchal.',
    },
    de: {
      title: 'Eira do Serrado Live-Webcam — Curral das Freiras',
      description: 'Live-Webcam am Aussichtspunkt Eira do Serrado über dem Nonnental (Curral das Freiras) auf Madeira. Prüfen Sie jetzt Wolken und Sicht.',
      localContext: 'Auf 1.095 m über Curral das Freiras wechseln freie Sicht und dichter Bergnebel oft rasch. Prüfen Sie diese Webcam, bevor Sie von Funchal die kurvenreiche Bergstraße hinauffahren.',
    },
    fr: {
      title: 'Webcam Eira do Serrado en Direct — Curral das Freiras',
      description: 'Regardez la webcam en direct d’Eira do Serrado au-dessus de Curral das Freiras à Madère. Vérifiez les nuages et la visibilité avant de monter.',
      localContext: 'À 1 095 m au-dessus de la vallée de Curral das Freiras, Eira do Serrado peut vite se couvrir de brouillard. Vérifiez cette webcam avant d’emprunter la route de montagne depuis Funchal.',
    },
    es: {
      title: 'Webcam Eira do Serrado en Directo — Curral das Freiras',
      description: 'Mira la webcam en directo de Eira do Serrado sobre Curral das Freiras, Madeira. Comprueba nubes y visibilidad del valle antes de subir.',
      localContext: 'A 1.095 m sobre Curral das Freiras, el mirador de Eira do Serrado pasa rápido de cielo despejado a niebla densa. Consulta esta cámara antes de subir por la carretera de montaña desde Funchal.',
    },
    pl: {
      title: 'Eira do Serrado Kamera na Żywo — Curral das Freiras',
      description: 'Sprawdź kamerę na żywo z Eira do Serrado nad Doliną Zakonnic (Curral das Freiras) na Maderze. Zobacz chmury i widoczność przed wyjazdem.',
      localContext: 'Punkt widokowy Eira do Serrado na wysokości 1095 m nad Curral das Freiras często chowa się w chmurach. Przed wjazdem krętą drogą z Funchal sprawdź aktualną widoczność na kamerze.',
    },
    uk: {
      title: 'Ейра-ду-Серраду: вебкамера наживо — Curral das Freiras',
      description: 'Перевірте вебкамеру Ейра-ду-Серраду над долиною Curral das Freiras (Мадейра): хмарність, туман і видимість перед підйомом із Фуншала.',
      localContext: 'На висоті 1 095 м над долиною Curral das Freiras видимість змінюється за лічені хвилини. Перевірте цю вебкамеру перед тим, як підніматися гірським серпантином із Фуншала.',
    },
  },
  'pico-do-arieiro': {
    en: {
      title: 'Pico do Arieiro Live Webcam (1,818 m) — Clouds & Sunrise',
      description: 'Check the Pico do Arieiro live webcam at 1,818 m in Madeira. Verify cloud inversions, sunrise visibility, and mountain weather before driving up.',
      localContext: 'At 1,818 m, Pico do Arieiro is Madeira’s most famous sunrise spot and the gateway to the PR1 mountain ridge. Pair this live view with our sunrise cloud forecast on the Pico do Arieiro guide to catch a clear sea of clouds.',
    },
    pt: {
      title: 'Webcam Pico do Arieiro (1 818 m) em Direto — Nuvens',
      description: 'Veja a webcam do Pico do Arieiro a 1 818 m na Madeira. Confirme o mar de nuvens, a visibilidade ao nascer do sol e o tempo na montanha.',
      localContext: 'A 1 818 m de altitude, o Pico do Arieiro é o ponto mais procurado da Madeira para o nascer do sol acima das nuvens. Combine esta webcam com a nossa previsão do nascer do sol antes de subir.',
    },
    de: {
      title: 'Pico do Arieiro Live-Webcam (1.818 m) — Wolken & Wetter',
      description: 'Live-Webcam am Pico do Arieiro auf 1.818 m auf Madeira. Prüfen Sie Wolkenmeer, Sicht zum Sonnenaufgang und Bergwetter vor der Abfahrt.',
      localContext: 'Auf 1.818 m ist der Pico do Arieiro Madeiras bekanntester Sonnenaufgangspunkt. Kombinieren Sie das Livebild mit unserer Sonnenaufgangsprognose für optimale Sicht über dem Wolkenmeer.',
    },
    fr: {
      title: 'Webcam Pico do Arieiro (1 818 m) en Direct — Nuages',
      description: 'Vérifiez la webcam du Pico do Arieiro à 1 818 m à Madère : mer de nuages, visibilité au lever du soleil et météo en altitude avant de monter.',
      localContext: 'À 1 818 m, le Pico do Arieiro est le spot emblématique du lever du soleil à Madère. Associez cette webcam à nos prévisions du lever du soleil pour savoir si le sommet domine la mer de nuages.',
    },
    es: {
      title: 'Webcam Pico do Arieiro (1.818 m) en Directo — Nubes',
      description: 'Consulta la webcam de Pico do Arieiro a 1.818 m en Madeira. Comprueba mar de nubes, visibilidad al amanecer y tiempo en la cumbre antes de subir.',
      localContext: 'A 1.818 m, Pico do Arieiro es el mirador estrella de Madeira para ver el amanecer sobre un mar de nubes. Combina esta cámara con nuestra previsión de amaneceres antes de conducir.',
    },
    pl: {
      title: 'Pico do Arieiro Kamera na Żywo (1818 m) — Chmury',
      description: 'Sprawdź kamerę z Pico do Arieiro (1818 m) na Maderze. Oceń morze chmur, widoczność na wschód słońca i pogodę w górach przed wyjazdem.',
      localContext: 'Pico do Arieiro na wysokości 1818 m to najsłynniejszy punkt na wschód słońca na Maderze. Połącz podgląd z kamery z naszą prognozą wschodów słońca, aby trafić na czyste morze chmur.',
    },
    uk: {
      title: 'Піку-ду-Аріейру (1818 м): вебкамера наживо і хмарність',
      description: 'Дивіться вебкамеру Піку-ду-Аріейру (1 818 м) на Мадейрі: море хмар, видимість на схід сонця та погода на вершині перед виїздом у гори.',
      localContext: 'Піку-ду-Аріейру (1 818 м) — головна точка Мадейри для зустрічі світанку над хмарами. Поєднуйте цю камеру з нашим прогнозом світанків, щоб обрати найясніший ранок.',
    },
  },
  machico: {
    en: {
      title: 'Machico Live Webcam — East Coast Bay & Weather',
      description: 'Check the Machico live webcam on Madeira’s east coast near FNC airport. See bay conditions, cloud cover, and beach weather in real time.',
      localContext: 'Machico sits in a sheltered east-coast valley just minutes from Madeira Airport, featuring a golden sand beach and calm bay. Check this view for quick east-coast sunshine and wind conditions.',
    },
    pt: {
      title: 'Webcam Machico em Direto — Baía, Praia e Tempo',
      description: 'Veja a webcam em direto de Machico na costa leste da Madeira, junto ao aeroporto. Confirme nuvens, vento e condições da baía agora.',
      localContext: 'Machico fica num vale abrigado da costa leste, a poucos minutos do Aeroporto da Madeira, com praia de areia dourada e baía tranquila. Ideal para verificar rapidamente o sol e o vento no leste da ilha.',
    },
    de: {
      title: 'Machico Live-Webcam — Ostküste, Bucht & Wetter',
      description: 'Sehen Sie die Live-Webcam von Machico an Madeiras Ostküste nahe dem Flughafen. Prüfen Sie Strandwetter, Wolken und Buchtbedingungen.',
      localContext: 'Machico liegt in einer geschützten Bucht an Madeiras Ostküste, nur wenige Minuten vom Flughafen entfernt. Die Webcam zeigt sofort Wetter, Bewölkung und Bedingungen an Strand und Bucht.',
    },
    fr: {
      title: 'Webcam Machico en Direct — Baie, Plage & Météo',
      description: 'Consultez la webcam en direct de Machico sur la côte est de Madère, près de l’aéroport : météo, nuages et conditions sur la baie.',
      localContext: 'Machico s’étend dans une baie abritée de la côte est, tout près de l’aéroport de Madère. Cette vue permet de vérifier rapidement l’ensoleillement et le temps sur la plage.',
    },
    es: {
      title: 'Webcam Machico en Directo — Bahía, Playa y Tiempo',
      description: 'Mira la webcam en directo de Machico en la costa este de Madeira, junto al aeropuerto. Comprueba el tiempo, las nubes y la bahía ahora.',
      localContext: 'Machico se encuentra en un valle protegido de la costa este, a pocos minutos del aeropuerto de Madeira. Consulta esta cámara para comprobar el sol y las condiciones de la bahía.',
    },
    pl: {
      title: 'Machico Kamera Online na Żywo — Zatoka i Pogoda',
      description: 'Oglądaj kamerę online z Machico na wschodnim wybrzeżu Madery, blisko lotniska FNC. Sprawdź pogodę na plaży, zachmurzenie i warunki nad zatoką.',
      localContext: 'Machico leży w osłoniętej dolinie na wschodnim wybrzeżu Madery, kilka minut od lotniska, z piaszczystą plażą i spokojną zatoką. Kamera pozwala szybko sprawdzić słońce i pogodę we wschodniej części wyspy.',
    },
    uk: {
      title: 'Машіку: вебкамера наживо — Бухта, пляж і погода',
      description: 'Дивіться вебкамеру Машіку на східному узбережжі Мадейри біля аеропорту FNC: поточна погода, хмарність і стан бухти в реальному часі.',
      localContext: 'Машіку розташоване в затишній бухті на східному узбережжі за кілька хвилин від аеропорту Мадейри. Зручно швидко перевірити погоду на пляжі та хмарність на сході острова.',
    },
  },
};

export function getCameraSeoOverride(cameraId: string, locale: Locale): CameraSeoOverride | null {
  return CAMERA_SEO_OVERRIDES[cameraId]?.[locale] ?? null;
}

const EXPLORE_SEO_OVERRIDES: Record<string, Record<Locale, SeoMetaOverride>> = {
  'madeira-international-airport': {
    en: {
      title: 'Madeira Airport (FNC): Runway History, Terminal & Arrivals',
      description: 'Guide to Cristiano Ronaldo Madeira International Airport (FNC) in Santa Cruz: famous 180-pillar over-ocean runway history, terminal overview and arrival tips.',
    },
    pt: {
      title: 'Aeroporto da Madeira (FNC): Pista, Terminal e Chegadas',
      description: 'Guia do Aeroporto Internacional da Madeira Cristiano Ronaldo (FNC) em Santa Cruz: história da pista sobre 180 pilares, terminal e dicas úteis à chegada.',
    },
    de: {
      title: 'Flughafen Madeira (FNC): Piste, Terminal & Ankunft',
      description: 'Reiseführer zum Flughafen Madeira Cristiano Ronaldo (FNC) in Santa Cruz: Geschichte der Landebahn auf 180 Pfeilern, Terminal-Infos und Tipps zur Ankunft.',
    },
    fr: {
      title: 'Aéroport de Madère (FNC) : Piste, Terminal & Arrivées',
      description: 'Guide de l’aéroport international Cristiano Ronaldo de Madère (FNC) à Santa Cruz : histoire de la piste sur 180 piliers, terminal et conseils à l’arrivée.',
    },
    es: {
      title: 'Aeropuerto de Madeira (FNC): Pista, Terminal y Llegadas',
      description: 'Guía del Aeropuerto Internacional de Madeira Cristiano Ronaldo (FNC) en Santa Cruz: historia de la pista sobre 180 pilares, terminal y consejos de llegada.',
    },
    pl: {
      title: 'Lotnisko Madera (FNC): Pas Startowy, Terminal i Przyloty',
      description: 'Przewodnik po Lotnisku Madera Cristiano Ronaldo (FNC) w Santa Cruz: historia słynnego pasa na 180 filarach nad oceanem, terminal i wskazówki po przylocie.',
    },
    uk: {
      title: 'Аеропорт Мадейри (FNC): смуга, термінал і приліт',
      description: 'Гід по Міжнародному аеропорту Мадейри (FNC) у Санта-Круш: історія злітної смуги на 180 опорах над океаном, огляд термінала та практичні поради пасажирам.',
    },
  },
  'anjos-waterfall': {
    en: {
      title: 'Cascata dos Anjos (Anjos Waterfall): Open or Closed?',
      description: 'Cascata dos Anjos near Ponta do Sol, Madeira: current closure status, safety notice for the old ER101 coastal road, map coordinates, and practical tips.',
    },
    pt: {
      title: 'Cascata dos Anjos, Madeira: Aberta ou Fechada? Guia',
      description: 'Cascata dos Anjos na antiga ER101 perto da Ponta do Sol: estado de encerramento por segurança, localização no mapa e dicas práticas antes de visitar.',
    },
    de: {
      title: 'Cascata dos Anjos (Madeira): Offen oder geschlossen?',
      description: 'Cascata dos Anjos (Anjos-Wasserfall) bei Ponta do Sol auf Madeira: aktueller Sperrungs-Hinweis an der alten ER101, Karte und wichtige Sicherheitstipps.',
    },
    fr: {
      title: 'Cascata dos Anjos, Madère : Ouverte ou fermée ? Guide',
      description: 'Cascata dos Anjos près de Ponta do Sol à Madère : statut de fermeture pour sécurité sur l’ancienne ER101, carte et conseils pratiques.',
    },
    es: {
      title: 'Cascata dos Anjos (Cascada de Anjos): ¿Abierta o cerrada?',
      description: 'Cascata dos Anjos junto a Ponta do Sol en Madeira: estado oficial de cierre por seguridad en la antigua ER101, mapa y consejos antes de ir.',
    },
    pl: {
      title: 'Cascata dos Anjos, Madera: Otwarty czy zamknięty?',
      description: 'Wodospad Cascata dos Anjos koło Ponta do Sol na Maderze: oficjalne zamknięcie starej drogi ER101 ze względów bezpieczeństwa, mapa i praktyczne porady.',
    },
    uk: {
      title: 'Водоспад Cascata dos Anjos, Мадейра: відкритий чи закритий?',
      description: 'Водоспад Anjos біля Понта-ду-Сол на Мадейрі: офіційний статус закриття старої дороги ER101 з міркувань безпеки, карта та практичні поради.',
    },
  },
  'pr13-vereda-do-fanal': {
    en: {
      title: 'PR13 Vereda do Fanal, Madeira: Trail Guide & Status',
      description: 'Complete guide to PR13 Vereda do Fanal from Paul da Serra to Fanal Forest: route highlights, weather tips, directions, and official trail availability check.',
    },
    pt: {
      title: 'PR13 Vereda do Fanal, Madeira: Trilho, Mapa e Estado',
      description: 'Guia do percurso PR13 Vereda do Fanal entre o Paul da Serra e a Floresta do Fanal: destaques, dicas de tempo, direções e consulta de disponibilidade.',
    },
    de: {
      title: 'PR13 Vereda do Fanal, Madeira: Wanderung & Status',
      description: 'Guide zur Wanderung PR13 Vereda do Fanal von Paul da Serra zum Fanal-Lorbeerwald: Highlights, Wettertipps, Route und aktuelle Wegverfügbarkeit.',
    },
    fr: {
      title: 'PR13 Vereda do Fanal, Madère : Sentier & Statut',
      description: 'Guide de la randonnée PR13 Vereda do Fanal entre Paul da Serra et la forêt de Fanal : points forts, conseils météo, itinéraire et disponibilité des sentiers.',
    },
    es: {
      title: 'PR13 Vereda do Fanal, Madeira: Ruta, Estado y Mapa',
      description: 'Guía de la ruta PR13 Vereda do Fanal desde Paul da Serra hasta el bosque de Fanal: puntos clave, consejos de clima, cómo llegar y disponibilidad oficial.',
    },
    pl: {
      title: 'PR13 Vereda do Fanal, Madera: Szlak, Mapa i Status',
      description: 'Przewodnik po szlaku PR13 Vereda do Fanal z Paul da Serra do lasu Fanal: atrakcje, wskazówki pogodowe, dojazd i sprawdzenie dostępności tras PR.',
    },
    uk: {
      title: 'PR13 Vereda do Fanal, Мадейра: маршрут, карта і статус',
      description: 'Гід по маршруту PR13 Vereda do Fanal від плато Paul da Serra до лаврового лісу Fanal: головні враження, поради щодо погоди та перевірка доступності.',
    },
  },
  'madeira-airport-spotting': {
    en: {
      title: 'Madeira Airport Spotting: Best Runway Viewpoint (FNC)',
      description: 'Plan plane spotting at Rampa do Cano above Madeira Airport (FNC) runway in Santa Cruz. Exact coordinates, arrival-window tips, and link to live FNC webcam.',
    },
    pt: {
      title: 'Spotting no Aeroporto da Madeira: Miradouro da Pista',
      description: 'Melhor ponto para plane spotting na Rampa do Cano sobre a pista do Aeroporto da Madeira (FNC) em Santa Cruz: coordenadas, dicas e webcam em direto.',
    },
    de: {
      title: 'Madeira Airport Spotting: Aussichtspunkt Landebahn',
      description: 'Beliebter Planespotter-Punkt an der Rampa do Cano oberhalb der Landebahn des Flughafens Madeira (FNC): Koordinaten, Tipps und Live-Webcam.',
    },
    fr: {
      title: 'Madeira Airport Spotting : Point de Vue Piste (FNC)',
      description: 'Meilleur spot d’observation des avions à Rampa do Cano au-dessus de la piste de l’aéroport de Madère (FNC) : coordonnées, conseils et webcam en direct.',
    },
    es: {
      title: 'Mirador Aeropuerto de Madeira (Spotting): Pista FNC',
      description: 'Mejor punto de plane spotting en Rampa do Cano sobre la pista del Aeropuerto de Madeira (FNC) en Santa Cruz: coordenadas, consejos y webcam en directo.',
    },
    pl: {
      title: 'Madeira Airport Spotting: Punkt Widokowy na Pas FNC',
      description: 'Najlepszy punkt do obserwacji lądowań przy Rampa do Cano nad pasem lotniska na Maderze (FNC) w Santa Cruz: współrzędne, wskazówki i kamera na żywo.',
    },
    uk: {
      title: 'Споттинг в аеропорту Мадейри: огляд смуги (FNC)',
      description: 'Найкраща точка для спостереження за посадками літаків на Rampa do Cano над смугою аеропорту Мадейри (FNC): координати, поради та онлайн-камера.',
    },
  },
};

export function getExploreSeoOverride(slug: string, locale: Locale): SeoMetaOverride | null {
  return EXPLORE_SEO_OVERRIDES[slug]?.[locale] ?? null;
}

const DIRECT_LOCATION_CAMERA: Record<string, string> = {
  'madeira-international-airport': 'madeira-airport',
  'madeira-airport-spotting': 'madeira-airport',
  'madeira-airport-bridge-viewpoint': 'madeira-airport',
  'eira-do-serrado': 'eira-do-serrado',
  'pico-do-arieiro': 'pico-do-arieiro',
  'calheta-beach': 'calheta-beach',
  'praia-do-porto-do-seixal': 'seixal-beach',
  'porto-moniz-natural-pools': 'porto-moniz',
  'machico-beach': 'machico-beach',
  funchal: 'funchal-pontinha',
  'ribeira-brava-beach': 'ribeira-brava',
  'santana-typical-houses': 'santana',
  'miradouro-da-portela': 'porto-da-cruz',
  'miradouro-sao-cristovao': 'boaventura',
  'pr6-25-fontes': 'rabacal',
  'pr6-levada-do-risco': 'rabacal',
};

const DIRECT_BANNER_COPY: Record<Locale, { eyebrow: string; title: string; description: string; cta: string; airportTitle: string; airportDesc: string; airportCta: string }> = {
  en: {
    eyebrow: 'Live webcam available',
    title: 'Check live conditions before you go',
    description: 'View the current camera feed, cloud cover, and weather visibility for this location.',
    cta: 'Open live webcam →',
    airportTitle: 'Watch Madeira Airport (FNC) live webcam & wind status',
    airportDesc: 'See the live runway stream, current IPMA wind warnings, and landing history for FNC.',
    airportCta: 'Open FNC live webcam & wind →',
  },
  pt: {
    eyebrow: 'Webcam em direto disponível',
    title: 'Confirme as condições em direto antes de ir',
    description: 'Veja a câmara atual, a nebulosidade e a visibilidade neste local em tempo real.',
    cta: 'Abrir webcam em direto →',
    airportTitle: 'Ver webcam em direto e vento no Aeroporto da Madeira (FNC)',
    airportDesc: 'Acompanhe a pista em direto, avisos de vento IPMA e o histórico de aterragens FNC.',
    airportCta: 'Abrir webcam FNC e vento →',
  },
  de: {
    eyebrow: 'Live-Webcam verfügbar',
    title: 'Aktuelle Sicht vor der Abfahrt prüfen',
    description: 'Sehen Sie das aktuelle Kamerabild, Wolken und Wetterbedingungen an diesem Ort.',
    cta: 'Live-Webcam öffnen →',
    airportTitle: 'Flughafen Madeira (FNC) Live-Webcam & Windstatus',
    airportDesc: 'Sehen Sie den Live-Stream der Landebahn, IPMA-Windwarnungen und die Landeübersicht.',
    airportCta: 'FNC Live-Webcam & Wind öffnen →',
  },
  fr: {
    eyebrow: 'Webcam en direct disponible',
    title: 'Vérifiez les conditions en direct avant de partir',
    description: 'Consultez la vue actuelle de la caméra, les nuages et la visibilité sur place.',
    cta: 'Ouvrir la webcam en direct →',
    airportTitle: 'Webcam en direct et vent de l’aéroport de Madère (FNC)',
    airportDesc: 'Regardez la piste en direct, les alertes vent IPMA et le suivi des atterrissages FNC.',
    airportCta: 'Ouvrir la webcam FNC et le vent →',
  },
  es: {
    eyebrow: 'Webcam en directo disponible',
    title: 'Comprueba las condiciones en directo antes de ir',
    description: 'Mira la cámara actual, la nubosidad y la visibilidad de este lugar en tiempo real.',
    cta: 'Abrir webcam en directo →',
    airportTitle: 'Webcam en directo y viento del Aeropuerto de Madeira (FNC)',
    airportDesc: 'Mira la pista en directo, avisos de viento IPMA y el historial de aterrizajes FNC.',
    airportCta: 'Abrir webcam FNC y viento →',
  },
  pl: {
    eyebrow: 'Dostępna kamera na żywo',
    title: 'Sprawdź aktualne warunki przed wyjazdem',
    description: 'Zobacz bieżący obraz z kamery, zachmurzenie i widoczność w tym miejscu.',
    cta: 'Otwórz kamerę na żywo →',
    airportTitle: 'Kamera na żywo i wiatr — Lotnisko Madera (FNC)',
    airportDesc: 'Oglądaj pas startowy na żywo, ostrzeżenia wiatrowe IPMA i historię lądowań FNC.',
    airportCta: 'Otwórz kamerę FNC i wiatr →',
  },
  uk: {
    eyebrow: 'Доступна онлайн-камера',
    title: 'Перевірте умови наживо перед поїздкою',
    description: 'Подивіться актуальне зображення з камери, хмарність і видимість у цій локації.',
    cta: 'Відкрити вебкамеру наживо →',
    airportTitle: 'Онлайн-камера та вітер аеропорту Мадейри (FNC)',
    airportDesc: 'Дивіться трансляцію злітної смуги наживо, попередження IPMA та історію посадок FNC.',
    airportCta: 'Відкрити камеру FNC і вітер →',
  },
};

const SPECIAL_BANNERS: Record<string, Record<Locale, LocationCameraBanner>> = {
  'pr13-vereda-do-fanal': {
    en: {
      eyebrow: 'Trail booking & mountain cams',
      title: 'Check PR13 availability & plateau weather',
      description: 'Before hiking PR13 Vereda do Fanal, check official SIMplifica PR trail booking slots and the nearest Paul da Serra webcam:',
      links: [
        { href: '/trail-availability', label: 'Check PR trail availability →' },
        { href: '/cameras/rabacal', label: 'Rabaçal live cam (nearby)' },
      ],
    },
    pt: {
      eyebrow: 'Reserva de trilhos e câmaras',
      title: 'Consulte a disponibilidade do PR13 e o tempo no planalto',
      description: 'Antes de percorrer o PR13 Vereda do Fanal, confirme vagas oficiais no SIMplifica e a webcam mais próxima no Paul da Serra:',
      links: [
        { href: '/trail-availability', label: 'Ver disponibilidade dos trilhos PR →' },
        { href: '/cameras/rabacal', label: 'Webcam Rabaçal (perto)' },
      ],
    },
    de: {
      eyebrow: 'Wegverfügbarkeit & Webcams',
      title: 'PR13-Verfügbarkeit & Wetter prüfen',
      description: 'Prüfen Sie vor der Wanderung PR13 Vereda do Fanal freie SIMplifica-Zeitfenster und die nächste Webcam auf Paul da Serra:',
      links: [
        { href: '/trail-availability', label: 'PR-Wegverfügbarkeit prüfen →' },
        { href: '/cameras/rabacal', label: 'Rabaçal Live-Cam (in der Nähe)' },
      ],
    },
    fr: {
      eyebrow: 'Disponibilité & webcams',
      title: 'Vérifiez la disponibilité du PR13 et la météo',
      description: 'Avant de randonner sur le PR13 Vereda do Fanal, consultez les créneaux officiels SIMplifica et la webcam la plus proche sur Paul da Serra :',
      links: [
        { href: '/trail-availability', label: 'Voir la disponibilité des sentiers PR →' },
        { href: '/cameras/rabacal', label: 'Webcam Rabaçal (à proximité)' },
      ],
    },
    es: {
      eyebrow: 'Disponibilidad y webcams',
      title: 'Comprueba la disponibilidad del PR13 y el tiempo',
      description: 'Antes de hacer el PR13 Vereda do Fanal, revisa las plazas oficiales de SIMplifica y la webcam más cercana en Paul da Serra:',
      links: [
        { href: '/trail-availability', label: 'Ver disponibilidad de rutas PR →' },
        { href: '/cameras/rabacal', label: 'Webcam Rabaçal (cerca)' },
      ],
    },
    pl: {
      eyebrow: 'Dostępność szlaków i kamery',
      title: 'Sprawdź dostępność PR13 i pogodę na płaskowyżu',
      description: 'Przed wyjściem na PR13 Vereda do Fanal sprawdź oficjalne sloty SIMplifica oraz najbliższą kamerę na Paul da Serra:',
      links: [
        { href: '/trail-availability', label: 'Sprawdź dostępność szlaków PR →' },
        { href: '/cameras/rabacal', label: 'Kamera Rabaçal (w pobliżu)' },
      ],
    },
    uk: {
      eyebrow: 'Статус маршрутів і камери',
      title: 'Перевірте доступність PR13 і погоду на плато',
      description: 'Перед виходом на PR13 Vereda do Fanal перевірте вільні слоти SIMplifica та найближчу вебкамеру на плато Paul da Serra:',
      links: [
        { href: '/trail-availability', label: 'Перевірити доступність маршрутів PR →' },
        { href: '/cameras/rabacal', label: 'Камера Rabaçal (поруч)' },
      ],
    },
  },
};

export function getLocationCameraBanner(slug: string, locale: Locale): LocationCameraBanner | null {
  if (SPECIAL_BANNERS[slug]?.[locale]) {
    return SPECIAL_BANNERS[slug][locale];
  }
  const cameraId = DIRECT_LOCATION_CAMERA[slug];
  if (!cameraId) return null;
  const copy = DIRECT_BANNER_COPY[locale];
  if (cameraId === 'madeira-airport') {
    return {
      eyebrow: copy.eyebrow,
      title: copy.airportTitle,
      description: copy.airportDesc,
      links: [{ href: '/cameras/madeira-airport', label: copy.airportCta }],
    };
  }
  return {
    eyebrow: copy.eyebrow,
    title: copy.title,
    description: copy.description,
    links: [{ href: `/cameras/${cameraId}`, label: copy.cta }],
  };
}

const LOCATION_FAQS: Record<string, Record<Locale, FaqItem[]>> = {
  'bica-da-cana': {
    en: [
      {
        question: 'Is there a live webcam at Miradouro da Bica da Cana?',
        answer: 'There is no public fixed live webcam mounted directly at Bica da Cana. Use the hourly visibility and cloud-height forecast above together with the nearby Rabaçal and Pico do Arieiro webcams before driving up to Paul da Serra.',
      },
      {
        question: 'What is the best time to visit Bica da Cana for a cloud inversion?',
        answer: 'Sunrise and early morning offer the highest chance of seeing a cloud inversion below the 1,560 m plateau while looking across toward Pico Ruivo and Pico do Arieiro.',
      },
    ],
    pt: [
      {
        question: 'Existe uma webcam em direto no Miradouro da Bica da Cana?',
        answer: 'Não existe uma webcam pública fixa instalada diretamente na Bica da Cana. Utilize a previsão de visibilidade e nuvens acima em conjunto com as webcams próximas do Rabaçal e do Pico do Arieiro antes de subir ao Paul da Serra.',
      },
      {
        question: 'Qual é a melhor hora para ver o mar de nuvens na Bica da Cana?',
        answer: 'O nascer do sol e o início da manhã oferecem a maior probabilidade de encontrar o mar de nuvens abaixo dos 1 560 m com vista limpa para o Pico Ruivo e o Pico do Arieiro.',
      },
    ],
    de: [
      {
        question: 'Gibt es eine Live-Webcam am Miradouro da Bica da Cana?',
        answer: 'Direkt an der Bica da Cana gibt es keine öffentliche Live-Webcam. Nutzen Sie die Sicht- und Wolkenprognose oben zusammen mit den nahegelegenen Webcams Rabaçal und Pico do Arieiro vor der Fahrt auf Paul da Serra.',
      },
      {
        question: 'Wann ist die beste Zeit für ein Wolkenmeer an der Bica da Cana?',
        answer: 'Zum Sonnenaufgang und am frühen Morgen sind die Chancen am größten, oberhalb der Wolkendecke auf 1.560 m freie Sicht Richtung Pico Ruivo und Pico do Arieiro zu haben.',
      },
    ],
    fr: [
      {
        question: 'Y a-t-il une webcam en direct au Miradouro da Bica da Cana ?',
        answer: 'Il n’y a pas de webcam publique fixe installée directement à Bica da Cana. Utilisez les prévisions de visibilité et de nuages ci-dessus avec les webcams proches de Rabaçal et du Pico do Arieiro avant de monter.',
      },
      {
        question: 'Quel est le meilleur moment pour voir une mer de nuages à Bica da Cana ?',
        answer: 'Le lever du soleil et le tout début de matinée offrent les meilleures chances de profiter d’une inversion de nuages depuis les 1 560 m du plateau face au Pico Ruivo.',
      },
    ],
    es: [
      {
        question: '¿Hay una webcam en directo en el Miradouro da Bica da Cana?',
        answer: 'No existe una webcam pública fija instalada directamente en Bica da Cana. Usa la previsión de visibilidad y nubes de arriba junto con las webcams cercanas de Rabaçal y Pico do Arieiro antes de subir a Paul da Serra.',
      },
      {
        question: '¿Cuál es la mejor hora para ver el mar de nubes en Bica da Cana?',
        answer: 'El amanecer y las primeras horas de la mañana ofrecen la mayor probabilidad de ver el mar de nubes por debajo de los 1.560 m con vistas despejadas hacia Pico Ruivo y Pico do Arieiro.',
      },
    ],
    pl: [
      {
        question: 'Czy na Miradouro da Bica da Cana jest kamera na żywo?',
        answer: 'Bezpośrednio na Bica da Cana nie ma publicznej kamery na żywo. Przed wyjazdem na Paul da Serra skorzystaj z powyższej prognozy widoczności i chmur oraz pobliskich kamer Rabaçal i Pico do Arieiro.',
      },
      {
        question: 'Kiedy najlepiej odwiedzić Bica da Cana, by zobaczyć morze chmur?',
        answer: 'Największe szanse na morze chmur poniżej 1560 m n.p.m. i czysty widok na Pico Ruivo oraz Pico do Arieiro daje wschód słońca i wczesny poranek.',
      },
    ],
    uk: [
      {
        question: 'Чи є онлайн-вебкамера прямо на Miradouro da Bica da Cana?',
        answer: 'Безпосередньо на Bica da Cana немає публічної стаціонарної вебкамери. Користуйтеся прогнозом видимості й хмарності вище разом із найближчими камерами Rabaçal та Піку-ду-Аріейру перед виїздом на Paul da Serra.',
      },
      {
        question: 'Коли найкраще їхати на Bica da Cana, щоб побачити море хмар?',
        answer: 'На світанку та рано-вранці шанси побачити інверсію хмар нижче висоти 1 560 м із відкритим краєвидом на Піку-Руйву та Піку-ду-Аріейру найвищі.',
      },
    ],
  },
  'anjos-waterfall': {
    en: [
      {
        question: 'Is Cascata dos Anjos (Anjos Waterfall) open right now?',
        answer: 'The old ER101 coastal road section and waterfall area at Cascata dos Anjos are officially closed for safety reasons due to rockfall risk. Always respect local barriers and official municipal notices.',
      },
    ],
    pt: [
      {
        question: 'A Cascata dos Anjos na Madeira está aberta ou fechada?',
        answer: 'O troço da antiga estrada ER101 e a zona da Cascata dos Anjos encontram-se oficialmente encerrados por motivos de segurança devido ao risco de queda de pedras. Respeite sempre as barreiras e os avisos oficiais.',
      },
    ],
    de: [
      {
        question: 'Ist die Cascata dos Anjos auf Madeira geöffnet oder gesperrt?',
        answer: 'Der Abschnitt der alten Küstenstraße ER101 samt Wasserfallbereich an der Cascata dos Anjos ist aus Sicherheitsgründen wegen Steinschlaggefahr offiziell gesperrt. Bitte beachten Sie die Absperrungen vor Ort.',
      },
    ],
    fr: [
      {
        question: 'La Cascata dos Anjos à Madère est-elle ouverte ou fermée ?',
        answer: 'L’ancienne route côtière ER101 et la zone de la Cascata dos Anjos sont officiellement fermées pour des raisons de sécurité liées aux chutes de pierres. Respectez toujours la signalisation sur place.',
      },
    ],
    es: [
      {
        question: '¿Está abierta o cerrada la Cascata dos Anjos en Madeira?',
        answer: 'El tramo de la antigua carretera ER101 y la zona de la Cascata dos Anjos están oficialmente cerrados por motivos de seguridad debido al riesgo de desprendimientos. Respeta siempre las barreras y avisos oficiales.',
      },
    ],
    pl: [
      {
        question: 'Czy wodospad Cascata dos Anjos na Maderze jest otwarty czy zamknięty?',
        answer: 'Odcinek starej drogi nadbrzeżnej ER101 oraz teren przy Cascata dos Anjos są oficjalnie zamknięte ze względów bezpieczeństwa i ryzyka osuwisk skalnych. Należy przestrzegać lokalnych blokad i komunikatów.',
      },
    ],
    uk: [
      {
        question: 'Чи відкритий зараз водоспад Cascata dos Anjos на Мадейрі?',
        answer: 'Ділянка старої прибережної дороги ER101 та зона біля водоспаду Cascata dos Anjos офіційно закриті з міркувань безпеки через ризик каменепадів. Завжди дотримуйтесь огороджень і офіційних попереджень.',
      },
    ],
  },
};

export function getLocationFaqs(slug: string, locale: Locale): FaqItem[] {
  return LOCATION_FAQS[slug]?.[locale] ?? [];
}

const FAQ_HEADING: Record<Locale, string> = {
  en: 'Frequently asked questions',
  pt: 'Perguntas frequentes',
  de: 'Häufige Fragen',
  fr: 'Questions fréquentes',
  es: 'Preguntas frecuentes',
  pl: 'Najczęstsze pytania',
  uk: 'Часті запитання',
};

export function getFaqHeading(locale: Locale): string {
  return FAQ_HEADING[locale];
}
