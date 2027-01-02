import { getRestaurant } from '../../data/restaurants';
import type { Locale } from './config';
import type { TranslationCatalog } from './translation';

const sushiEmpire: Record<Exclude<Locale, 'en' | 'uk'>, { summary: string; praised: string }> = {
  pt: {
    summary: 'No Sushi Empire, na Estrada Monumental 340H, em São Martinho, o rodízio permite pedir sushi, sashimi e pratos quentes as vezes que quiser pelo tablet. Os pedidos são servidos à mesa. Também há serviço à carta. O almoço nos dias úteis (12:00–15:00) custa 21,90 € por pessoa. O jantar (18:30–23:00) e ambas as refeições aos fins de semana e feriados custam 29,90 € por pessoa. Crianças com menos de 1,20 m pagam 10,90 € ao almoço e 14,90 € ao jantar. Confirme o preço para crianças aos fins de semana e feriados. Bebidas, cafés e sobremesas à parte. O rodízio destina-se apenas ao consumo no restaurante. A comida para levar e o desperdício têm um custo adicional. Preços confirmados a 10 de dezembro de 2026. Reservas pelo +351 291 112 963.',
    praised: 'A frescura do peixe, a apresentação dos combinados de sushi e o atendimento atencioso.',
  },
  de: {
    summary: 'Im Sushi Empire an der Estrada Monumental 340H in São Martinho können Sie beim Rodízio beliebig oft Sushi, Sashimi und warme Gerichte per Tablet bestellen. Alles wird am Tisch serviert. Sie können auch à la carte essen. Montag bis Freitag kostet das Mittagessen (12:00–15:00 Uhr) 21,90 € pro Person. Abends (18:30–23:00 Uhr) sowie an Wochenenden und Feiertagen auch mittags zahlen Sie 29,90 € pro Person. Kinder unter 1,20 m zahlen mittags 10,90 € und abends 14,90 €. Bitte erfragen Sie die Kinderpreise für Wochenenden und Feiertage bei der Reservierung. Getränke, Kaffee und Desserts kosten extra. Der Festpreis gilt nur für den Verzehr vor Ort. Für Speisen zum Mitnehmen und für übrig gelassene Speisen wird ein Aufpreis berechnet. Preisstand vom 10. Dezember 2026. Reservierung unter +351 291 112 963.',
    praised: 'Frischer Fisch, schön angerichtete Sushi-Platten und aufmerksamer Service.',
  },
  fr: {
    summary: 'Chez Sushi Empire, Estrada Monumental 340H à São Martinho, la formule à volonté (rodízio) permet de commander sushis, sashimis et plats chauds sur tablette autant de fois que vous le souhaitez. Le service se fait à table. Vous pouvez aussi commander à la carte. Le déjeuner en semaine (12:00–15:00) coûte 21,90 € par personne. Le dîner (18:30–23:00) et les deux services du week-end et des jours fériés coûtent 29,90 € par personne. Les enfants de moins de 1,20 m paient 10,90 € le midi et 14,90 € le soir. Vérifiez le tarif enfant du week-end et des jours fériés à la réservation. Boissons, cafés et desserts en supplément. Le forfait vaut uniquement sur place. Les plats à emporter et les restes non consommés entraînent un supplément. Tarifs vérifiés le 10 décembre 2026. Réservations au +351 291 112 963.',
    praised: 'La fraîcheur du poisson, la présentation soignée des plateaux de sushis et le service attentionné.',
  },
  es: {
    summary: 'En Sushi Empire, en Estrada Monumental 340H, São Martinho, el bufé libre (rodízio) permite pedir sushi, sashimi y platos calientes desde una tableta tantas veces como quieras. Los pedidos se sirven en la mesa. También puedes comer a la carta. El almuerzo de lunes a viernes (12:00–15:00) cuesta 21,90 € por persona. La cena (18:30–23:00) y ambos servicios los fines de semana y festivos cuestan 29,90 € por persona. Los niños que midan menos de 1,20 m pagan 10,90 € al mediodía y 14,90 € por la noche. Consulta la tarifa infantil de fines de semana y festivos al reservar. Las bebidas, los cafés y los postres se pagan aparte. El precio fijo solo cubre el consumo en el restaurante. Se cobra un suplemento por la comida para llevar y por la que se deja sin comer. Precios comprobados el 10 de diciembre de 2026. Reservas en el +351 291 112 963.',
    praised: 'El pescado fresco, la cuidada presentación de las bandejas de sushi y el servicio atento.',
  },
  pl: {
    summary: 'W Sushi Empire przy Estrada Monumental 340H w São Martinho w ramach rodízio można bez ograniczeń zamawiać sushi, sashimi i dania na ciepło. Zamówienia składa się na tablecie, a obsługa przynosi potrawy do stolika. Można też zamawiać z karty. Obiad w dni robocze (12:00–15:00) kosztuje 21,90 € od osoby. Kolacja (18:30–23:00), a w weekendy i święta również obiad, kosztuje 29,90 € od osoby. Dzieci poniżej 1,20 m wzrostu płacą 10,90 € za obiad i 14,90 € za kolację. Przy rezerwacji warto potwierdzić ceny dla dzieci w weekendy i święta. Napoje, kawa i desery są płatne osobno. Stała cena dotyczy tylko posiłków na miejscu. Za dania na wynos i niezjedzone porcje obowiązuje dopłata. Ceny sprawdzono 10 grudnia 2026 r. Rezerwacje pod numerem +351 291 112 963.',
    praised: 'Świeże ryby, starannie podane zestawy sushi i troskliwa obsługa.',
  },
  ru: {
    summary: 'В Sushi Empire на Estrada Monumental 340H в районе São Martinho есть родизио — «шведский стол» с обслуживанием за столиком. Суши, сашими и горячие блюда можно заказывать с планшета сколько угодно раз. Официанты приносят заказы к столу. Можно также заказать отдельные блюда по меню. Обед в будни (12:00–15:00) стоит 21,90 € с человека. Ужин (18:30–23:00), а в выходные и праздники также и обед стоят 29,90 € с человека. Для детей ростом менее 1,20 м обед стоит 10,90 €, ужин — 14,90 €. Детский тариф в выходные и праздники уточняйте при бронировании. Напитки, кофе и десерты оплачиваются отдельно. Фиксированная цена действует только в ресторане. За еду навынос и недоеденные блюда взимают доплату. Цены проверены 10 декабря 2026 года. Бронирование по телефону +351 291 112 963.',
    praised: 'Свежую рыбу, красивую подачу суши-сетов и внимательное обслуживание.',
  },
};

export function restaurantTranslations(language: Locale, page: string, keys: Set<string>): TranslationCatalog {
  if (language === 'en' || language === 'uk') return {};
  const restaurant = getRestaurant('restaurant-sushi-empire');
  if (!restaurant) return {};
  // Planner and map previews read restaurant data on the client, outside page props.
  const preview = page === '/trip-plan' || page === '/cameras';
  if (!preview && !keys.has(restaurant.summary.en)) return {};
  const copy = sushiEmpire[language];
  return { [restaurant.summary.en]: copy.summary, [restaurant.praised.en]: copy.praised };
}
