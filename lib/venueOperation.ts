/**
 * A curated operating status is based on the venue's published schedule.
 * It is not a real-time access, weather or opening-hours check.
 */
export type VenueOperation = {
  source: string;
  checkedAt: string;
};

const DAY_MS = 24 * 60 * 60_000;
export const VENUE_STATUS_MAX_AGE = 30 * DAY_MS;

// Reviewed against the exact venues on 12 December 2026; never copy a
// neighboring facility's hours or infer that it operates from a map pin.
const checkedAt = '2026-12-12T11:50:00Z';
const venues: Readonly<Record<string, VenueOperation>> = {
  'monte-palace-tropical-garden': { checkedAt, source: 'https://montepalace.com/en/visit/' },
  'mercado-dos-lavradores': { checkedAt, source: 'https://services.funchal.pt/inforoteiroturistico/index.php?pag=r19' },
  'faja-dos-padres': { checkedAt, source: 'https://fajadospadres.com/visit/' },
  'porto-moniz-natural-pools': { checkedAt, source: 'https://www.portomoniz.pt/pt/visitantes/pontos-de-interesse/praias' },
  'cabo-girao-skywalk': { checkedAt, source: 'https://visitmadeira.com/en/where-to-go/madeira/south-coast/camara-de-lobos/cabo-girao/' },
};

export function getVerifiedVenueOperations(now = Date.now()): Record<string, VenueOperation> {
  return Object.fromEntries(Object.entries(venues).filter(([, venue]) => {
    const age = now - Date.parse(venue.checkedAt);
    return age >= 0 && age < VENUE_STATUS_MAX_AGE;
  }));
}
