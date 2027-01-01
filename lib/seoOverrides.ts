import type { Camera } from '../components/cameraData';
import type { Locale } from './i18n/config';
import { TELEMETRY_LOCATION_H1 } from './locationTelemetryH1';
import { TELEMETRY_FAQS_PART_A } from './locationTelemetryFaqsA';
import { TELEMETRY_FAQS_PART_B } from './locationTelemetryFaqsB';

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
  ru: 'Гид по Мадейре'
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
    ru: {
      title: 'Аэропорт Мадейры (Фуншал FNC): живая вебкамера и рейсы',
      description: 'Смотрите круглосуточную онлайн-трансляцию взлётно-посадочной полосы аэропорта Мадейры (FNC/Фуншал). Проверяйте текущие предупреждения о ветре, табло прилётов, вылетов и погоду.',
      localContext: 'Международный аэропорт Мадейры имени Криштиану Роналду (FNC/LPMA) в Санта-Круш известен боковыми ветрами и низкой прибрежной облачностью, которые могут задерживать или перенаправлять посадки. Перед поездкой в терминал сверяйте живую трансляцию полосы с предупреждениями о ветре и историей посадок ниже.',
    }
  },
  'funchal-pontinha': {
    en: {
      title: 'Funchal Pontinha Live Webcam (HD) — Harbour & Bay',
      description: 'Watch the live HD webcam at Funchal Pontinha pier in Madeira. Check cruise ships in Funchal harbour, ocean waves, sunshine, and south-coast weather now.',
      localContext: 'Positioned beside Funchal’s Pontinha pier, this live HD stream looks over the cruise harbour, marina, and amphitheatre of Funchal bay. It is the quickest way to see whether the south coast is sunny, check docked cruise ships, or gauge sea conditions.',
    },
    pt: {
      title: 'Webcam Pontinha Funchal: Navios de Cruzeiro e Mar Hoje',
      description: 'Veja a webcam da Pontinha no Porto do Funchal: confirme navios de cruzeiro hoje, estado do mar na baía, nuvens e tempo na costa sul da Madeira agora.',
      localContext: 'Localizada junto ao cais da Pontinha, esta câmara mostra o Porto do Funchal, os navios de cruzeiro atracados hoje, o estado do mar na baía e a nebulosidade na costa sul. Ideal para confirmar rapidamente se há sol no Funchal e acompanhar o movimento portuário (horários oficiais de cruzeiros na APRAM — Portos da Madeira).',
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
    ru: {
      title: 'Фуншал Понтинья: живая вебкамера (HD) — Порт и залив',
      description: 'Смотрите живую HD-вебкамеру у причала Понтинья в Фуншале (Мадейра). Проверяйте круизные лайнеры в порту Фуншала, волны океана, солнце и погоду на южном побережье сейчас.',
      localContext: 'Расположенная у пирса Понтинья, эта HD-трансляция охватывает круизный порт, марину и амфитеатр залива Фуншал. Это самый быстрый способ увидеть, солнечно ли на южном побережье, проверить стоящие в порту лайнеры и оценить состояние океана.',
    }
  },
  'achada-do-teixeira': {
    en: {
      title: 'Achada do Teixeira Webcam Snapshot & Pico Ruivo Clouds',
      description: 'Live 5-min snapshot of Achada do Teixeira (1,592 m) before hiking PR1.2 to Pico Ruivo. Check mountain fog, cloud layer, and visibility right now.',
      localContext: 'Achada do Teixeira (1,592 m) is the starting point for the PR1.2 trail to Pico Ruivo, Madeira’s highest peak. This live snapshot refreshes every 5 minutes so you can check whether the upper ridge sits above the clouds or inside mountain fog before driving up from Santana.',
    },
    pt: {
      title: 'Webcam Achada do Teixeira (Snapshot 5 min) e Pico Ruivo',
      description: 'Imagem atualizada a cada 5 min da Achada do Teixeira (1 592 m) antes do trilho PR1.2 ao Pico Ruivo. Confirme nuvens, nevoeiro e visibilidade agora.',
      localContext: 'A Achada do Teixeira (1 592 m) é o ponto de partida do trilho PR1.2 até ao Pico Ruivo. A imagem em direto atualiza a cada 5 minutos para confirmar se os cumes estão acima das nuvens ou com nevoeiro antes de subir desde Santana.',
    },
    de: {
      title: 'Achada do Teixeira Webcam-Snapshot & Pico Ruivo Wolken',
      description: 'Alle 5 Min. aktualisiertes Live-Bild von Achada do Teixeira (1.592 m) vor dem PR1.2 zum Pico Ruivo: Nebel, Wolkenhöhe und Bergsicht jetzt prüfen.',
      localContext: 'Achada do Teixeira auf 1.592 m ist der Startpunkt der Wanderung PR1.2 zum Pico Ruivo. Das alle 5 Minuten aktualisierte Live-Bild zeigt sofort, ob die Gipfel über den Wolken oder im Bergnebel liegen.',
    },
    fr: {
      title: 'Webcam Achada do Teixeira (5 min) & Nuages Pico Ruivo',
      description: 'Image actualisée toutes les 5 min d’Achada do Teixeira (1 592 m) avant le sentier PR1.2 vers le Pico Ruivo : nuages, brouillard et visibilité.',
      localContext: 'Achada do Teixeira (1 592 m) est le point de départ du sentier PR1.2 vers le Pico Ruivo. Cette capture actualisée toutes les 5 minutes permet de voir si les crêtes sont dégagées ou dans les nuages avant de monter.',
    },
    es: {
      title: 'Webcam Achada do Teixeira (5 min) y Nubes Pico Ruivo',
      description: 'Imagen actualizada cada 5 min de Achada do Teixeira (1.592 m) antes de la ruta PR1.2 al Pico Ruivo: niebla, altura de nubes y visibilidad ahora.',
      localContext: 'Achada do Teixeira (1.592 m) es el inicio de la ruta PR1.2 hacia Pico Ruivo. La captura actualizada cada 5 minutos permite comprobar si las cumbres están despejadas o cubiertas de niebla antes de subir desde Santana.',
    },
    pl: {
      title: 'Achada do Teixeira Kamera (co 5 min) i Chmury Pico Ruivo',
      description: 'Aktualizowany co 5 min podgląd z Achada do Teixeira (1592 m) przed szlakiem PR1.2 na Pico Ruivo. Sprawdź mgłę, warstwę chmur i widoczność teraz.',
      localContext: 'Achada do Teixeira (1592 m) to punkt startowy szlaku PR1.2 na Pico Ruivo. Podgląd odświeżany co 5 minut pozwala sprawdzić przed wjazdem z Santany, czy szczyty są ponad chmurami, czy we mgle.',
    },
    uk: {
      title: 'Ашада-ду-Тейшейра: живий кадр (5 хв) і хмари Піку-Руйву',
      description: 'Оновлюваний кожні 5 хв кадр з Ашада-ду-Тейшейра (1592 м) перед маршрутом PR1.2 на Піку-Руйву: туман, висота хмар і видимість у горах зараз.',
      localContext: 'Ашада-ду-Тейшейра (1 592 м) — точка старту маршруту PR1.2 до Піку-Руйву. Кадр оновлюється кожні 5 хвилин, щоб ви могли перевірити перед підйомом із Сантани, чи відкриті хребти над хмарами, чи все в тумані.',
    },
    ru: {
      title: 'Ашада-ду-Тейшейра: снимок вебкамеры (5 мин) и облака Пику-Руйву',
      description: 'Обновляемый каждые 5 минут живой снимок с Ашада-ду-Тейшейра (1 592 м) перед походом PR1.2 на Пику-Руйву. Проверьте горный туман, слой облаков и видимость прямо сейчас.',
      localContext: 'Ашада-ду-Тейшейра (1 592 м) — отправная точка маршрута PR1.2 к Пику-Руйву, высочайшей вершине Мадейры. Этот снимок обновляется каждые 5 минут, позволяя проверить перед подъёмом из Сантаны, находятся ли верхние гребни над облаками или в горном тумане.',
    }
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
    ru: {
      title: 'Боавентура: живая вебкамера — Погода на северном побережье Мадейры',
      description: 'Смотрите живую вебкамеру в Боавентуре на северном побережье Мадейры. Проверяйте облачность, дождь и видимость в зелёных долинах в реальном времени перед поездкой на север.',
      localContext: 'Боавентура расположена на пышном северном побережье Мадейры, куда пассаты часто приносят облака и дожди, даже когда в Фуншале ясно и сухо. Используйте эту камеру, чтобы проверить видимость на севере перед поездкой в Сан-Криштован или на соседние левады.',
    }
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
    ru: {
      title: 'Эйра-ду-Серраду: живая вебкамера — Куррал-даш-Фрейраш',
      description: 'Смотрите живую вебкамеру Эйра-ду-Серраду с видом на Куррал-даш-Фрейраш (Долина Монахинь), Мадейра. Проверьте горные облака и видимость в долине перед подъёмом.',
      localContext: 'На высоте 1 095 м над Куррал-даш-Фрейраш панорама Эйра-ду-Серраду может смениться с ясной на плотный туман в долине за считанные минуты. Проверьте эту живую вебкамеру перед тем, как подниматься по извилистой горной дороге из Фуншала.',
    }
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
    ru: {
      title: 'Пику-ду-Ариейру: живая вебкамера (1 818 м) — Облака и рассвет',
      description: 'Смотрите живую вебкамеру Пику-ду-Ариейру на высоте 1 818 м на Мадейре. Проверяйте инверсию облаков, видимость на рассвете и горную погоду перед подъёмом.',
      localContext: 'На высоте 1 818 м Пику-ду-Ариейру — самое известное место для встречи рассвета на Мадейре и начало горного хребта PR1. Совмещайте этот прямой эфир с нашим прогнозом облачности на рассвете в гиде по Пику-ду-Ариейру, чтобы поймать чистое море облаков.',
    }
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
    ru: {
      title: 'Машику: живая вебкамера — Бухта восточного побережья и погода',
      description: 'Смотрите живую вебкамеру Машику на восточном побережье Мадейры рядом с аэропортом FNC. Наблюдайте за бухтой, облачностью и пляжной погодой в реальном времени.',
      localContext: 'Машику расположен в защищённой долине на восточном побережье всего в нескольких минутах от аэропорта Мадейры, с золотым песчаным пляжем и спокойной бухтой. Проверьте эту камеру для быстрой оценки солнца и ветра на востоке острова.',
    }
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
    ru: {
      title: 'Аэропорт Мадейры (FNC): история полосы, терминал и прилёты',
      description: 'Гид по Международному аэропорту Мадейры имени Криштиану Роналду (FNC) в Санта-Круш: история знаменитой полосы на 180 опорах над океаном, обзор терминала и советы по прилёту.',
    }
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
    ru: {
      title: 'Cascata dos Anjos (Водопад Ангелов): открыт или закрыт?',
      description: 'Водопад Cascata dos Anjos рядом с Понта-ду-Сол на Мадейре: текущий статус закрытия, предупреждение о безопасности на старой прибрежной дороге ER101, координаты на карте и советы.',
    }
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
    ru: {
      title: 'PR13 Vereda do Fanal, Мадейра: гид по маршруту и статус',
      description: 'Полный гид по маршруту PR13 Vereda do Fanal от Paul da Serra до леса Фанал: ключевые точки, советы по погоде, как добраться и официальная проверка доступности троп.',
    }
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
    ru: {
      title: 'Споттинг в аэропорту Мадейры: лучшая точка обзора полосы (FNC)',
      description: 'Планируйте плейнспоттинг на Rampa do Cano над полосой аэропорта Мадейры (FNC) в Санта-Круш. Точные координаты, советы по времени прилётов и ссылка на живую вебкамеру FNC.',
    }
  },
  'fanal-forest': {
    en: {
      title: 'Fanal Forest Fog Forecast, Live Conditions & Nearby Cam',
      description: 'Is there fog in Fanal Forest today? Check hourly cloud-level, mist probability, visibility, wind at 1,150 m, and nearby Rabaçal & Seixal live webcams.',
    },
    pt: {
      title: 'Floresta do Fanal: Nevoeiro Agora, Tempo e Webcam',
      description: 'Há nevoeiro no Fanal hoje? Consulte a previsão horária de nuvens baixas, visibilidade e vento a 1 150 m, além das webcams próximas do Rabaçal e Seixal.',
    },
    de: {
      title: 'Fanal Wald Nebel-Prognose, Wetter & Live-Webcam',
      description: 'Gibt es heute Nebel im Fanal-Lorbeerwald auf Madeira? Prüfen Sie stündliche Wolkenhöhe, Sichtweite, Wind auf 1.150 m und nahe Live-Webcams.',
    },
    fr: {
      title: 'Forêt de Fanal : Brouillard en Direct, Météo & Webcam',
      description: 'Y a-t-il du brouillard à Fanal aujourd’hui ? Vérifiez la hauteur des nuages, la visibilité et le vent à 1 150 m ainsi que les webcams de Rabaçal.',
    },
    es: {
      title: 'Bosque de Fanal: Niebla Hoy, Clima y Webcam Cercana',
      description: '¿Hay niebla en el Bosque de Fanal hoy? Consulta la previsión horaria de nubes bajas, visibilidad y viento a 1.150 m junto a las webcams de Rabaçal.',
    },
    pl: {
      title: 'Las Fanal: Prognoza Mgły, Pogoda i Kamery na Żywo',
      description: 'Czy w lesie Fanal jest dziś mgła? Sprawdź godzinową prognozę niskich chmur, widoczności i wiatru na 1150 m oraz pobliskie kamery Rabaçal i Seixal.',
    },
    uk: {
      title: 'Ліс Фанал: прогноз туману, погода та найближчі камери',
      description: 'Чи є сьогодні туман у лісі Фанал? Перевірте погодинний прогноз низьких хмар, видимості й вітру на 1 150 м та живі вебкамери Рабасал і Сейшал.',
    },
    ru: {
      title: 'Лес Фанал: прогноз тумана, живые условия и ближайшая камера',
      description: 'Есть ли сегодня туман в лесу Фанал? Проверьте почасовую высоту облаков, вероятность тумана, видимость, ветер на 1 150 м и живые вебкамеры Рабасала и Сейшала.',
    }
  },
  'cabo-girao-skywalk': {
    en: {
      title: 'Cabo Girão Skywalk: Live Clouds, Visibility & Tickets',
      description: 'Check live cloud cover and ocean visibility at Cabo Girão Skywalk (580 m) before you go, plus nearby Câmara de Lobos webcam, parking and ticket info.',
    },
    pt: {
      title: 'Cabo Girão Skywalk: Nuvens Agora, Visibilidade e Bilhetes',
      description: 'Confirme nuvens e visibilidade no Miradouro do Cabo Girão (580 m) antes de ir, com webcam próxima de Câmara de Lobos, estacionamento e bilhetes.',
    },
    de: {
      title: 'Cabo Girão Skywalk: Live-Sicht, Wolken & Tickets',
      description: 'Prüfen Sie aktuelle Wolken und Sicht am Cabo Girão Skywalk (580 m) vor Ihrem Besuch, inklusive Webcam Câmara de Lobos, Parken und Ticket-Infos.',
    },
    fr: {
      title: 'Cabo Girão Skywalk : Nuages, Visibilité & Billets',
      description: 'Vérifiez la couverture nuageuse et la visibilité au Cabo Girão (580 m) avant votre visite, avec la webcam proche de Câmara de Lobos et les billets.',
    },
    es: {
      title: 'Cabo Girão Skywalk: Nubes, Visibilidad y Entradas',
      description: 'Comprueba las nubes y visibilidad en Cabo Girão (580 m) antes de ir, con cámara cercana en Câmara de Lobos, aparcamiento e información de entradas.',
    },
    pl: {
      title: 'Cabo Girão Skywalk: Widoczność, Chmury i Bilety',
      description: 'Sprawdź aktualne chmury i widoczność na tarasie Cabo Girão (580 m) przed wizytą, a także kamerę w Câmara de Lobos, parking i informacje o biletach.',
    },
    uk: {
      title: 'Кабу-Жіран Skywalk: хмари, видимість і квитки',
      description: 'Перевірте хмарність і видимість океану на скляній платформі Кабу-Жіран (580 м) перед поїздкою, а також камеру Камара-де-Лобуш і квитки.',
    },
    ru: {
      title: 'Кабу-Жиран Skywalk: облака, видимость и билеты',
      description: 'Проверьте облачность и видимость океана на Кабу-Жиран Skywalk (580 м) перед поездкой, а также ближайшую вебкамеру Камара-де-Лобуш, парковку и информацию о билетах.',
    }
  },
  'ponta-de-sao-lourenco': {
    en: {
      title: 'Ponta de São Lourenço (PR8): Live Wind, Weather & Cam',
      description: 'Check live wind gusts, cloud cover, and sunrise visibility on Ponta de São Lourenço (PR8) before hiking Madeira’s eastern peninsula, plus nearby cams.',
    },
    pt: {
      title: 'Ponta de São Lourenço (PR8): Vento, Tempo e Webcam',
      description: 'Consulte rajadas de vento, nuvens e visibilidade na Ponta de São Lourenço (PR8) antes de caminhar na península leste da Madeira e veja webcams próximas.',
    },
    de: {
      title: 'Ponta de São Lourenço (PR8): Wind, Wetter & Webcam',
      description: 'Prüfen Sie aktuelle Windböen, Wolken und Sicht für die Wanderung PR8 Ponta de São Lourenço auf Madeiras Osthalbinsel sowie nahegelegene Webcams.',
    },
    fr: {
      title: 'Ponta de São Lourenço (PR8) : Vent, Météo & Webcam',
      description: 'Vérifiez les rafales de vent, les nuages et la visibilité sur la randonnée PR8 Ponta de São Lourenço avant de partir, avec les webcams proches.',
    },
    es: {
      title: 'Ponta de São Lourenço (PR8): Viento, Clima y Webcam',
      description: 'Consulta rachas de viento, nubes y visibilidad en la ruta PR8 Ponta de São Lourenço antes de caminar por la península este de Madeira y webcams.',
    },
    pl: {
      title: 'Ponta de São Lourenço (PR8): Wiatr, Pogoda i Kamera',
      description: 'Sprawdź aktualne porywy wiatru, zachmurzenie i widoczność na szlaku PR8 Ponta de São Lourenço przed wyjściem na wschodni półwysep Madery.',
    },
    uk: {
      title: 'Понта-де-Сан-Лоренсу (PR8): вітер, погода і камера',
      description: 'Перевірте пориви вітру, хмарність і видимість на маршруті PR8 Понта-де-Сан-Лоренсу перед виходом на східний мис Мадейри та найближчі камери.',
    },
    ru: {
      title: 'Понта-де-Сан-Лоренсу (PR8): ветер, погода и камера',
      description: 'Проверьте порывы ветра, облачность и видимость на рассвете на Понта-де-Сан-Лоренсу (PR8) перед походом по восточному полуострову Мадейры и ближайшие камеры.',
    }
  },
  'pr6-25-fontes': {
    en: {
      title: 'PR6 Levada das 25 Fontes: Live Weather, Rain & Cam',
      description: 'Check live Rabaçal webcam, hourly rain, fog and visibility before hiking PR6 Levada das 25 Fontes, plus SIMplifica trail slots and parking tips.',
    },
    pt: {
      title: 'PR6 Levada das 25 Fontes: Tempo, Chuva e Webcam',
      description: 'Consulte a webcam do Rabaçal, chuva horária e nevoeiro antes de fazer a PR6 Levada das 25 Fontes, com vagas SIMplifica e dicas de estacionamento.',
    },
    de: {
      title: 'PR6 Levada das 25 Fontes: Wetter, Regen & Webcam',
      description: 'Prüfen Sie die Rabaçal-Webcam, stündlichen Regen und Nebel vor der Wanderung PR6 Levada das 25 Fontes sowie SIMplifica-Slots und Parktipps.',
    },
    fr: {
      title: 'PR6 Levada das 25 Fontes : Météo, Pluie & Webcam',
      description: 'Consultez la webcam de Rabaçal, la pluie horaire et le brouillard avant la randonnée PR6 Levada das 25 Fontes, avec créneaux SIMplifica et accès.',
    },
    es: {
      title: 'PR6 Levada das 25 Fontes: Clima, Lluvia y Webcam',
      description: 'Comprueba la webcam de Rabaçal, lluvia por horas y niebla antes de hacer la PR6 Levada das 25 Fontes, además de plazas SIMplifica y aparcamiento.',
    },
    pl: {
      title: 'PR6 Levada das 25 Fontes: Pogoda, Deszcz i Kamera',
      description: 'Sprawdź kamerę Rabaçal, godzinowe opady i mgłę przed szlakiem PR6 Levada das 25 Fontes oraz wolne sloty SIMplifica i praktyczne wskazówki.',
    },
    uk: {
      title: 'PR6 Левада 25 Фонтеш: погода, дощ і камера Рабасал',
      description: 'Перевірте живу камеру Рабасал, погодинні опади й туман перед походом PR6 Левада 25 Фонтеш, а також слоти SIMplifica і поради з паркування.',
    },
    ru: {
      title: 'PR6 Левада даш 25 Фонтеш: погода, дождь и камера',
      description: 'Проверьте живую вебкамеру Рабасала, почасовой дождь, туман и видимость перед походом PR6 Левада даш 25 Фонтеш, а также слоты SIMplifica и советы по парковке.',
    }
  },
  'pr9-levada-do-caldeirao-verde': {
    en: {
      title: 'PR9 Caldeirão Verde: Live Rain, Trail Weather & Cam',
      description: 'Check hourly rainfall, mountain fog, and visibility before hiking PR9 Levada do Caldeirão Verde from Queimadas, plus nearby Santana & Pico cams.',
    },
    pt: {
      title: 'PR9 Caldeirão Verde: Chuva, Tempo no Trilho e Webcam',
      description: 'Consulte chuva horária, nevoeiro e visibilidade antes de fazer a PR9 Levada do Caldeirão Verde a partir das Queimadas, com webcams próximas.',
    },
    de: {
      title: 'PR9 Caldeirão Verde: Regen, Wanderwetter & Webcam',
      description: 'Prüfen Sie stündlichen Niederschlag, Nebel und Sicht vor der PR9 Levada do Caldeirão Verde ab Queimadas sowie nahe Webcams bei Santana.',
    },
    fr: {
      title: 'PR9 Caldeirão Verde : Pluie, Météo Sentier & Webcam',
      description: 'Vérifiez la pluie horaire, le brouillard et la visibilité avant la PR9 Levada do Caldeirão Verde depuis Queimadas et les webcams de Santana.',
    },
    es: {
      title: 'PR9 Caldeirão Verde: Lluvia, Clima de Ruta y Webcam',
      description: 'Consulta la lluvia por horas, niebla y visibilidad antes de recorrer la PR9 Levada do Caldeirão Verde desde Queimadas, más webcams cercanas.',
    },
    pl: {
      title: 'PR9 Caldeirão Verde: Deszcz, Pogoda na Szlaku i Kamera',
      description: 'Sprawdź godzinowe opady, mgłę i widoczność przed wędrówką PR9 Levada do Caldeirão Verde z Queimadas oraz pobliskie kamery w Santanie.',
    },
    uk: {
      title: 'PR9 Кальдейран-Верде: дощ, погода на маршруті і камера',
      description: 'Перевірте погодинні опади, туман і видимість перед походом PR9 Левада Кальдейран-Верде з Кеймадаш, а також найближчі камери Сантани.',
    },
    ru: {
      title: 'PR9 Калдейран-Верде: дождь, погода на маршруте и камера',
      description: 'Проверьте почасовые осадки, горный туман и видимость перед походом PR9 Левада-ду-Калдейран-Верде от Кеймадаш, а также ближайшие камеры Сантаны и Пику.',
    }
  },
  'achadas-da-cruz-cable-car': {
    en: {
      title: 'Achadas da Cruz Cable Car: Live Wind, Hours & Status',
      description: 'Check live wind speed, clouds, and visibility at Achadas da Cruz cable car before driving to Madeira’s northwest coast, plus Porto Moniz webcams.',
    },
    pt: {
      title: 'Teleférico das Achadas da Cruz: Vento, Horário e Tempo',
      description: 'Confirme vento, nuvens e visibilidade no Teleférico das Achadas da Cruz antes de ir à costa noroeste da Madeira, com webcams de Porto Moniz.',
    },
    de: {
      title: 'Seilbahn Achadas da Cruz: Wind, Zeiten & Wetter',
      description: 'Prüfen Sie aktuellen Wind, Wolken und Sicht an der Seilbahn Achadas da Cruz vor der Fahrt an Madeiras Nordwestküste sowie Porto-Moniz-Webcams.',
    },
    fr: {
      title: 'Téléphérique Achadas da Cruz : Vent, Horaires & Météo',
      description: 'Vérifiez le vent, les nuages et la visibilité au téléphérique d’Achadas da Cruz avant de partir sur la côte nord-ouest, avec webcams Porto Moniz.',
    },
    es: {
      title: 'Teleférico Achadas da Cruz: Viento, Horarios y Clima',
      description: 'Comprueba el viento, nubes y visibilidad en el teleférico de Achadas da Cruz antes de ir al noroeste de Madeira, junto a webcams de Porto Moniz.',
    },
    pl: {
      title: 'Kolejka Achadas da Cruz: Wiatr, Godziny i Pogoda',
      description: 'Sprawdź aktualny wiatr, chmury i widoczność przy kolejce Achadas da Cruz przed wyjazdem na północny zachód Madery oraz kamery Porto Moniz.',
    },
    uk: {
      title: 'Канатна дорога Ашадаш-да-Круш: вітер, графік і погода',
      description: 'Перевірте вітер, хмарність і видимість біля канатної дороги Ашадаш-да-Круш перед поїздкою на північний захід Мадейри та камери Порту-Моніш.',
    },
    ru: {
      title: 'Канатная дорога Ашадаш-да-Круш: ветер, часы работы и статус',
      description: 'Проверьте скорость ветра, облачность и видимость у канатной дороги Ашадаш-да-Круш перед поездкой на северо-западное побережье Мадейры и вебкамеры Порту-Мониш.',
    }
  },
  'ponta-do-rosto': {
    en: {
      title: 'Ponta do Rosto Sunrise: Live Clouds, Visibility & Cam',
      description: 'Plan sunrise at Miradouro da Ponta do Rosto with hourly cloud cover, wind, and visibility forecasts for Madeira’s eastern cliffs plus nearby cams.',
    },
    pt: {
      title: 'Nascer do Sol Ponta do Rosto: Nuvens, Vento e Webcam',
      description: 'Planeie o nascer do sol no Miradouro da Ponta do Rosto com previsão horária de nuvens, vento e visibilidade na costa leste e webcams próximas.',
    },
    de: {
      title: 'Ponta do Rosto Sonnenaufgang: Wolken, Sicht & Webcam',
      description: 'Planen Sie den Sonnenaufgang am Miradouro da Ponta do Rosto mit stündlicher Wolken-, Wind- und Sichtprognose für Madeiras Ostküste plus Webcams.',
    },
    fr: {
      title: 'Lever du Soleil Ponta do Rosto : Nuages, Vent & Webcam',
      description: 'Préparez le lever du soleil au Miradouro da Ponta do Rosto avec les prévisions horaires de nuages, vent et visibilité sur la côte est de Madère.',
    },
    es: {
      title: 'Amanecer Ponta do Rosto: Nubes, Visibilidad y Webcam',
      description: 'Planifica el amanecer en el Miradouro da Ponta do Rosto con previsión horaria de nubes, viento y visibilidad en la costa este de Madeira.',
    },
    pl: {
      title: 'Wschód Słońca Ponta do Rosto: Chmury, Wiatr i Kamera',
      description: 'Zaplanuj wschód słońca na Miradouro da Ponta do Rosto z godzinową prognozą chmur, wiatru i widoczności na wschodnim wybrzeżu Madery.',
    },
    uk: {
      title: 'Схід сонця на Понта-ду-Рошту: хмари, видимість і камера',
      description: 'Плануйте світанок на Мірадоуру Понта-ду-Рошту з погодинним прогнозом хмарності, вітру та видимості на східному узбережжі Мадейри.',
    },
    ru: {
      title: 'Рассвет на Понта-ду-Рошту: облака, видимость и камера',
      description: 'Планируйте рассвет на Miradouro da Ponta do Rosto с почасовым прогнозом облачности, ветра и видимости на восточных утёсах Мадейры и ближайшими камерами.',
    }
  },
  'porto-moniz-natural-pools': {
    en: {
      title: 'Porto Moniz Natural Pools: Live Webcam, Waves & Weather',
      description: 'Check live Porto Moniz volcanic pools webcam, Atlantic waves, hourly cloud cover and wind before swimming on Madeira’s northwest coast, plus parking tips.',
    },
    pt: {
      title: 'Piscinas Naturais de Porto Moniz: Webcam, Mar e Tempo',
      description: 'Veja a webcam em direto das Piscinas Naturais de Porto Moniz, ondulação do mar, nuvens e vento antes de nadar na costa noroeste da Madeira, com mapa.',
    },
    de: {
      title: 'Naturpools Porto Moniz: Live-Webcam, Wellen & Wetter',
      description: 'Prüfen Sie die Live-Webcam der Vulkan-Naturpools in Porto Moniz, Atlantikwellen, Wolken und Wind vor dem Baden an Madeiras Nordwestküste plus Tipps.',
    },
    fr: {
      title: 'Piscines Naturelles Porto Moniz : Webcam, Mer & Météo',
      description: 'Consultez la webcam en direct des piscines naturelles volcaniques de Porto Moniz, la houle, les nuages et le vent avant de vous baigner à Madère.',
    },
    es: {
      title: 'Piscinas Naturales Porto Moniz: Webcam, Mar y Clima',
      description: 'Consulta la webcam en directo de las piscinas naturales de Porto Moniz, oleaje atlántico, nubes y viento antes de bañarte en el noroeste de Madeira.',
    },
    pl: {
      title: 'Baseny Naturalne Porto Moniz: Kamera, Fale i Pogoda',
      description: 'Sprawdź kamerę na żywo z wulkanicznych basenów naturalnych Porto Moniz, wysokość fal, chmury i wiatr przed kąpielą na północnym zachodzie Madery.',
    },
    uk: {
      title: 'Природні басейни Порту-Моніш: вебкамера, хвилі й погода',
      description: 'Перевірте живу вебкамеру лавових басейнів Порту-Моніш, хвилі Атлантики, хмарність і вітер перед купанням на північному заході Мадейри та карту.',
    },
    ru: {
      title: 'Природные бассейны Порту-Мониш: вебкамера, волны и погода',
      description: 'Проверьте живую вебкамеру вулканических бассейнов Порту-Мониш, волны Атлантики, почасовую облачность и ветер перед купанием на северо-западе Мадейры, а также советы по парковке.',
    }
  },
  'praia-do-porto-do-seixal': {
    en: {
      title: 'Seixal Black Sand Beach: Live Webcam, Clouds & Weather',
      description: 'Check live Seixal Beach webcam, ocean waves, hourly fog and visibility at Praia do Porto do Seixal on Madeira’s north coast before driving, plus parking.',
    },
    pt: {
      title: 'Praia do Porto do Seixal: Webcam em Direto, Mar e Tempo',
      description: 'Consulte a webcam em direto da Praia do Porto do Seixal, estado do mar, nuvens e vento nesta praia de areia preta na costa norte da Madeira antes de ir.',
    },
    de: {
      title: 'Seixal Strand (Praia do Porto do Seixal): Webcam & Wetter',
      description: 'Sehen Sie die Live-Webcam am schwarzen Sandstrand Praia do Porto do Seixal, Wellen, Wolken und Wind an Madeiras Nordküste vor der Fahrt plus Parken.',
    },
    fr: {
      title: 'Plage de Sable Noir de Seixal : Webcam, Mer & Météo',
      description: 'Vérifiez la webcam en direct de la plage de sable noir de Seixal (Praia do Porto do Seixal), les vagues, nuages et vent sur la côte nord de Madère.',
    },
    es: {
      title: 'Playa de Seixal (Praia do Porto do Seixal): Webcam y Clima',
      description: 'Mira la webcam en directo de la playa de arena negra de Seixal (Praia do Porto do Seixal), oleaje, nubes y viento en la costa norte de Madeira hoy.',
    },
    pl: {
      title: 'Czarna Plaża Seixal: Kamera na Żywo, Fale i Pogoda',
      description: 'Sprawdź kamerę na żywo z czarnej plaży Praia do Porto do Seixal, fale oceanu, chmury i wiatr na północnym wybrzeżu Madery przed wyjazdem na miejsce.',
    },
    uk: {
      title: 'Чорний пляж Сейшал (Seixal): вебкамера, хвилі й погода',
      description: 'Дивіться живу вебкамеру чорного пляжу Прая-ду-Порту-ду-Сейшал, хвилі, хмарність і видимість на північному узбережжі Мадейри перед поїздкою.',
    },
    ru: {
      title: 'Чёрный пляж Сейшал: живая вебкамера, облака и погода',
      description: 'Проверьте живую вебкамеру пляжа Сейшал, волны океана, почасовой туман и видимость на Praia do Porto do Seixal на северном побережье Мадейры перед поездкой, плюс парковка.',
    }
  },
  'miradouro-do-guindaste': {
    en: {
      title: 'Miradouro do Guindaste: Sunrise Clouds, Weather & Cam',
      description: 'Check live sunrise cloud cover, wind, and visibility at Miradouro do Guindaste skywalk in Faial, plus the nearby Praia do Faial webcam.',
    },
    pt: {
      title: 'Miradouro do Guindaste: Nuvens, Nascer do Sol e Webcam',
      description: 'Confirme nuvens ao nascer do sol, vento e visibilidade no Miradouro do Guindaste no Faial, com acesso à webcam próxima da Praia do Faial.',
    },
    de: {
      title: 'Miradouro do Guindaste: Sonnenaufgang, Wetter & Webcam',
      description: 'Prüfen Sie Wolken zum Sonnenaufgang, Wind und Sicht am Miradouro do Guindaste in Faial inklusive der nahen Webcam Praia do Faial.',
    },
    fr: {
      title: 'Miradouro do Guindaste : Lever du Soleil, Météo & Cam',
      description: 'Vérifiez les nuages au lever du soleil, le vent et la visibilité au Miradouro do Guindaste à Faial avec la webcam voisine de Praia do Faial.',
    },
    es: {
      title: 'Miradouro do Guindaste: Amanecer, Clima y Webcam',
      description: 'Comprueba las nubes al amanecer, viento y visibilidad en el Miradouro do Guindaste en Faial, junto con la webcam cercana de Praia do Faial.',
    },
    pl: {
      title: 'Miradouro do Guindaste: Wschód Słońca, Pogoda i Kamera',
      description: 'Sprawdź chmury o wschodzie słońca, wiatr i widoczność na tarasie Miradouro do Guindaste w Faial oraz pobliską kamerę Praia do Faial.',
    },
    uk: {
      title: 'Мірадоуру-ду-Гіндаште: світанок, хмари, погода і камера',
      description: 'Перевірте хмарність на світанку, вітер і видимість на скляній терасі Мірадоуру-ду-Гіндаште у Фаялі та найближчу камеру Прая-ду-Фаял.',
    },
    ru: {
      title: 'Miradouro do Guindaste: облака на рассвете, погода и камера',
      description: 'Проверьте облачность на рассвете, ветер и видимость на стеклянной площадке Miradouro do Guindaste в Фаяле, а также ближайшую вебкамеру Прая-ду-Фаял.',
    }
  },
};

export function getExploreSeoOverride(slug: string, locale: Locale): SeoMetaOverride | null {
  return EXPLORE_SEO_OVERRIDES[slug]?.[locale] ?? null;
}

export function getExploreH1Override(slug: string, locale: Locale): string | null {
  return TELEMETRY_LOCATION_H1[slug]?.[locale] ?? null;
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
  'fanal-forest': 'rabacal',
  'cabo-girao-skywalk': 'camara-de-lobos',
  'ponta-de-sao-lourenco': 'canical',
  'ponta-do-rosto': 'canical',
  'miradouro-do-guindaste': 'praia-do-faial',
  'pr9-levada-do-caldeirao-verde': 'achada-do-teixeira',
  'achadas-da-cruz-cable-car': 'porto-moniz',
  'anjos-waterfall': 'ponta-do-sol',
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
  ru: {
    eyebrow: 'Доступна живая вебкамера',
    title: 'Проверьте условия на месте перед выездом',
    description: 'Посмотрите текущую трансляцию с камеры, облачность и видимость в этой локации.',
    cta: 'Открыть вебкамеру →',
    airportTitle: 'Живая вебкамера и ветер в аэропорту Мадейры (FNC)',
    airportDesc: 'Смотрите трансляцию полосы в реальном времени, текущие предупреждения IPMA о ветре и историю посадок FNC.',
    airportCta: 'Открыть камеру FNC и ветер →',
  }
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
    ru: {
      eyebrow: 'Бронирование троп и горные камеры',
      title: 'Проверьте доступность PR13 и погоду на плато',
      description: 'Перед выходом на PR13 Vereda do Fanal проверьте официальные слоты бронирования маршрутов PR в SIMplifica и ближайшую вебкамеру на Paul da Serra:',
      links: [
        { href: '/trail-availability', label: 'Проверить доступность троп PR →' },
        { href: '/cameras/rabacal', label: 'Живая камера Рабасала (рядом)' },
      ],
    }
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
  ...TELEMETRY_FAQS_PART_A,
  ...TELEMETRY_FAQS_PART_B,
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
    ru: [
      {
        question: 'Есть ли живая вебкамера на Miradouro da Bica da Cana?',
        answer: 'Прямо на Bica da Cana нет стационарной публичной вебкамеры. Используйте почасовой прогноз видимости и высоты облаков выше вместе с ближайшими вебкамерами Рабасала и Пику-ду-Ариейру перед поездкой на Paul da Serra.',
      },
      {
        question: 'Когда лучше всего посетить Bica da Cana, чтобы увидеть инверсию облаков?',
        answer: 'Рассвет и раннее утро дают наибольший шанс увидеть море облаков ниже плато на высоте 1 560 м с видом на Пику-Руйву и Пику-ду-Ариейру.',
      },
    ]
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
  ru: 'Частые вопросы'
};

export function getFaqHeading(locale: Locale): string {
  return FAQ_HEADING[locale];
}
