import type { Locale } from './config';
import type { CloudLayerStatus, NearbyCameraKind, VisibilityVerdict } from '../visibilityForecast';

export type ViewpointVisibilityCopy = {
  intlLocale: string;
  heading: (name: string) => string;
  ssrLead: (name: string) => string;
  nextHoursTitle: string;
  nextSunriseTitle: string;
  todayLabel: string;
  tomorrowLabel: string;
  madeiraTimeNote: string;
  verdicts: Record<VisibilityVerdict, string>;
  cloudLayers: Record<Exclude<CloudLayerStatus, null>, string>;
  loadingNote: string;
  unavailableNote: string;
  staleNote: string;
  incompleteNote: string;
  columns: {
    time: string;
    visibility: string;
    lowClouds: string;
    precipitation: string;
    wind: string;
  };
  units: {
    km: string;
    m: string;
    mm: string;
    kmh: string;
  };
  sourceLabel: string;
  updatedLabel: string;
  forecastNotice: string;
  nearbyCamerasTitle: (name: string) => string;
  nearbyCamerasNote: (name: string) => string;
  cameraKindLabels: Record<NearbyCameraKind, string>;
  cameraNames: Record<string, string>;
  distanceAway: (km: string) => string;
  alternativeHeading: string;
  alternativeLinkLabel: string;
  alternativeNote: string;
};

export const viewpointVisibilityCopy: Record<Locale, ViewpointVisibilityCopy> = {
  en: {
    intlLocale: 'en-GB',
    heading: (name) => `What is the visibility at ${name}?`,
    ssrLead: (name) => `There is no live webcam directly at ${name}. Check the model visibility forecast for the next few hours and next sunrise below, plus nearby cameras.`,
    nextHoursTitle: 'Next few hours',
    nextSunriseTitle: 'Next sunrise',
    todayLabel: 'Today',
    tomorrowLabel: 'Tomorrow',
    madeiraTimeNote: 'Madeira time (Atlantic/Madeira)',
    verdicts: {
      good: 'Likely good visibility',
      fog_risk: 'Possible fog or low clouds',
      insufficient_data: 'Not enough data',
    },
    cloudLayers: {
      clouds_below: 'Clouds likely below viewpoint',
      in_cloud: 'Viewpoint likely in cloud',
    },
    loadingNote: 'Loading latest forecast…',
    unavailableNote: 'Forecast service is temporarily unavailable. Use the nearby cameras below and check again later.',
    staleNote: 'Forecast data is outdated, so no visibility conclusion is shown.',
    incompleteNote: 'Some forecast fields are missing, so visibility cannot be confirmed.',
    columns: {
      time: 'Time',
      visibility: 'Visibility',
      lowClouds: 'Low clouds',
      precipitation: 'Rain',
      wind: 'Wind',
    },
    units: { km: 'km', m: 'm', mm: 'mm', kmh: 'km/h' },
    sourceLabel: 'Source',
    updatedLabel: 'Updated',
    forecastNotice: 'Weather model forecast, not live observation. It does not confirm road or trail access status.',
    nearbyCamerasTitle: (name) => `Nearby cameras (not a view from ${name})`,
    nearbyCamerasNote: (name) => `These cameras show nearby locations, not ${name} itself. Cloud height and visibility at the viewpoint can differ.`,
    cameraKindLabels: {
      video: 'nearby webcam',
      snapshot: 'periodic snapshots',
    },
    cameraNames: {
      rabacal: 'Rabaçal',
      boaventura: 'Boaventura',
      'achada-do-teixeira': 'Achada do Teixeira',
      'pico-do-arieiro': 'Pico do Arieiro',
    },
    distanceAway: (km) => `${km} km away`,
    alternativeHeading: 'Separate mountain viewpoint',
    alternativeLinkLabel: 'Pico do Arieiro sunrise forecast',
    alternativeNote: 'Separate location on the central ridge — check its own forecast before deciding.',
  },
  pt: {
    intlLocale: 'pt-PT',
    heading: (name) => `Como está a visibilidade na ${name}?`,
    ssrLead: (name) => `Não existe webcam direta na ${name}. Consulte abaixo a previsão de visibilidade para as próximas horas e o próximo nascer do sol, além das câmaras próximas.`,
    nextHoursTitle: 'Próximas horas',
    nextSunriseTitle: 'Próximo nascer do sol',
    todayLabel: 'Hoje',
    tomorrowLabel: 'Amanhã',
    madeiraTimeNote: 'Hora da Madeira (Atlantic/Madeira)',
    verdicts: {
      good: 'Visibilidade provavelmente boa',
      fog_risk: 'Possível nevoeiro ou nuvens baixas',
      insufficient_data: 'Dados insuficientes',
    },
    cloudLayers: {
      clouds_below: 'Nuvens provavelmente abaixo do miradouro',
      in_cloud: 'Miradouro provavelmente dentro das nuvens',
    },
    loadingNote: 'A carregar a previsão mais recente…',
    unavailableNote: 'O serviço de previsão está temporariamente indisponível. Consulte as câmaras próximas abaixo e tente novamente.',
    staleNote: 'Os dados de previsão estão desatualizados; não é possível dar uma conclusão.',
    incompleteNote: 'Faltam alguns dados da previsão; a visibilidade não pode ser confirmada.',
    columns: {
      time: 'Hora',
      visibility: 'Visibilidade',
      lowClouds: 'Nuvens baixas',
      precipitation: 'Chuva',
      wind: 'Vento',
    },
    units: { km: 'km', m: 'm', mm: 'mm', kmh: 'km/h' },
    sourceLabel: 'Fonte',
    updatedLabel: 'Atualizado',
    forecastNotice: 'Previsão de modelo meteorológico, não observação em direto. Não confirma o estado de acesso de estradas ou trilhos.',
    nearbyCamerasTitle: (name) => `Câmaras próximas (não é a vista da ${name})`,
    nearbyCamerasNote: (name) => `Estas câmaras mostram zonas próximas, não o miradouro da ${name}. As nuvens e a visibilidade podem ser diferentes.`,
    cameraKindLabels: {
      video: 'webcam próxima',
      snapshot: 'imagens periódicas',
    },
    cameraNames: {
      rabacal: 'Rabaçal',
      boaventura: 'Boaventura',
      'achada-do-teixeira': 'Achada do Teixeira',
      'pico-do-arieiro': 'Pico do Arieiro',
    },
    distanceAway: (km) => `a ${km} km`,
    alternativeHeading: 'Outro miradouro de montanha',
    alternativeLinkLabel: 'Previsão do nascer do sol no Pico do Arieiro',
    alternativeNote: 'Localização separada no maciço central — verifique a previsão própria antes de ir.',
  },
  de: {
    intlLocale: 'de-DE',
    heading: (name) => `Wie ist die Sicht an der ${name}?`,
    ssrLead: (name) => `Direkt an der ${name} gibt es keine Live-Webcam. Unten findest du die Sichtprognose für die nächsten Stunden und den nächsten Sonnenaufgang sowie nahegelegene Kameras.`,
    nextHoursTitle: 'Nächste Stunden',
    nextSunriseTitle: 'Nächster Sonnenaufgang',
    todayLabel: 'Heute',
    tomorrowLabel: 'Morgen',
    madeiraTimeNote: 'Madeira-Zeit (Atlantic/Madeira)',
    verdicts: {
      good: 'Voraussichtlich gute Sicht',
      fog_risk: 'Nebel oder tiefe Wolken möglich',
      insufficient_data: 'Nicht genügend Daten',
    },
    cloudLayers: {
      clouds_below: 'Wolken voraussichtlich unter dem Aussichtspunkt',
      in_cloud: 'Aussichtspunkt voraussichtlich in Wolken',
    },
    loadingNote: 'Aktuelle Prognose wird geladen…',
    unavailableNote: 'Der Wetterdienst ist vorübergehend nicht erreichbar. Nutze die nahegelegenen Kameras unten und prüfe es später erneut.',
    staleNote: 'Die Prognosedaten sind veraltet, daher wird keine Sicht-Einschätzung angezeigt.',
    incompleteNote: 'Einige Prognosewerte fehlen; die Sicht lässt sich nicht sicher einschätzen.',
    columns: {
      time: 'Zeit',
      visibility: 'Sicht',
      lowClouds: 'Tiefe Wolken',
      precipitation: 'Regen',
      wind: 'Wind',
    },
    units: { km: 'km', m: 'm', mm: 'mm', kmh: 'km/h' },
    sourceLabel: 'Quelle',
    updatedLabel: 'Aktualisiert',
    forecastNotice: 'Wettermodell-Prognose, keine Live-Beobachtung. Bestätigt nicht den aktuellen Straßen- oder Wegestatus.',
    nearbyCamerasTitle: (name) => `Nahegelegene Kameras (kein Blick von ${name})`,
    nearbyCamerasNote: (name) => `Diese Kameras zeigen umliegende Orte, nicht ${name} selbst. Wolkenhöhe und Sicht am Aussichtspunkt können abweichen.`,
    cameraKindLabels: {
      video: 'nahe Webcam',
      snapshot: 'periodische Aufnahmen',
    },
    cameraNames: {
      rabacal: 'Rabaçal',
      boaventura: 'Boaventura',
      'achada-do-teixeira': 'Achada do Teixeira',
      'pico-do-arieiro': 'Pico do Arieiro',
    },
    distanceAway: (km) => `${km} km entfernt`,
    alternativeHeading: 'Anderer Berg-Aussichtspunkt',
    alternativeLinkLabel: 'Sonnenaufgangs-Prognose Pico do Arieiro',
    alternativeNote: 'Separater Ort im Zentralgebirge — prüfe dort die eigene Vorhersage.',
  },
  fr: {
    intlLocale: 'fr-FR',
    heading: (name) => `Quelle est la visibilité à ${name} ?`,
    ssrLead: (name) => `Il n’y a pas de webcam en direct à ${name}. Consultez ci-dessous la prévision de visibilité pour les prochaines heures et le prochain lever du soleil, ainsi que les caméras voisines.`,
    nextHoursTitle: 'Prochaines heures',
    nextSunriseTitle: 'Prochain lever du soleil',
    todayLabel: 'Aujourd’hui',
    tomorrowLabel: 'Demain',
    madeiraTimeNote: 'Heure de Madère (Atlantic/Madeira)',
    verdicts: {
      good: 'Visibilité probablement bonne',
      fog_risk: 'Brouillard ou nuages bas possibles',
      insufficient_data: 'Données insuffisantes',
    },
    cloudLayers: {
      clouds_below: 'Nuages probablement sous le belvédère',
      in_cloud: 'Belvédère probablement dans les nuages',
    },
    loadingNote: 'Chargement de la prévision…',
    unavailableNote: 'Le service météo est temporairement indisponible. Consultez les caméras voisines ci-dessous et réessayez.',
    staleNote: 'Les données de prévision sont trop anciennes pour afficher un avis.',
    incompleteNote: 'Certaines données manquent ; la visibilité ne peut pas être confirmée.',
    columns: {
      time: 'Heure',
      visibility: 'Visibilité',
      lowClouds: 'Nuages bas',
      precipitation: 'Pluie',
      wind: 'Vent',
    },
    units: { km: 'km', m: 'm', mm: 'mm', kmh: 'km/h' },
    sourceLabel: 'Source',
    updatedLabel: 'Mis à jour',
    forecastNotice: 'Prévision d’un modèle météo, pas une observation en direct. Ne confirme pas l’état d’accès des routes ou sentiers.',
    nearbyCamerasTitle: (name) => `Caméras voisines (pas la vue de ${name})`,
    nearbyCamerasNote: (name) => `Ces caméras montrent des lieux voisins, pas ${name}. Les nuages et la visibilité peuvent différer sur place.`,
    cameraKindLabels: {
      video: 'webcam voisine',
      snapshot: 'images périodiques',
    },
    cameraNames: {
      rabacal: 'Rabaçal',
      boaventura: 'Boaventura',
      'achada-do-teixeira': 'Achada do Teixeira',
      'pico-do-arieiro': 'Pico do Arieiro',
    },
    distanceAway: (km) => `à ${km} km`,
    alternativeHeading: 'Autre belvédère de montagne',
    alternativeLinkLabel: 'Prévision du lever du soleil au Pico do Arieiro',
    alternativeNote: 'Autre lieu sur la crête centrale — vérifiez sa propre prévision avant de partir.',
  },
  es: {
    intlLocale: 'es-ES',
    heading: (name) => `¿Cómo está la visibilidad en ${name}?`,
    ssrLead: (name) => `No hay webcam en directo en ${name}. Consulta abajo la previsión de visibilidad para las próximas horas y el próximo amanecer, junto con las cámaras cercanas.`,
    nextHoursTitle: 'Próximas horas',
    nextSunriseTitle: 'Próximo amanecer',
    todayLabel: 'Hoy',
    tomorrowLabel: 'Mañana',
    madeiraTimeNote: 'Hora de Madeira (Atlantic/Madeira)',
    verdicts: {
      good: 'Visibilidad probablemente buena',
      fog_risk: 'Posible niebla o nubes bajas',
      insufficient_data: 'Datos insuficientes',
    },
    cloudLayers: {
      clouds_below: 'Nubes probablemente bajo el mirador',
      in_cloud: 'Mirador probablemente entre nubes',
    },
    loadingNote: 'Cargando la previsión más reciente…',
    unavailableNote: 'El servicio meteorológico no está disponible temporalmente. Revisa las cámaras cercanas abajo y vuelve a intentarlo.',
    staleNote: 'Los datos de previsión están desactualizados, por lo que no se muestra conclusión.',
    incompleteNote: 'Faltan algunos campos de la previsión; no se puede confirmar la visibilidad.',
    columns: {
      time: 'Hora',
      visibility: 'Visibilidad',
      lowClouds: 'Nubes bajas',
      precipitation: 'Lluvia',
      wind: 'Viento',
    },
    units: { km: 'km', m: 'm', mm: 'mm', kmh: 'km/h' },
    sourceLabel: 'Fuente',
    updatedLabel: 'Actualizado',
    forecastNotice: 'Previsión de modelo meteorológico, no observación en directo. No confirma el estado de acceso de carreteras o senderos.',
    nearbyCamerasTitle: (name) => `Cámaras cercanas (no es la vista de ${name})`,
    nearbyCamerasNote: (name) => `Estas cámaras muestran zonas cercanas, no ${name}. La altura de las nubes y la visibilidad pueden variar.`,
    cameraKindLabels: {
      video: 'webcam cercana',
      snapshot: 'imágenes periódicas',
    },
    cameraNames: {
      rabacal: 'Rabaçal',
      boaventura: 'Boaventura',
      'achada-do-teixeira': 'Achada do Teixeira',
      'pico-do-arieiro': 'Pico do Arieiro',
    },
    distanceAway: (km) => `a ${km} km`,
    alternativeHeading: 'Otro mirador de montaña',
    alternativeLinkLabel: 'Previsión de amanecer en Pico do Arieiro',
    alternativeNote: 'Ubicación distinta en la cresta central — revisa su propia previsión antes de ir.',
  },
  pl: {
    intlLocale: 'pl-PL',
    heading: (name) => `Jaka jest widoczność na ${name}?`,
    ssrLead: (name) => `Bezpośrednio na ${name} nie ma kamery na żywo. Sprawdź poniżej prognozę widoczności na najbliższe godziny i kolejny wschód słońca oraz sąsiednie kamery.`,
    nextHoursTitle: 'Najbliższe godziny',
    nextSunriseTitle: 'Następny wschód słońca',
    todayLabel: 'Dzisiaj',
    tomorrowLabel: 'Jutro',
    madeiraTimeNote: 'Czas Madery (Atlantic/Madeira)',
    verdicts: {
      good: 'Prawdopodobnie dobra widoczność',
      fog_risk: 'Możliwa mgła lub niskie chmury',
      insufficient_data: 'Za mało danych',
    },
    cloudLayers: {
      clouds_below: 'Chmury prawdopodobnie poniżej punktu widokowego',
      in_cloud: 'Punkt widokowy prawdopodobnie w chmurze',
    },
    loadingNote: 'Ładowanie aktualnej prognozy…',
    unavailableNote: 'Serwis pogodowy jest chwilowo niedostępny. Sprawdź sąsiednie kamery poniżej i spróbuj później.',
    staleNote: 'Dane prognozy są nieaktualne, dlatego nie wyświetlamy oceny widoczności.',
    incompleteNote: 'Brakuje części danych prognozy — widoczności nie można potwierdzić.',
    columns: {
      time: 'Godz.',
      visibility: 'Widoczność',
      lowClouds: 'Niskie chmury',
      precipitation: 'Opady',
      wind: 'Wiatr',
    },
    units: { km: 'km', m: 'm', mm: 'mm', kmh: 'km/h' },
    sourceLabel: 'Źródło',
    updatedLabel: 'Aktualizacja',
    forecastNotice: 'Prognoza z modelu pogodowego, nie obserwacja na żywo. Nie potwierdza statusu dróg ani szlaków.',
    nearbyCamerasTitle: (name) => `Sąsiednie kamery (nie widok z ${name})`,
    nearbyCamerasNote: (name) => `Te kamery pokazują okoliczne miejsca, a nie sam punkt ${name}. Warunki i chmury mogą się różnić.`,
    cameraKindLabels: {
      video: 'sąsiednia kamera',
      snapshot: 'okresowe zdjęcia',
    },
    cameraNames: {
      rabacal: 'Rabaçal',
      boaventura: 'Boaventura',
      'achada-do-teixeira': 'Achada do Teixeira',
      'pico-do-arieiro': 'Pico do Arieiro',
    },
    distanceAway: (km) => `${km} km stąd`,
    alternativeHeading: 'Osobny punkt w górach',
    alternativeLinkLabel: 'Prognoza wschodu słońca Pico do Arieiro',
    alternativeNote: 'Osobne miejsce na centralnym grzbiecie — sprawdź jego własną prognozę.',
  },
  uk: {
    intlLocale: 'uk-UA',
    heading: (name) => `Що з видимістю на ${name}?`,
    ssrLead: (name) => `Прямої вебкамери на ${name} немає. Нижче — прогноз видимості на найближчі години й наступний світанок, а також сусідні камери.`,
    nextHoursTitle: 'Найближчі години',
    nextSunriseTitle: 'Наступний світанок',
    todayLabel: 'Сьогодні',
    tomorrowLabel: 'Завтра',
    madeiraTimeNote: 'Час Мадейри (Atlantic/Madeira)',
    verdicts: {
      good: 'Імовірно добра видимість',
      fog_risk: 'Можливий туман або низькі хмари',
      insufficient_data: 'Недостатньо даних',
    },
    cloudLayers: {
      clouds_below: 'Хмари імовірно під оглядовим',
      in_cloud: 'Оглядовий імовірно в хмарі',
    },
    loadingNote: 'Завантажуємо актуальний прогноз…',
    unavailableNote: 'Погодний сервіс тимчасово недоступний. Перевірте сусідні камери нижче та спробуйте пізніше.',
    staleNote: 'Дані прогнозу застаріли, тому висновок щодо видимості не показується.',
    incompleteNote: 'Частина полів прогнозу відсутня, тому підтвердити видимість неможливо.',
    columns: {
      time: 'Час',
      visibility: 'Видимість',
      lowClouds: 'Низькі хмари',
      precipitation: 'Опади',
      wind: 'Вітер',
    },
    units: { km: 'км', m: 'м', mm: 'мм', kmh: 'км/год' },
    sourceLabel: 'Джерело',
    updatedLabel: 'Оновлено',
    forecastNotice: 'Це прогноз погодної моделі, а не спостереження наживо. Він не підтверджує фактичний статус доступу до дороги чи маршруту.',
    nearbyCamerasTitle: (name) => `Сусідні камери (не вид із ${name})`,
    nearbyCamerasNote: (name) => `Це сусідні камери, а не вид із ${name}. Висота хмар і видимість на оглядовому можуть відрізнятися.`,
    cameraKindLabels: {
      video: 'сусідня вебкамера',
      snapshot: 'періодичні знімки',
    },
    cameraNames: {
      rabacal: 'Рабасал',
      boaventura: 'Боавентура',
      'achada-do-teixeira': 'Ашада-ду-Тейшейра',
      'pico-do-arieiro': 'Піку-ду-Аріейру',
    },
    distanceAway: (km) => `${km} км поруч`,
    alternativeHeading: 'Окремий гірський оглядовий',
    alternativeLinkLabel: 'Прогноз світанку на Піку-ду-Аріейру',
    alternativeNote: 'Окрема локація в центральних горах — перевіряйте її власний прогноз окремо.',
  },
  ru: {
    intlLocale: 'ru-RU',
    heading: (name) => `Какая видимость на ${name}?`,
    ssrLead: (name) => `Прямой вебкамеры на ${name} нет. Ниже — прогноз видимости по модели на ближайшие часы и следующий рассвет, а также соседние камеры.`,
    nextHoursTitle: 'Ближайшие часы',
    nextSunriseTitle: 'Следующий рассвет',
    todayLabel: 'Сегодня',
    tomorrowLabel: 'Завтра',
    madeiraTimeNote: 'Время Мадейры (Atlantic/Madeira)',
    verdicts: {
      good: 'Вероятно, хорошая видимость',
      fog_risk: 'Возможен туман или низкие облака',
      insufficient_data: 'Недостаточно данных',
    },
    cloudLayers: {
      clouds_below: 'Облака, вероятно, ниже смотровой',
      in_cloud: 'Смотровая, вероятно, в облаке',
    },
    loadingNote: 'Загружаем последний прогноз…',
    unavailableNote: 'Сервис прогноза временно недоступен. Посмотрите соседние камеры ниже и проверьте позже.',
    staleNote: 'Данные прогноза устарели, поэтому вывод о видимости не показан.',
    incompleteNote: 'Некоторые поля прогноза отсутствуют, поэтому подтвердить видимость невозможно.',
    columns: {
      time: 'Время',
      visibility: 'Видимость',
      lowClouds: 'Нижние облака',
      precipitation: 'Дождь',
      wind: 'Ветер',
    },
    units: { km: 'км', m: 'м', mm: 'мм', kmh: 'км/ч' },
    sourceLabel: 'Источник',
    updatedLabel: 'Обновлено',
    forecastNotice: 'Это прогноз погодной модели, а не наблюдение в реальном времени. Он не подтверждает статус доступа к дорогам или тропам.',
    nearbyCamerasTitle: (name) => `Соседние камеры (не вид с ${name})`,
    nearbyCamerasNote: (name) => `Эти камеры показывают соседние локации, а не саму точку ${name}. Высота облаков и видимость на смотровой могут отличаться.`,
    cameraKindLabels: {
      video: 'соседняя вебкамера',
      snapshot: 'периодические снимки',
    },
    cameraNames: {
      rabacal: 'Rabaçal',
      boaventura: 'Boaventura',
      'achada-do-teixeira': 'Achada do Teixeira',
      'pico-do-arieiro': 'Pico do Arieiro',
    },
    distanceAway: (km) => `в ${km} км`,
    alternativeHeading: 'Отдельная горная смотровая',
    alternativeLinkLabel: 'Прогноз рассвета на Pico do Arieiro',
    alternativeNote: 'Отдельная локация на центральном хребте — перед выездом проверьте её собственный прогноз.',
  }
};

export const bicaDaCanaSeoMeta: Record<Locale, { title: string; description: string }> = {
  en: {
    title: 'Bica da Cana Visibility, Sunrise & Nearby Webcams',
    description: 'Check Bica da Cana visibility and next sunrise forecast in Madeira, plus nearby Rabaçal and Boaventura webcams, map coordinates, and driving directions.',
  },
  pt: {
    title: 'Bica da Cana: Visibilidade, Nascer do Sol e Webcams',
    description: 'Veja a previsão de visibilidade e próximo nascer do sol na Bica da Cana, Madeira, com webcams próximas de Rabaçal e Boaventura, mapa e direções.',
  },
  de: {
    title: 'Bica da Cana: Sicht, Sonnenaufgang & nahe Webcams',
    description: 'Prüfe Sicht- und Sonnenaufgangsprognose für Bica da Cana auf Madeira sowie nahe Webcams in Rabaçal und Boaventura, Karte und Anfahrt.',
  },
  fr: {
    title: 'Bica da Cana : visibilité, lever du soleil et webcams',
    description: 'Consultez la prévision de visibilité et le prochain lever du soleil à Bica da Cana à Madère, avec les webcams voisines de Rabaçal et Boaventura et la carte.',
  },
  es: {
    title: 'Bica da Cana: visibilidad, amanecer y webcams cerca',
    description: 'Consulta la previsión de visibilidad y próximo amanecer en Bica da Cana, Madeira, junto con webcams cercanas en Rabaçal y Boaventura, mapa y ruta.',
  },
  pl: {
    title: 'Bica da Cana: widoczność, wschód słońca i kamery',
    description: 'Sprawdź prognozę widoczności i kolejnego wschodu słońca na Bica da Cana na Maderze oraz sąsiednie kamery Rabaçal i Boaventura, mapę i dojazd.',
  },
  uk: {
    title: 'Bica da Cana: видимість, світанок і сусідні камери',
    description: 'Перевірте прогноз видимості й найближчого світанку на Bica da Cana (Мадейра), сусідні вебкамери Рабасал і Боавентура, карту та маршрут проїзду.',
  },
  ru: {
    title: 'Bica da Cana: видимость, рассвет и соседние вебкамеры',
    description: 'Проверьте прогноз видимости и ближайшего рассвета на Bica da Cana (Мадейра), а также соседние вебкамеры Rabaçal и Boaventura, координаты на карте и маршрут проезда.',
  }
};
