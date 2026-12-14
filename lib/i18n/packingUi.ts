import type { Locale } from './config';

type PackingUi = {
  layering: string;
  rainTip: string;
  feelsLow: (value: string) => string;
  windMax: (value: string) => string;
  warmTitle: string;
  shoesWhy: string;
  uv: (value: string) => string;
  swimwear: string;
  water: (value: string) => string;
  waves: (value: string) => string;
};

// IPMA Funchal 1991–2020, days with >= 1 mm. Dec–Feb 20.3, Jun–Aug 1.7.
// https://www.ipma.pt/opencms/bin/file.data/climate-normal/cn_91-20_FUNCHAL.pdf
export const packingUi: Record<Locale, PackingUi> = {
  en: {
    layering: 'Dress in layers on Madeira. Even when it’s warm and sunny by the ocean, higher levadas and peaks can be much cooler.',
    rainTip: 'Funchal averages 20 rainy days in winter and just 2 in summer.',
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
    rainTip: 'No Funchal, há em média 20 dias de chuva no inverno e apenas 2 no verão.',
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
    rainTip: 'In Funchal gibt es im Schnitt 20 Regentage im Winter und nur 2 im Sommer.',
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
    rainTip: 'À Funchal, il pleut en moyenne 20 jours en hiver et seulement 2 en été.',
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
    rainTip: 'En Funchal hay una media de 20 días de lluvia en invierno y solo 2 en verano.',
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
    rainTip: 'W Funchal zimą jest średnio 20 deszczowych dni, a latem tylko 2.',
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
    rainTip: 'У Фуншалі взимку в середньому 20 дощових днів, а влітку — лише 2.',
    feelsLow: value => `Піку-ду-Аріейру · за відчуттями до ${value}`,
    windMax: value => `Вітер до ${value}`,
    warmTitle: 'Теплий одяг для гір',
    shoesWhy: 'Для гірських стежок і маршрутів уздовж левад.',
    uv: value => `Фуншал · УФ-індекс до ${value}`,
    swimwear: 'Купальний одяг',
    water: value => `Вода у Фуншалі ${value}`,
    waves: value => `хвилі ${value}`,
  },
};
