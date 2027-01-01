import type { Locale } from './config';

type PackingUi = {
  layering: string;
  rainForecast: (mm: string) => string;
  rainDays: (days: number) => string;
  rainAlert: string;
  feelsLow: (value: string) => string;
  windMax: (value: string) => string;
  warmTitle: string;
  shoesWhy: string;
  uv: (value: string) => string;
  swimwear: string;
  water: (value: string) => string;
  waves: (value: string) => string;
};

export const packingUi: Record<Locale, PackingUi> = {
  en: {
    layering: 'Dress in layers on Madeira. Even when it’s warm and sunny by the ocean, higher levadas and peaks can be much cooler.',
    rainForecast: mm => `Island (7 days) · up to ${mm}`,
    rainDays: days => (days === 1 ? '1 rainy day' : `${days} rainy days`),
    rainAlert: 'Active rain warning for Madeira',
    feelsLow: value => `Pico do Arieiro · feels as low as ${value}`,
    windMax: value => `Wind up to ${value}`,
    warmTitle: 'Warm layers for the mountains',
    shoesWhy: 'For mountain trails and walks along the levadas.',
    uv: value => `Funchal · UV index up to ${value}`,
    swimwear: 'Swimwear',
    water: value => `Funchal water ${value}`,
    waves: value => `waves ${value}`,
  },
  pt: {
    layering: 'Na Madeira, vista-se por camadas. Mesmo com sol e calor junto ao mar, pode estar bem mais fresco nas levadas de altitude e nos picos.',
    rainForecast: mm => `Ilha (7 dias) · até ${mm}`,
    rainDays: days => (days === 1 ? '1 dia de chuva' : `${days} dias de chuva`),
    rainAlert: 'Aviso de chuva ativo na Madeira',
    feelsLow: value => `Pico do Arieiro · sensação térmica até ${value}`,
    windMax: value => `Vento até ${value}`,
    warmTitle: 'Roupa quente para a montanha',
    shoesWhy: 'Para trilhos de montanha e caminhadas nas levadas.',
    uv: value => `Funchal · índice UV até ${value}`,
    swimwear: 'Fato de banho',
    water: value => `Água no Funchal a ${value}`,
    waves: value => `ondas de ${value}`,
  },
  de: {
    layering: 'Auf Madeira lohnt sich der Zwiebellook. Auch wenn es am Meer warm und sonnig ist, kann es an höher gelegenen Levadas und auf den Gipfeln deutlich kühler sein.',
    rainForecast: mm => `Insel (7 Tage) · bis ${mm}`,
    rainDays: days => (days === 1 ? '1 Regentag' : `${days} Regentage`),
    rainAlert: 'Aktive Regenwarnung für Madeira',
    feelsLow: value => `Pico do Arieiro · gefühlt bis zu ${value}`,
    windMax: value => `Wind bis ${value}`,
    warmTitle: 'Warme Kleidung für die Berge',
    shoesWhy: 'Für Bergwege und Wanderungen entlang der Levadas.',
    uv: value => `Funchal · UV-Index bis ${value}`,
    swimwear: 'Badekleidung',
    water: value => `Wasser in Funchal ${value}`,
    waves: value => `Wellenhöhe ${value}`,
  },
  fr: {
    layering: 'À Madère, superposez les couches. Même par beau temps en bord de mer, il peut faire bien plus frais sur les levadas en altitude et les sommets.',
    rainForecast: mm => `Île (7 jours) · jusqu’à ${mm}`,
    rainDays: days => (days === 1 ? '1 jour de pluie' : `${days} jours de pluie`),
    rainAlert: 'Alerte pluie active à Madère',
    feelsLow: value => `Pico do Arieiro · ressenti minimum ${value}`,
    windMax: value => `Vent jusqu’à ${value}`,
    warmTitle: 'Vêtements chauds pour la montagne',
    shoesWhy: 'Pour les sentiers de montagne et les levadas.',
    uv: value => `Funchal · indice UV jusqu’à ${value}`,
    swimwear: 'Maillot de bain',
    water: value => `Eau à Funchal ${value}`,
    waves: value => `vagues de ${value}`,
  },
  es: {
    layering: 'En Madeira, vístete por capas. Aunque haga sol y calor junto al mar, puede refrescar mucho en las levadas de altura y las cumbres.',
    rainForecast: mm => `Isla (7 días) · hasta ${mm}`,
    rainDays: days => (days === 1 ? '1 día de lluvia' : `${days} días de lluvia`),
    rainAlert: 'Aviso de lluvia activo en Madeira',
    feelsLow: value => `Pico do Arieiro · sensación térmica mínima de ${value}`,
    windMax: value => `Viento de hasta ${value}`,
    warmTitle: 'Ropa de abrigo para la montaña',
    shoesWhy: 'Para rutas de montaña y paseos por las levadas.',
    uv: value => `Funchal · índice UV hasta ${value}`,
    swimwear: 'Bañador',
    water: value => `Agua en Funchal a ${value}`,
    waves: value => `olas de ${value}`,
  },
  pl: {
    layering: 'Na Maderze ubieraj się warstwowo. Nawet gdy nad oceanem jest ciepło i słonecznie, przy wyżej położonych lewadach i na szczytach bywa znacznie chłodniej.',
    rainForecast: mm => `Wyspa (7 dni) · do ${mm}`,
    rainDays: days => (days === 1 ? '1 dzień z deszczem' : `${days} dni z deszczem`),
    rainAlert: 'Aktywne ostrzeżenie przed opadami na Maderze',
    feelsLow: value => `Pico do Arieiro · odczuwalna do ${value}`,
    windMax: value => `Wiatr do ${value}`,
    warmTitle: 'Ciepła odzież w góry',
    shoesWhy: 'Na górskie szlaki i spacery wzdłuż lewad.',
    uv: value => `Funchal · indeks UV do ${value}`,
    swimwear: 'Strój kąpielowy',
    water: value => `Woda w Funchal ${value}`,
    waves: value => `fale ${value}`,
  },
  uk: {
    layering: 'На Мадейрі працює правило шарів. Біля океану може бути тепло й сонячно, а на високогірних левадах і вершинах — значно прохолодніше.',
    rainForecast: mm => `Острів (7 днів) · до ${mm}`,
    rainDays: days => (days === 1 ? '1 дощовий день' : days >= 2 && days <= 4 ? `${days} дощові дні` : `${days} дощових днів`),
    rainAlert: 'Діє попередження про опади на Мадейрі',
    feelsLow: value => `Піку-ду-Аріейру · за відчуттями до ${value}`,
    windMax: value => `Вітер до ${value}`,
    warmTitle: 'Теплий одяг для гір',
    shoesWhy: 'Для гірських стежок і маршрутів уздовж левад.',
    uv: value => `Фуншал · УФ-індекс до ${value}`,
    swimwear: 'Купальний одяг',
    water: value => `Вода у Фуншалі ${value}`,
    waves: value => `хвилі ${value}`,
  },
  ru: {
    layering: 'На Мадейре лучше одеваться слоями. Даже если у океана тепло и солнечно, на высокогорных левадах и вершинах может быть заметно прохладнее.',
    rainForecast: mm => `Остров (7 дней) · до ${mm}`,
    rainDays: days => (days % 10 === 1 && days % 100 !== 11 ? `${days} дождливый день` : days % 10 >= 2 && days % 10 <= 4 && (days % 100 < 10 || days % 100 >= 20) ? `${days} дождливых дня` : `${days} дождливых дней`),
    rainAlert: 'Действует предупреждение о дожде на Мадейре',
    feelsLow: value => `Pico do Arieiro · ощущается до ${value}`,
    windMax: value => `Ветер до ${value}`,
    warmTitle: 'Тёплая одежда для гор',
    shoesWhy: 'Для горных троп и прогулок вдоль левад.',
    uv: value => `Funchal · УФ-индекс до ${value}`,
    swimwear: 'Купальный костюм',
    water: value => `Вода в Funchal ${value}`,
    waves: value => `волны ${value}`,
  }
};
