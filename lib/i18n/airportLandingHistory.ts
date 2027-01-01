import type { Locale } from './config';
import type { AirportRiskLevel } from '../lpmaWindLimits';

export type AirportLandingHistoryCopy = {
  heading: string;
  subtitle: string;
  updatedLabel: string;
  officialBoard: string;
  emptyNotice: string;
  loading: string;
  landed: string;
  delayed: string;
  diverted: string;
  canceled: string;
  dateCol: string;
  forecastCol: string;
  windCol: string;
  realityCol: string;
  showMore: (n: number) => string;
  showLess: string;
  disruptedTitle: string;
  delaySuffix: string;
  riskLabels: Record<AirportRiskLevel, string>;
};

const copy: Record<Locale, AirportLandingHistoryCopy> = {
  en: {
    heading: 'Landing History & Forecast Check',
    subtitle: 'Actual FNC arrivals compared with our wind forecast (updated automatically twice daily).',
    updatedLabel: 'Last snapshot',
    officialBoard: 'Official live FNC arrivals',
    emptyNotice: 'Landing history will appear here after the next automatic snapshot (15:00 & 23:45 UTC).',
    loading: 'Loading landing history…',
    landed: 'Landed',
    delayed: 'Delayed',
    diverted: 'Diverted',
    canceled: 'Canceled',
    dateCol: 'Date',
    forecastCol: 'Forecast',
    windCol: 'Peak wind',
    realityCol: 'Actual flights',
    showMore: n => `Show all ${n} days`,
    showLess: 'Show fewer days',
    disruptedTitle: 'Disrupted arrivals',
    delaySuffix: 'min',
    riskLabels: { ok: 'Smooth', mod: 'Bumpy', hard: 'Delays', danger: 'High risk' },
  },
  pt: {
    heading: 'Histórico de Aterragens e Verificação',
    subtitle: 'Chegadas reais ao FNC comparadas com a nossa previsão de vento (atualizado automaticamente 2× por dia).',
    updatedLabel: 'Último registo',
    officialBoard: 'Chegadas oficiais em direto (ANA)',
    emptyNotice: 'O histórico de aterragens aparecerá após o próximo registo automático (15:00 e 23:45 UTC).',
    loading: 'A carregar histórico…',
    landed: 'Aterraram',
    delayed: 'Atrasos',
    diverted: 'Desviados',
    canceled: 'Cancelados',
    dateCol: 'Data',
    forecastCol: 'Previsão',
    windCol: 'Vento máx.',
    realityCol: 'Voos reais',
    showMore: n => `Ver todos os ${n} dias`,
    showLess: 'Mostrar menos',
    disruptedTitle: 'Chegadas afetadas',
    delaySuffix: 'min',
    riskLabels: { ok: 'Tranquilo', mod: 'Rajadas', hard: 'Atrasos', danger: 'Risco alto' },
  },
  de: {
    heading: 'Landehistorie & Prognose-Check',
    subtitle: 'Tatsächliche FNC-Ankünfte im Vergleich zu unserer Windprognose (automatisch 2× täglich aktualisiert).',
    updatedLabel: 'Letzter Stand',
    officialBoard: 'Offizielle Live-Ankünfte FNC',
    emptyNotice: 'Die Landehistorie erscheint nach der nächsten automatischen Erfassung (15:00 & 23:45 UTC).',
    loading: 'Lade Landehistorie…',
    landed: 'Gelandet',
    delayed: 'Verspätet',
    diverted: 'Umgeleitet',
    canceled: 'Annulliert',
    dateCol: 'Datum',
    forecastCol: 'Prognose',
    windCol: 'Spitzenwind',
    realityCol: 'Flüge real',
    showMore: n => `Alle ${n} Tage anzeigen`,
    showLess: 'Weniger anzeigen',
    disruptedTitle: 'Betroffene Ankünfte',
    delaySuffix: 'Min',
    riskLabels: { ok: 'Ruhig', mod: 'Böig', hard: 'Verspätung', danger: 'Risiko' },
  },
  fr: {
    heading: 'Historique des Atterrissages & Vérification',
    subtitle: 'Arrivées réelles à FNC comparées à nos prévisions de vent (mis à jour automatiquement 2× par jour).',
    updatedLabel: 'Dernier relevé',
    officialBoard: 'Arrivées officielles en direct FNC',
    emptyNotice: 'L’historique apparaîtra après le prochain relevé automatique (15:00 et 23:45 UTC).',
    loading: 'Chargement de l’historique…',
    landed: 'Atterris',
    delayed: 'Retardés',
    diverted: 'Déroutés',
    canceled: 'Annulés',
    dateCol: 'Date',
    forecastCol: 'Prévision',
    windCol: 'Vent max',
    realityCol: 'Vols réels',
    showMore: n => `Voir les ${n} jours`,
    showLess: 'Voir moins',
    disruptedTitle: 'Arrivées perturbées',
    delaySuffix: 'min',
    riskLabels: { ok: 'Calme', mod: 'Rafales', hard: 'Retards', danger: 'Risque' },
  },
  es: {
    heading: 'Historial de Aterrizajes y Verificación',
    subtitle: 'Llegadas reales a FNC comparadas con nuestra previsión de viento (actualizado automáticamente 2× al día).',
    updatedLabel: 'Último registro',
    officialBoard: 'Llegadas oficiales en directo FNC',
    emptyNotice: 'El historial aparecerá tras el próximo registro automático (15:00 y 23:45 UTC).',
    loading: 'Cargando historial…',
    landed: 'Aterrizaron',
    delayed: 'Retrasados',
    diverted: 'Desviados',
    canceled: 'Cancelados',
    dateCol: 'Fecha',
    forecastCol: 'Previsión',
    windCol: 'Viento máx.',
    realityCol: 'Vuelos reales',
    showMore: n => `Ver los ${n} días`,
    showLess: 'Ver menos',
    disruptedTitle: 'Llegadas afectadas',
    delaySuffix: 'min',
    riskLabels: { ok: 'Tranquilo', mod: 'Rachas', hard: 'Retrasos', danger: 'Riesgo' },
  },
  pl: {
    heading: 'Historia Lądowań i Weryfikacja Prognozy',
    subtitle: 'Rzeczywiste przyloty do FNC w porównaniu z naszą prognozą wiatru (automatycznie 2× dziennie).',
    updatedLabel: 'Ostatni zapis',
    officialBoard: 'Oficjalna tablica przylotów FNC',
    emptyNotice: 'Historia pojawi się po najbliższym automatycznym zapisie (15:00 i 23:45 UTC).',
    loading: 'Ładowanie historii…',
    landed: 'Wylądowały',
    delayed: 'Opóźnione',
    diverted: 'Przekierowane',
    canceled: 'Odwołane',
    dateCol: 'Data',
    forecastCol: 'Prognoza',
    windCol: 'Wiatr maks.',
    realityCol: 'Loty realne',
    showMore: n => `Pokaż wszystkie ${n} dni`,
    showLess: 'Pokaż mniej',
    disruptedTitle: 'Zakłócone przyloty',
    delaySuffix: 'min',
    riskLabels: { ok: 'Spokojnie', mod: 'Porywy', hard: 'Opóźnienia', danger: 'Ryzyko' },
  },
  uk: {
    heading: 'Історія посадок і звірка прогнозу',
    subtitle: 'Реальні прильоти в аеропорт FNC у порівнянні з нашим прогнозом вітру (автоматично оновлюється 2 рази на день).',
    updatedLabel: 'Останній знімок',
    officialBoard: 'Офіційне онлайн-табло FNC',
    emptyNotice: 'Історія посадок з’явиться тут після найближчого автоматичного знімка (о 15:00 та 23:45 UTC).',
    loading: 'Завантаження історії посадок…',
    landed: 'Сіли',
    delayed: 'Затримки',
    diverted: 'Запасний',
    canceled: 'Скасовані',
    dateCol: 'Дата',
    forecastCol: 'Прогноз',
    windCol: 'Пік вітру',
    realityCol: 'Факт рейсов',
    showMore: n => `Показати всі ${n} днів`,
    showLess: 'Згорнути',
    disruptedTitle: 'Рейси із затримками або перенаправленням',
    delaySuffix: 'хв',
    riskLabels: { ok: 'Спокійно', mod: 'Пориви', hard: 'Затримки', danger: 'Ризик' },
  },
  ru: {
    heading: 'История посадок и проверка прогноза',
    subtitle: 'Фактические прилёты в FNC в сравнении с нашим прогнозом ветра (обновляется автоматически 2 раза в день).',
    updatedLabel: 'Последний снимок',
    officialBoard: 'Официальные прилёты FNC онлайн',
    emptyNotice: 'История посадок появится здесь после следующего автоматического снимка (в 15:00 и 23:45 UTC).',
    loading: 'Загрузка истории посадок…',
    landed: 'Сели',
    delayed: 'Задержаны',
    diverted: 'На запасной',
    canceled: 'Отменены',
    dateCol: 'Дата',
    forecastCol: 'Прогноз',
    windCol: 'Пик ветра',
    realityCol: 'Факт рейсів',
    showMore: n => `Показать все ${n} дней`,
    showLess: 'Свернуть',
    disruptedTitle: 'Рейсы с задержками или перенаправлением',
    delaySuffix: 'мин',
    riskLabels: { ok: 'Спокойно', mod: 'Порывы', hard: 'Задержки', danger: 'Высокий риск' },
  }
};

export function airportLandingHistoryCopy(locale: Locale): AirportLandingHistoryCopy {
  return copy[locale] ?? copy.en;
}
