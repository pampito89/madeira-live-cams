import { useText } from '../lib/i18n/TranslationProvider';
import Image from 'next/image';
import { useState } from 'react';
export default function ActivityPhoto({ src, name, locale, available = true, compact = false }: {
    src: string;
    name: string;
    locale: 'en' | 'uk';
    available?: boolean;
    compact?: boolean;
}) {
    const { translate: localize, language: translationLanguage, format: localizeFormat } = useText();
    const [failed, setFailed] = useState(false);
    return <div className={compact ? 'relative h-full w-full overflow-hidden bg-surface1' : 'relative aspect-video overflow-hidden bg-surface1'}>
    {localize(available && !failed ? (<Image src={src} alt={localize(name)} fill unoptimized sizes={compact ? '96px' : '(max-width: 768px) 100vw, 768px'} className={compact ? 'object-contain p-1.5' : 'object-contain p-4 sm:p-6'} onError={() => setFailed(true)}/>) : (<div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-inkSubtle" role="img" aria-label={localize(locale === 'uk' ? 'Фото незабаром' : 'Photo coming soon')}>
        <span aria-hidden="true" className={compact ? 'text-3xl' : 'text-5xl'}>{localize("\uD83E\uDDED")}</span>
        {localize(!compact && <span className="text-sm">{localize(locale === 'uk' ? 'Фото незабаром' : 'Photo coming soon')}</span>)}
      </div>))}
  </div>;
}
