import type { Locale } from './i18n/config';

export type TripPlanSeoCopy = {
  title: string;
  description: string;
  h1: string;
  crumbLabel: string;
  editorialHeading: string;
  editorialParagraphs: [string, string];
};

export const TRIP_PLAN_SEO: Record<Locale, TripPlanSeoCopy> = {
  en: {
    title: 'Madeira Day Trip Planner: Routes, Drive Times & Weather',
    description: 'Plan your Madeira day itinerary with real Google Routes drive times, stop durations, live mountain and coast weather, and one-tap Google Maps & Waze links.',
    h1: 'Madeira Day Trip Planner: Routes, Drive Times & Weather',
    crumbLabel: 'Day Trip Planner',
    editorialHeading: 'How to plan a smart Madeira day itinerary',
    editorialParagraphs: [
      'Driving across Madeira takes more time than raw kilometres suggest because steep volcanic valleys, tunnels, and mountain roads connect microclimates that can shift from bright sunshine on the south-west coast to dense mist on Paul da Serra within 25 minutes. This free Madeira Day Trip Planner helps you combine viewpoints, PR levada walks, natural pools, cable cars, restaurants, and airport transfers into one realistic schedule with calculated driving legs instead of guesswork.',
      'Choose your departure point (hotel, villa, Madeira Airport FNC, or any Google Maps pin), pick stops by region or category, adjust how long you plan to spend at each sight, and run the route calculator for accurate drive times. Toggle day recommendations to automatically include live Open-Meteo weather checks for mountain peaks like Pico do Arieiro and Fanal Forest, beach water temperatures, SIMplifica PR trail timing, and local dining ideas, then export a ready-to-share itinerary with direct Google Maps and Waze navigation links.',
    ],
  },
  pt: {
    title: 'Planeador de Roteiro na Madeira: Rotas, Tempos e Tempo',
    description: 'Crie o seu roteiro diário na Madeira com tempos reais de condução Google Routes, paragens, previsão do tempo na serra e costa e links Google Maps e Waze.',
    h1: 'Planeador de Roteiro na Madeira: Rotas, Tempos e Tempo',
    crumbLabel: 'Plano de Viagem',
    editorialHeading: 'Como planear um dia na Madeira sem perder tempo',
    editorialParagraphs: [
      'Conduzir na Madeira demora sempre mais do que os quilómetros indicam, pois vales íngremes, túneis e estradas de montanha ligam microclimas que mudam em menos de 25 minutos entre o sol da costa sudoeste e o nevoeiro cerrado no Paul da Serra. Este planeador gratuito permite combinar miradouros, levadas PR, piscinas naturais, teleféricos, restaurantes e chegadas ao Aeroporto da Madeira num programa realista com tempos de viagem calculados e sem adivinhações.',
      'Defina o ponto de partida (alojamento, Aeroporto FNC ou qualquer coordenada Google Maps), adicione paragens por categoria, ajuste a duração em cada local e calcule o percurso real. Antes de subir às montanhas, confirme sempre as nossas webcams em direto e os horários de entrada SIMplifica para os trilhos PR. Pode ainda ativar recomendações automáticas com previsão Open-Meteo para o Pico do Arieiro e a Floresta do Fanal, temperatura do mar e dicas gastronómicas, gerando um roteiro pronto a partilhar com links diretos para Google Maps e Waze.',
    ],
  },
  de: {
    title: 'Madeira Tagesplaner: Routen, Fahrzeiten & Wetter',
    description: 'Planen Sie Ihren Madeira-Tagesausflug mit echten Google-Routes-Fahrzeiten, Aufenthaltsdauern, Berg- und Küstenwetter sowie Google-Maps- & Waze-Links.',
    h1: 'Madeira Tagesplaner: Routen, Fahrzeiten & Wetter',
    crumbLabel: 'Tagesplaner',
    editorialHeading: 'So planen Sie eine realistische Madeira-Tagestour',
    editorialParagraphs: [
      'Auf Madeira dauern Autofahrten oft deutlich länger, als die reine Kilometerzahl auf der Karte vermuten lässt, denn tiefe Täler, lange Tunnel und kurvige Bergstraßen verbinden völlig unterschiedliche Mikroklimas innerhalb von nur 25 Minuten. Mit diesem kostenlosen Madeira Tagesplaner stellen Sie Aussichtspunkte, offizielle PR Levada Wanderungen, vulkanische Naturpools, Seilbahnen, Restaurants und Transfers zum Flughafen FNC zu einem realistischen Tagesprogramm mit echten berechneten Fahrzeiten zusammen, statt Zeiten grob zu schätzen.',
      'Wählen Sie Ihren Startpunkt wie Hotel, Ferienvilla, Flughafen Madeira oder einen beliebigen Link aus Google Maps, fügen Sie Stopps nach Region und Kategorie hinzu, passen Sie die Aufenthaltsdauer pro Ort an und starten Sie die Routenberechnung. Prüfen Sie vor Bergfahrten zusätzlich unsere Live Webcams sowie freie Zeitfenster bei SIMplifica für beliebte PR Wanderwege. Auf Wunsch ergänzt der Planer automatisch aktuelle Open-Meteo Wetterhinweise für den Pico do Arieiro und den Fanal Wald, die Wassertemperatur am Meer sowie kulinarische Tipps und erstellt ein Programm mit direkten Links für Google Maps und Waze.',
    ],
  },
  fr: {
    title: 'Planificateur Madère : Itinéraires, Temps & Météo',
    description: 'Construisez votre itinéraire journalier à Madère avec temps de trajet Google Routes, durée des arrêts, météo montagne/côte et liens Google Maps et Waze.',
    h1: 'Planificateur d’Itinéraire Madère : Routes, Temps & Météo',
    crumbLabel: 'Planificateur',
    editorialHeading: 'Comment organiser une journée efficace à Madère',
    editorialParagraphs: [
      'Conduire à Madère prend toujours plus de temps que ne le laisse penser la distance en kilomètres : vallées escarpées, tunnels et routes de montagne relient en 25 minutes des microclimats très différents entre la côte sud-ouest ensoleillée et la brume épaisse du plateau de Paul da Serra. Ce planificateur gratuit vous aide à assembler belvédères, levadas PR, piscines naturelles volcaniques, téléphériques, restaurants locaux et transferts vers l’aéroport FNC dans un programme cohérent avec des temps de route calculés.',
      'Sélectionnez votre point de départ (hôtel, villa, aéroport de Madère ou lien Google Maps), ajoutez vos étapes par catégorie, ajustez la durée de chaque visite et calculez les temps de conduite réels. Pensez à vérifier nos webcams en direct et les créneaux horaires SIMplifica avant d’emprunter un sentier PR. Activez les recommandations pour intégrer la météo Open-Meteo du Pico do Arieiro et de la forêt de Fanal, la température de l’océan et les spécialités locales, puis partagez un itinéraire prêt avec liens Google Maps et Waze.',
    ],
  },
  es: {
    title: 'Planificador de Ruta en Madeira: Tiempos y Clima',
    description: 'Diseña tu itinerario diario en Madeira con tiempos reales de Google Routes, duración de paradas, previsión del tiempo en montaña y costa, y enlaces Waze.',
    h1: 'Planificador de Ruta en Madeira: Tiempos de Viaje y Clima',
    crumbLabel: 'Planificador',
    editorialHeading: 'Cómo organizar una ruta diaria inteligente por Madeira',
    editorialParagraphs: [
      'Conducir por Madeira lleva mucho más tiempo de lo que sugieren los kilómetros en el mapa debido a sus valles profundos, túneles y carreteras de montaña que conectan microclimas opuestos en apenas 25 minutos entre el sol del suroeste y la niebla de Paul da Serra. Este planificador gratuito de excursiones por Madeira permite combinar miradores, rutas PR y levadas, piscinas naturales, teleféricos, restaurantes y traslados al aeropuerto FNC en un horario realista con tiempos de trayecto calculados.',
      'Elige tu punto de salida (alojamiento, Aeropuerto de Madeira o cualquier enlace de Google Maps), añade paradas por categoría, ajusta cuánto tiempo dedicarás a cada lugar y calcula la ruta real. Antes de subir a la montaña, comprueba siempre nuestras webcams en directo y las franjas horarias de SIMplifica para las rutas PR. También puedes activar recomendaciones automáticas con datos de Open-Meteo para Pico do Arieiro y el Bosque de Fanal, temperatura del agua y platos locales, y copiar tu programa con enlaces a Google Maps y Waze.',
    ],
  },
  pl: {
    title: 'Planer Wycieczki po Maderze: Trasy, Czasy i Pogoda',
    description: 'Zaplanuj dzienny plan zwiedzania Madery z realnym czasem przejazdu Google Routes, czasem na przystanki, pogodą w górach i nad oceanem oraz linkami Waze.',
    h1: 'Planer Wycieczki po Maderze: Trasy, Czasy i Pogoda',
    crumbLabel: 'Planer trasy',
    editorialHeading: 'Jak zaplanować realistyczny dzień zwiedzania Madery',
    editorialParagraphs: [
      'Jazda samochodem po Maderze zajmuje wyraźnie więcej czasu, niż wynika z samych kilometrów na mapie, ponieważ strome doliny wulkaniczne, liczne tunele i kręte górskie serpentyny łączą zupełnie odmienne mikroklimaty w zaledwie 25 minut między słonecznym południowym zachodem a mglistym płaskowyżem Paul da Serra. Ten darmowy planer dnia pozwala połączyć punkty widokowe, oficjalne szlaki PR i lewady, baseny naturalne, kolejki linowe, lokalne restauracje oraz dojazd na lotnisko FNC w jeden spójny harmonogram z realnym czasem przejazdu.',
      'Wybierz punkt startowy taki jak hotel, willa, Lotnisko Madera albo dowolny link z Google Maps, dodaj przystanki według kategorii, ustaw czas zwiedzania dla każdego miejsca i oblicz trasę. Przed wyjazdem w wyższe partie gór sprawdź także nasze kamery na żywo oraz wolne okna wejścia w systemie SIMplifica na popularne szlaki PR. Włącz rekomendacje dnia, aby automatycznie dołączyć prognozę Open-Meteo dla Pico do Arieiro i lasu Fanal, temperaturę wody w oceanie oraz lokalne dania, a potem skopiuj gotowy plan z linkami do Google Maps i Waze.',
    ],
  },
  uk: {
    title: 'Планувальник маршруту по Мадейрі: час у дорозі й погода',
    description: 'Складіть денний маршрут Мадейрою з реальним часом у дорозі Google Routes, зупинками, прогнозом погоди в горах і на узбережжі та лінками Google Maps і Waze.',
    h1: 'Планувальник маршруту по Мадейрі: маршрути, час і погода',
    crumbLabel: 'План подорожі',
    editorialHeading: 'Як спланувати комфортний день подорожі Мадейрою',
    editorialParagraphs: [
      'Дороги Мадейри завжди займають більше часу, ніж здається за кілометражем на карті: стрімкі вулканічні долини, тунелі та гірські серпантини за 25 хвилин переносять із сонячного південно-західного узбережжя у густий туман на плато Paul da Serra. Цей безкоштовний планувальник допомагає поєднати оглядові точки, левади й офіційні маршрути PR, природні лавові басейни, канатні дороги, ресторани та трансфер до аеропорту FNC в один реалістичний розклад із точним часом переїздів без приблизних припущень.',
      'Оберіть стартову точку (готель, віллу, аеропорт Мадейри або будь-яке посилання Google Maps), додайте локації за категоріями, налаштуйте тривалість кожної зупинки та розрахуйте реальний маршрут. Перед виїздом у гори також перевіряйте наші живі вебкамери й доступні слоти бронювання SIMplifica для популярних маршрутів PR. За бажанням увімкніть автоматичні рекомендації з прогнозом Open-Meteo для Піку-ду-Аріейру й лісу Фанал, температурою океану та локальною кухнею — і отримайте готову програму з прямими посиланнями для Google Maps і Waze.',
    ],
  },
  ru: {
    title: 'Планировщик маршрута по Мадейре: время в пути и погода',
    description: 'Составьте дневной маршрут по Мадейре с реальным временем в пути Google Routes, остановками, прогнозом погоды в горах и на побережье и ссылками Google Maps и Waze.',
    h1: 'Планировщик маршрута по Мадейре: маршруты, время и погода',
    crumbLabel: 'План поездки',
    editorialHeading: 'Как спланировать удобный день путешествия по Мадейре',
    editorialParagraphs: [
      'Поездки по Мадейре всегда занимают больше времени, чем кажется по километражу на карте: крутые вулканические долины, тоннели и горные серпантины за 25 минут переносят с солнечного юго-западного побережья в густой туман на плато Paul da Serra. Этот бесплатный планировщик помогает объединить смотровые площадки, левады и официальные маршруты PR, природные лавовые бассейны, канатные дороги, рестораны и трансфер в аэропорт FNC в один реалистичный график с точным временем переездов без догадок.',
      'Выберите точку отправления (отель, виллу, аэропорт Мадейры или любую ссылку Google Maps), добавьте локации по категориям, настройте длительность каждой остановки и рассчитайте реальный маршрут. Перед выездом в горы также проверяйте наши живые вебкамеры и доступные слоты бронирования SIMplifica для популярных маршрутов PR. При желании включите автоматические рекомендации с прогнозом Open-Meteo для Пику-ду-Ариейру и леса Фанал, температурой океана и местной кухней — и получите готовую программу с прямыми ссылками для Google Maps и Waze.',
    ],
  }
};
