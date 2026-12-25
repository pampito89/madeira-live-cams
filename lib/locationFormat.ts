export type Locale = 'en' | 'uk';
export type LocalizedText = {
  en: string;
  uk: string;
};
export type LocalizedArticle = {
  intro: LocalizedText;
  history: LocalizedText;
  highlights: {
    en: string[];
    uk: string[];
  };
  practicalTip: LocalizedText;
};
export type Location = {
  slug: string;
  name: LocalizedText;
  area: LocalizedText;
  category: LocalizedText;
  tags: string[];
  hiddenFromExplore?: boolean;
  summary: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  mapQuery: string;
  article: LocalizedArticle;
  sources?: {
    label: string;
    url: string;
  }[];
  checkedAt?: string;
  imagePending?: boolean;
};
export type DisplayLocation = {
  slug: string;
  name: string;
  area: string;
  category: string;
  tags: string[];
  summary: string;
  image: string;
  imageAlt: string;
  mapQuery: string;
  article: {
    intro: string;
    history: string;
    highlights: string[];
    practicalTip: string;
  };
};

function keepOriginalPlaceNames(text: string, locale: Locale) {
  if (locale !== 'uk') {
    return text;
  }
  const replacements: Array<[string, string]> = [
    ['Порту-Моніші', 'Porto Moniz'],
    ['Порту-Моніш', 'Porto Moniz'],
    ['Порту-ду-Сейшал', 'Porto do Seixal'],
    ['Понта-де-Сан-Лоренсу', 'Ponta de São Lourenço'],
    ['Піку-ду-Аріейру', 'Pico do Arieiro'],
    ['Піку-Руйву', 'Pico Ruivo'],
    ['Фажан-душ-Падреш', 'Fajã dos Padres'],
    ['Кабу-Жіран', 'Cabo Girão'],
    ['Камара-де-Лобуш', 'Câmara de Lobos'],
    ['Левада-ду-Мойню', 'Levada do Moinho'],
    ['Левада-Нова', 'Levada Nova'],
    ['Праіня-ду-Канісал', 'Prainha do Caniçal'],
    ['Понта-ду-Сол', 'Ponta do Sol'],
    ['Паул-да-Серра', 'Paul da Serra'],
    ['Крішту-Рей', 'Cristo Rei'],
    ['Монте-Палас', 'Monte Palace'],
    ['Канісала', 'Caniçal'],
    ['Канісалу', 'Caniçal'],
    ['Канісал', 'Caniçal'],
    ['Гаражау', 'Garajau'],
    ['Фуншалом', 'Funchal'],
    ['Фуншалі', 'Funchal'],
    ['Фуншала', 'Funchal'],
    ['Фуншал', 'Funchal'],
    ['Калети', 'Calheta'],
    ['Калета', 'Calheta'],
    ['Сейшала', 'Seixal'],
    ['Сейшалі', 'Seixal'],
    ['Сейшал', 'Seixal'],
    ['Фанал', 'Fanal'],
    ['Монте', 'Monte'],
    ['Мадейри', 'Madeira'],
    ['Мадейра', 'Madeira'],
    ['Сан-Лоренсу', 'São Lourenço'],
    ['Ашада-ду-Тейшейра', 'Achada do Teixeira'],
    ['Чарльз Мюррей', 'Charles Murray'],
    ['Алфреду Гільєрме Родрігеш', 'Alfredo Guilherme Rodrigues'],
    ['Жозе Мануел Родрігеш Берарду', 'José Manuel Rodrigues Berardo'],
    ['Кінта-ду-Празер', 'Quinta do Prazer'],
    ['Рейну', 'Rhine'],
    ['Німеччині', 'Germany'],
  ];
  return replacements.reduce((result, [from, to]) => result.replaceAll(from, to), text);
}

export function getLocalizedLocation(location: Location, locale: Locale): DisplayLocation {
  return {
    slug: location.slug,
    name: keepOriginalPlaceNames(location.name[locale], locale),
    area: keepOriginalPlaceNames(location.area[locale], locale),
    category: location.category[locale],
    tags: location.tags,
    summary: keepOriginalPlaceNames(location.summary[locale], locale),
    image: location.image,
    imageAlt: keepOriginalPlaceNames(location.imageAlt[locale], locale),
    mapQuery: location.mapQuery,
    article: {
      intro: keepOriginalPlaceNames(location.article.intro[locale], locale),
      history: keepOriginalPlaceNames(location.article.history[locale], locale),
      highlights: location.article.highlights[locale].map((highlight) => keepOriginalPlaceNames(highlight, locale)),
      practicalTip: keepOriginalPlaceNames(location.article.practicalTip[locale], locale),
    },
  };
}
