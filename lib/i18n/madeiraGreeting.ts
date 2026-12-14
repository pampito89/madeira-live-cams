import type { Locale } from './config';

export const madeiraGreeting: Record<Locale, {
  lines: readonly [greeting: string, island: string];
  pause: string;
  play: string;
}> = {
  en: { lines: ['Hello', 'Madeira'], pause: 'Pause greeting animation', play: 'Play greeting animation' },
  pt: { lines: ['Olá', 'Madeira'], pause: 'Pausar a animação de boas-vindas', play: 'Reproduzir a animação de boas-vindas' },
  de: { lines: ['Hallo', 'Madeira'], pause: 'Begrüßungsanimation pausieren', play: 'Begrüßungsanimation abspielen' },
  fr: { lines: ['Bonjour', 'Madère'], pause: 'Mettre en pause l’animation d’accueil', play: 'Lire l’animation d’accueil' },
  es: { lines: ['Hola', 'Madeira'], pause: 'Pausar la animación de bienvenida', play: 'Reproducir la animación de bienvenida' },
  pl: { lines: ['Cześć', 'Madero'], pause: 'Wstrzymaj animację powitalną', play: 'Odtwórz animację powitalną' },
  uk: { lines: ['Привіт', 'Мадейра'], pause: 'Призупинити вітальну анімацію', play: 'Відтворити вітальну анімацію' },
};
