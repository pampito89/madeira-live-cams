import type { Locale } from './config';

export const madeiraGreeting: Record<Locale, {
  lines: readonly [greeting: string, island: string];
  pause: string;
  play: string;
}> = {
  en: { lines: ['Welcome to', 'Paradise'], pause: 'Pause greeting animation', play: 'Play greeting animation' },
  pt: { lines: ['Bem-vindo ao', 'Paraíso'], pause: 'Pausar a animação de boas-vindas', play: 'Reproduzir a animação de boas-vindas' },
  de: { lines: ['Willkommen im', 'Paradies'], pause: 'Begrüßungsanimation pausieren', play: 'Begrüßungsanimation abspielen' },
  fr: { lines: ['Bienvenue au', 'Paradis'], pause: 'Mettre en pause l’animation d’accueil', play: 'Lire l’animation d’accueil' },
  es: { lines: ['Bienvenido al', 'Paraíso'], pause: 'Pausar la animación de bienvenida', play: 'Reproducir la animación de bienvenida' },
  pl: { lines: ['Witamy w', 'Raju'], pause: 'Wstrzymaj animację powitalną', play: 'Odtwórz animację powitalną' },
  uk: { lines: ['Ласкаво просимо', 'до Раю'], pause: 'Призупинити вітальну анімацію', play: 'Відтворити вітальну анімацію' },
};
