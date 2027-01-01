import type { Locale } from './i18n/config';
import type { FaqItem } from './seoOverrides';

/**
 * 7-language FAQPage entries for telemetry locations 7–11:
 * achadas-da-cruz-cable-car, porto-moniz-natural-pools,
 * praia-do-porto-do-seixal, ponta-do-rosto, miradouro-do-guindaste.
 */
export const TELEMETRY_FAQS_PART_B: Record<string, Record<Locale, FaqItem[]>> = {
  'achadas-da-cruz-cable-car': {
    en: [
      {
        question: 'Can wind close the Achadas da Cruz cable car today?',
        answer: 'Yes. Achadas da Cruz drops steeply down an exposed 450 m northwest Atlantic cliff, so strong wind gusts or maintenance can pause service. Check hourly wind above and nearby Porto Moniz webcams (4.4 km) before driving.',
      },
      {
        question: 'How steep is the Achadas da Cruz cable car (Teleférico)?',
        answer: 'With a gradient up to 98%, it is one of Europe’s steepest cliff cable cars, descending from the Achadas da Cruz plateau down to the secluded coastal fajã of Quebrada Nova in about 5 minutes.',
      },
      {
        question: 'Is there a webcam directly at Achadas da Cruz cable car?',
        answer: 'There is no public fixed webcam at the station itself. Pair our Open-Meteo wind and visibility forecast above with the Porto Moniz live webcams to judge northwest coast conditions.',
      },
    ],
    pt: [
      {
        question: 'O vento pode encerrar o Teleférico das Achadas da Cruz hoje?',
        answer: 'Sim. A descida de 450 m na falésia noroeste é muito exposta ao vento, podendo encerrar temporariamente com rajadas fortes ou manutenção. Consulte o vento horário acima e as webcams de Porto Moniz (4,4 km).',
      },
      {
        question: 'Qual é a inclinação do Teleférico das Achadas da Cruz?',
        answer: 'Com inclinação até 98%, é um dos teleféricos mais íngremes da Europa, ligando o planalto das Achadas da Cruz à Fajã da Quebrada Nova em cerca de 5 minutos.',
      },
      {
        question: 'Existe uma webcam direta no Teleférico das Achadas da Cruz?',
        answer: 'Não existe webcam fixa na estação. Use a nossa previsão horária de vento e visibilidade acima com as webcams em direto de Porto Moniz.',
      },
    ],
    de: [
      {
        question: 'Kann die Seilbahn Achadas da Cruz heute wegen Wind geschlossen sein?',
        answer: 'Ja. Die 450 m steile Nordwestküste ist stark windexponiert; bei starken Böen oder Wartung pausiert der Betrieb. Prüfen Sie den stündlichen Wind oben und die Webcams von Porto Moniz (4,4 km).',
      },
      {
        question: 'Wie steil ist die Seilbahn Achadas da Cruz?',
        answer: 'Mit bis zu 98 % Gefälle zählt sie zu den steilsten Seilbahnen Europas und fährt in rund 5 Minuten hinunter zur Fajã da Quebrada Nova.',
      },
      {
        question: 'Gibt es eine Live-Webcam direkt an der Seilbahn?',
        answer: 'Direkt an der Station gibt es keine öffentliche Webcam. Nutzen Sie unsere Open-Meteo-Windprognose oben sowie die Live-Webcams in Porto Moniz.',
      },
    ],
    fr: [
      {
        question: 'Le vent peut-il fermer le téléphérique d’Achadas da Cruz aujourd’hui ?',
        answer: 'Oui. La falaise de 450 m au nord-ouest est très exposée ; de fortes rafales peuvent suspendre la descente. Vérifiez le vent horaire ci-dessus et les webcams de Porto Moniz (4,4 km).',
      },
      {
        question: 'Quelle est la pente du téléphérique d’Achadas da Cruz ?',
        answer: 'Avec une pente atteignant 98 %, c’est l’un des téléphériques les plus raides d’Europe, rejoignant la fajã de Quebrada Nova en 5 minutes environ.',
      },
      {
        question: 'Y a-t-il une webcam directement au téléphérique ?',
        answer: 'Il n’y a pas de webcam publique à la station. Associez nos prévisions horaires Open-Meteo ci-dessus aux webcams de Porto Moniz.',
      },
    ],
    es: [
      {
        question: '¿Puede cerrar por viento el teleférico de Achadas da Cruz hoy?',
        answer: 'Sí. El acantilado de 450 m en el noroeste está muy expuesto al viento y las rachas fuertes pueden pausar el servicio. Revisa el viento horario arriba y las webcams de Porto Moniz (4,4 km).',
      },
      {
        question: '¿Qué inclinación tiene el teleférico de Achadas da Cruz?',
        answer: 'Alcanza hasta un 98 % de pendiente, siendo uno de los teleféricos más empinados de Europa, y baja a la fajã de Quebrada Nova en unos 5 minutos.',
      },
      {
        question: '¿Hay webcam directa en el teleférico de Achadas da Cruz?',
        answer: 'No hay cámara fija en la estación; combina nuestra previsión horaria de Open-Meteo arriba con las webcams en directo de Porto Moniz.',
      },
    ],
    pl: [
      {
        question: 'Czy wiatr może dziś zamknąć kolejkę Achadas da Cruz?',
        answer: 'Tak. Strome 450-metrowe wybrzeże na północnym zachodzie jest bardzo wietrzne i silne porywy mogą wstrzymać kursowanie. Sprawdź wiatr powyżej oraz kamery Porto Moniz (4,4 km).',
      },
      {
        question: 'Jak stroma jest kolejka linowa Achadas da Cruz?',
        answer: 'Nachylenie dochodzi do 98% — to jedna z najbardziej stromych kolejek w Europie, zjeżdżająca do Fajã da Quebrada Nova w około 5 minut.',
      },
      {
        question: 'Czy przy kolejce Achadas da Cruz jest kamera na żywo?',
        answer: 'Przy samej stacji nie ma publicznej kamery. Połącz naszą godzinową prognozę Open-Meteo z pobliskimi kamerami w Porto Moniz.',
      },
    ],
    uk: [
      {
        question: 'Чи може вітер сьогодні закрити канатну дорогу Ашадаш-да-Круш?',
        answer: 'Так. Скеля заввишки 450 м на північному заході відкрита атлантичним вітрам, тому сильні пориви можуть тимчасово зупинити роботу. Перевірте погодинний вітер вище та камери Порту-Моніш (4,4 км).',
      },
      {
        question: 'Наскільки крута канатна дорога Ашадаш-да-Круш?',
        answer: 'Із нахилом до 98% це одна з найкрутіших канатних доріг Європи — спуск до узбережжя Fajã da Quebrada Nova триває близько 5 хвилин.',
      },
      {
        question: 'Чи є вебкамера прямо біля канатної дороги?',
        answer: 'На самій станції публічної камери немає. Поєднуйте наш погодинний прогноз Open-Meteo вище із живими вебкамерами Порту-Моніш.',
      },
    ],
    ru: [
      {
        question: 'Может ли ветер закрыть канатную дорогу Ашадаш-да-Круш сегодня?',
        answer: 'Да. Ашадаш-да-Круш круто спускается по открытому 450-метровому северо-западному атлантическому утёсу, поэтому сильные порывы ветра или техобслуживание могут приостановить работу. Проверьте почасовой ветер выше и ближайшие вебкамеры Порту-Мониш (4,4 км) перед поездкой.',
      },
      {
        question: 'Насколько крута канатная дорога Ашадаш-да-Круш (Teleférico)?',
        answer: 'С уклоном до 98% это одна из самых крутых скальных канатных дорог Европы: она спускается с плато Achadas da Cruz к уединённой прибрежной фаже Quebrada Nova примерно за 5 минут.',
      },
      {
        question: 'Есть ли вебкамера прямо на канатной дороге Ашадаш-да-Круш?',
        answer: 'На самой станции нет стационарной публичной вебкамеры. Совмещайте наш прогноз ветра и видимости Open-Meteo выше с живыми вебкамерами Порту-Мониш, чтобы оценить обстановку на северо-западном побережье.',
      },
    ]
  },
  'porto-moniz-natural-pools': {
    en: [
      {
        question: 'Can I swim in Porto Moniz Natural Pools today?',
        answer: 'Swimming depends on Atlantic swell height and lifeguards’ flag status. Watch our live Porto Moniz webcam (0.1 km away) to see if waves are breaking over the lava walls, and check the hourly wind and cloud forecast above.',
      },
      {
        question: 'What is the difference between the paid and free pools in Porto Moniz?',
        answer: 'Piscinas Naturais (paid, small entry fee) offer lifeguards, changing rooms, concrete sun decks, and calmer protected basins; Piscinas do Cachalote nearby are free and more rugged with direct volcanic rock access.',
      },
      {
        question: 'Is the weather in Porto Moniz different from Funchal?',
        answer: 'Yes. Porto Moniz sits on Madeira’s northwest coast, which is often windier and cloudier than Funchal, so checking the live camera and hourly telemetry before the 50-minute drive is essential.',
      },
    ],
    pt: [
      {
        question: 'Dá para nadar nas Piscinas Naturais de Porto Moniz hoje?',
        answer: 'Depende da ondulação atlântica e da bandeira dos nadadores-salvadores. Veja a nossa webcam em direto de Porto Moniz (a 0,1 km) para confirmar as ondas e o tempo horário acima.',
      },
      {
        question: 'Qual a diferença entre as piscinas pagas e as gratuitas em Porto Moniz?',
        answer: 'As Piscinas Naturais municipais (entrada simbólica) têm vigilância, balneários e solários; as Piscinas do Cachalote são gratuitas, mais naturais e de acesso direto sobre a rocha vulcânica.',
      },
      {
        question: 'O tempo em Porto Moniz é diferente do Funchal?',
        answer: 'Sim. A costa noroeste costuma ter mais vento, nuvens e ondulação do que o Funchal — confirme sempre a webcam antes de conduzir.',
      },
    ],
    de: [
      {
        question: 'Kann man heute in den Naturpools von Porto Moniz schwimmen?',
        answer: 'Das hängt vom Atlantik-Wellengang und der Beflaggung ab. Sehen Sie über unsere Live-Webcam Porto Moniz (0,1 km) sofort, ob Wellen über die Lavamauern schlagen, und prüfen Sie oben Wind und Wolken.',
      },
      {
        question: 'Was unterscheidet die kostenpflichtigen und kostenlosen Pools in Porto Moniz?',
        answer: 'Die Piscinas Naturais (kleiner Eintritt) bieten Rettungsschwimmer, Umkleiden und Liegeflächen; die nahen Cachalote-Pools sind kostenlos und naturbelassener.',
      },
      {
        question: 'Unterscheidet sich das Wetter in Porto Moniz von Funchal?',
        answer: 'Ja, an der Nordwestküste gibt es häufiger Wind, Wolken und stärkeren Seegang als im sonnigen Süden rund um Funchal.',
      },
    ],
    fr: [
      {
        question: 'Peut-on se baigner aux piscines naturelles de Porto Moniz aujourd’hui ?',
        answer: 'Cela dépend de la houle atlantique. Regardez notre webcam en direct de Porto Moniz (0,1 km) pour voir l’état de la mer et vérifiez les prévisions horaires ci-dessus.',
      },
      {
        question: 'Quelle différence entre les piscines payantes et gratuites à Porto Moniz ?',
        answer: 'Les Piscinas Naturais (entrée modique) disposent de maîtres-nageurs et vestiaires ; les bassins du Cachalote sont gratuits et plus sauvages.',
      },
      {
        question: 'La météo à Porto Moniz est-elle différente de Funchal ?',
        answer: 'Oui, la côte nord-ouest est souvent plus nuageuse et venteuse que Funchal ; vérifiez toujours la webcam avant le trajet.',
      },
    ],
    es: [
      {
        question: '¿Se puede nadar hoy en las Piscinas Naturales de Porto Moniz?',
        answer: 'Depende del oleaje atlántico y la bandera de socorrismo. Mira nuestra webcam en directo de Porto Moniz (a 0,1 km) para ver si rompen olas sobre los muros de lava y consulta el clima arriba.',
      },
      {
        question: '¿Qué diferencia hay entre las piscinas de pago y las gratuitas?',
        answer: 'Las Piscinas Naturais (entrada económica) tienen socorristas, vestuarios y solárium; las de Cachalote son gratuitas y más naturales sobre roca volcánica.',
      },
      {
        question: '¿Cambia mucho el clima de Porto Moniz respecto a Funchal?',
        answer: 'Sí, el noroeste suele tener más nubes, viento y oleaje que Funchal, por lo que conviene revisar la webcam antes de conducir.',
      },
    ],
    pl: [
      {
        question: 'Czy dziś można się kąpać w basenach naturalnych Porto Moniz?',
        answer: 'Zależy to od wysokości fal Atlantyku. Otwórz naszą kamerę na żywo z Porto Moniz (0,1 km), aby zobaczyć czy fale przelewają się przez ściany lawowe, oraz sprawdź prognozę powyżej.',
      },
      {
        question: 'Czym różnią się płatne i bezpłatne baseny w Porto Moniz?',
        answer: 'Płatne Piscinas Naturais oferują ratowników, przebieralnie i tarasy; pobliskie baseny Cachalote są darmowe i bardziej dzikie.',
      },
      {
        question: 'Czy pogoda w Porto Moniz różni się od Funchal?',
        answer: 'Tak — północno-zachodnie wybrzeże bywa bardziej wietrzne i pochmurne niż Funchal, dlatego warto sprawdzić kamerę przed wyjazdem.',
      },
    ],
    uk: [
      {
        question: 'Чи можна сьогодні купатися в лавових басейнах Порту-Моніш?',
        answer: 'Це залежить від висоти хвиль Атлантики та прапора рятувальників. Відкрийте живу вебкамеру Порту-Моніш (0,1 км), щоб побачити хвилі в реальному часі, та перевірте прогноз вище.',
      },
      {
        question: 'Яка різниця між платними та безкоштовними басейнами Порту-Моніш?',
        answer: 'Муніципальні Piscinas Naturais (невеликий вхідний квиток) мають рятувальників, роздягальні та бетонні зони відпочинку; сусідні басейни Cachalote — безкоштовні й більш дикі.',
      },
      {
        question: 'Чи відрізняється погода в Порту-Моніш від Фуншала?',
        answer: 'Так, північно-західне узбережжя часто вітряніше й хмарніше за Фуншал, тому перед 50-хвилинною поїздкою варто перевірити камеру.',
      },
    ],
    ru: [
      {
        question: 'Можно ли сегодня купаться в природных бассейнах Порту-Мониш?',
        answer: 'Купание зависит от высоты атлантической зыби и флага спасателей. Посмотрите нашу живую вебкамеру Порту-Мониш (в 0,1 км), чтобы увидеть, перекатываются ли волны через лавовые стены, и проверьте почасовой прогноз ветра и облачности выше.',
      },
      {
        question: 'В чём разница между платными и бесплатными бассейнами в Порту-Мониш?',
        answer: 'Piscinas Naturais (платные, небольшой входной билет) предлагают спасателей, раздевалки, бетонные террасы для загара и более спокойные защищённые чаши; соседние Piscinas do Cachalote бесплатные и более дикие, с прямым выходом на вулканические скалы.',
      },
      {
        question: 'Отличается ли погода в Порту-Мониш от Фуншала?',
        answer: 'Да. Порту-Мониш находится на северо-западном побережье Мадейры, где часто ветренее и облачнее, чем в Фуншале, поэтому перед 50-минутной поездкой важно проверить живую камеру и почасовую телеметрию.',
      },
    ]
  },
  'praia-do-porto-do-seixal': {
    en: [
      {
        question: 'What are the live weather and wave conditions at Seixal Beach today?',
        answer: 'Check the hourly cloud, rain, and wind forecast above paired with our live Seixal Beach webcam (0.3 km away) to see whether the green cliffs are clear and the bay is calm.',
      },
      {
        question: 'Is Praia do Porto do Seixal good for sunrise and photography?',
        answer: 'Yes. Early morning brings soft light onto the dramatic north-coast cliffs and black volcanic sand, plus much easier parking near the small harbour.',
      },
      {
        question: 'Are there lifeguards and facilities at Seixal Black Sand Beach?',
        answer: 'Seixal Beach has outdoor showers, a beach café, board rentals, and seasonal lifeguards. Because it faces north, swells can build quickly — always check the live camera first.',
      },
    ],
    pt: [
      {
        question: 'Como estão o tempo e o mar na Praia do Porto do Seixal hoje?',
        answer: 'Consulte a previsão horária de nuvens, chuva e vento acima junto com a webcam em direto da Praia do Seixal (a 0,3 km) para confirmar se as falésias estão limpas.',
      },
      {
        question: 'A Praia do Seixal é boa para o nascer do sol e fotografia?',
        answer: 'Sim. De manhã cedo há luz suave sobre a areia preta vulcânica e as montanhas verdes, além de estacionamento muito mais fácil.',
      },
      {
        question: 'A Praia do Seixal tem apoios de praia?',
        answer: 'Sim, conta com duches, bar de praia e vigilância sazonal. Por estar voltada a norte, confirme sempre a ondulação na webcam antes de ir.',
      },
    ],
    de: [
      {
        question: 'Wie sind Wetter und Wellen heute am Strand von Seixal?',
        answer: 'Prüfen Sie oben die stündliche Wolken-, Regen- und Windprognose sowie unsere Live-Webcam am Seixal Beach (0,3 km entfernt), ob die grünen Steilhänge frei sind.',
      },
      {
        question: 'Eignet sich die Praia do Porto do Seixal für Sonnenaufgangsfotos?',
        answer: 'Ja, frühmorgens ist das Licht am schwarzen Vulkanstrand besonders schön und das Parken am kleinen Hafen deutlich entspannter.',
      },
      {
        question: 'Gibt es am Strand von Seixal Duschen und ein Café?',
        answer: 'Ja, vor Ort gibt es Duschen, eine Strandbar und saisonale Badeaufsicht. Prüfen Sie wegen der Nordlage immer vorab die Wellen per Webcam.',
      },
    ],
    fr: [
      {
        question: 'Quelles sont la météo et les vagues à la plage de Seixal aujourd’hui ?',
        answer: 'Consultez les prévisions horaires ci-dessus avec notre webcam en direct de Seixal Beach (0,3 km) pour vérifier si les falaises vertes sont dégagées.',
      },
      {
        question: 'La plage de sable noir de Seixal est-elle idéale le matin ?',
        answer: 'Oui, le matin offre une lumière douce sur le sable volcanique et les montagnes, ainsi qu’un stationnement plus facile près du petit port.',
      },
      {
        question: 'Y a-t-il des commodités à Praia do Porto do Seixal ?',
        answer: 'Vous trouverez des douches extérieures, un café de plage et une surveillance saisonnière. Vérifiez la houle du nord sur la webcam avant de partir.',
      },
    ],
    es: [
      {
        question: '¿Cómo están el tiempo y las olas en la Playa de Seixal hoy?',
        answer: 'Revisa la previsión horaria de nubes, lluvia y viento arriba junto a nuestra webcam en directo de Seixal Beach (a 0,3 km) para ver si el mar está tranquilo.',
      },
      {
        question: '¿Es buena la Playa de Seixal para fotos al amanecer?',
        answer: 'Sí, a primera hora la luz sobre la arena negra volcánica y las montañas verdes es espectacular y resulta mucho más fácil aparcar.',
      },
      {
        question: '¿Qué servicios tiene Praia do Porto do Seixal?',
        answer: 'Cuenta con duchas, chiringuito y socorristas en temporada. Al estar en la costa norte, comprueba siempre el oleaje en la webcam.',
      },
    ],
    pl: [
      {
        question: 'Jaka jest dziś pogoda i fale na czarnej plaży Seixal?',
        answer: 'Sprawdź godzinową prognozę chmur, deszczu i wiatru powyżej oraz kamerę na żywo z Seixal Beach (0,3 km stąd), by ocenić widoczność klifów i fale.',
      },
      {
        question: 'Czy Praia do Porto do Seixal jest dobra na poranne zdjęcia?',
        answer: 'Tak, wcześnie rano światło na czarnym piasku wulkanicznym i zielonych zboczach jest najlepsze, a przy porcie łatwo zaparkować.',
      },
      {
        question: 'Czy na plaży Seixal są prysznice i kawiarnia?',
        answer: 'Tak, są prysznice, bar plażowy i sezonowi ratownicy. Ponieważ to północne wybrzeże, przed kąpielą sprawdź fale na kamerze.',
      },
    ],
    uk: [
      {
        question: 'Які сьогодні погода й хвилі на чорному пляжі Сейшал?',
        answer: 'Перевірте погодинний прогноз хмар, дощу й вітру вище разом із живою вебкамерою пляжу Сейшал (0,3 км), щоб побачити стан океану й відкритість зелених скель.',
      },
      {
        question: 'Чи підходить Прая-ду-Порту-ду-Сейшал для ранкової зйомки?',
        answer: 'Так, рано-вранці м’яке світло красиво підкреслює чорний вулканічний пісок і стрімкі гори, а біля маленького порту значно простіше припаркуватися.',
      },
      {
        question: 'Яка інфраструктура є на пляжі Сейшал?',
        answer: 'Є душ, пляжне кафе, оренда дощок і сезонні рятувальники. Через північну експозицію хвилі швидко змінюються — перевіряйте камеру перед виїздом.',
      },
    ],
    ru: [
      {
        question: 'Какие сегодня погодные и волновые условия на пляже Сейшал?',
        answer: 'Проверьте почасовой прогноз облачности, дождя и ветра выше в паре с нашей живой вебкамерой пляжа Сейшал (в 0,3 км), чтобы увидеть, открыты ли зелёные скалы и спокойна ли бухта.',
      },
      {
        question: 'Подходит ли Praia do Porto do Seixal для рассвета и фотографии?',
        answer: 'Да. Раннее утро дарит мягкий свет на драматичных скалах северного побережья и чёрном вулканическом песке, а также гораздо более свободную парковку возле маленького порта.',
      },
      {
        question: 'Есть ли спасатели и удобства на чёрном пляже Сейшал?',
        answer: 'На пляже Сейшал есть душевые на открытом воздухе, пляжное кафе, прокат досок и сезонные спасатели. Поскольку пляж обращён на север, волны могут быстро расти — всегда сначала проверяйте живую камеру.',
      },
    ]
  },
  'ponta-do-rosto': {
    en: [
      {
        question: 'Is Miradouro da Ponta do Rosto good for sunrise today?',
        answer: 'Check the Next Sunrise visibility and low-cloud forecast above. Ponta do Rosto sits at 110 m on Madeira’s dry east coast, making it a reliable ocean sunrise alternative when Pico do Arieiro is inside clouds.',
      },
      {
        question: 'Can you see both the north and south coasts from Ponta do Rosto?',
        answer: 'Yes. On clear mornings you can look across both sides of the São Lourenço peninsula and even spot Porto Santo Island on the northern horizon.',
      },
      {
        question: 'Is there a webcam at Ponta do Rosto?',
        answer: 'There is no webcam mounted on the cliff itself, so pair the hourly telemetry above with the Caniçal webcam (2.9 km away) before heading out.',
      },
    ],
    pt: [
      {
        question: 'O Miradouro da Ponta do Rosto está bom para o nascer do sol hoje?',
        answer: 'Veja a previsão para o Próximo Nascer do Sol acima. A 110 m na costa leste seca, é uma excelente alternativa junto ao oceano quando o Pico do Arieiro está encoberto.',
      },
      {
        question: 'Vê-se a costa norte e a costa sul a partir da Ponta do Rosto?',
        answer: 'Sim. Em manhãs limpas avistam-se ambos os lados da península de São Lourenço e, no horizonte norte, a ilha do Porto Santo.',
      },
      {
        question: 'Há webcam direta na Ponta do Rosto?',
        answer: 'Não existe câmara no miradouro; combine a previsão horária acima com a webcam do Caniçal (a 2,9 km).',
      },
    ],
    de: [
      {
        question: 'Lohnt sich der Sonnenaufgang am Miradouro da Ponta do Rosto heute?',
        answer: 'Prüfen Sie oben die Prognose für den nächsten Sonnenaufgang. Auf 110 m an Madeiras trockener Ostküste ist Ponta do Rosto eine top Alternative, wenn der Pico do Arieiro im Nebel liegt.',
      },
      {
        question: 'Sieht man von Ponta do Rosto Nord- und Südküste?',
        answer: 'Ja, bei klarer Sicht blicken Sie auf beide Seiten der Halbinsel São Lourenço und am Horizont bis nach Porto Santo.',
      },
      {
        question: 'Gibt es eine Webcam direkt an der Ponta do Rosto?',
        answer: 'Direkt am Aussichtspunkt gibt es keine Kamera; nutzen Sie die Tabelle oben zusammen mit der Webcam Caniçal (2,9 km).',
      },
    ],
    fr: [
      {
        question: 'Le Miradouro da Ponta do Rosto est-il dégagé pour le lever du soleil ?',
        answer: 'Consultez la prévision du prochain lever du soleil ci-dessus. À 110 m sur la côte est sèche, c’est une excellente alternative quand le Pico do Arieiro est dans les nuages.',
      },
      {
        question: 'Voit-on les côtes nord et sud depuis Ponta do Rosto ?',
        answer: 'Oui, par temps clair on embrasse les deux versants de São Lourenço et même l’île de Porto Santo à l’horizon.',
      },
      {
        question: 'Y a-t-il une webcam à Ponta do Rosto ?',
        answer: 'Non, il n’y a pas de caméra sur place ; combinez nos prévisions horaires ci-dessus avec la webcam de Caniçal (2,9 km).',
      },
    ],
    es: [
      {
        question: '¿Es bueno hoy el Miradouro da Ponta do Rosto para el amanecer?',
        answer: 'Revisa la previsión del próximo amanecer arriba. A 110 m en la costa este seca, es una gran alternativa oceánica cuando Pico do Arieiro tiene niebla.',
      },
      {
        question: '¿Se ven las costas norte y sur desde Ponta do Rosto?',
        answer: 'Sí, en mañanas despejadas se contemplan ambos lados de la península de São Lourenço e incluso la isla de Porto Santo.',
      },
      {
        question: '¿Hay webcam en Ponta do Rosto?',
        answer: 'No hay webcam en el mirador; combina la tabla horaria de arriba con la cámara cercana de Caniçal (2,9 km).',
      },
    ],
    pl: [
      {
        question: 'Czy Miradouro da Ponta do Rosto jest dziś dobre na wschód słońca?',
        answer: 'Sprawdź prognozę następnego wschodu słońca powyżej. Na 110 m na suchym wschodnim wybrzeżu to świetna alternatywa, gdy Pico do Arieiro jest w chmurach.',
      },
      {
        question: 'Czy z Ponta do Rosto widać północne i południowe wybrzeże?',
        answer: 'Tak, przy czystym niebie widać oba brzegi półwyspu São Lourenço, a na horyzoncie wyspę Porto Santo.',
      },
      {
        question: 'Czy na Ponta do Rosto jest kamera na żywo?',
        answer: 'Na samym punkcie nie ma kamery — połącz powyższą prognozę z pobliską kamerą w Caniçal (2,9 km).',
      },
    ],
    uk: [
      {
        question: 'Чи підходить Мірадоуру Понта-ду-Рошту для світанку сьогодні?',
        answer: 'Перевірте прогноз наступного світанку вище. На висоті 110 м на сухому східному узбережжі це надійна альтернатива, коли Піку-ду-Аріейру вкритий хмарами.',
      },
      {
        question: 'Чи видно з Понта-ду-Рошту північне та південне узбережжя?',
        answer: 'Так, у ясні ранки видно обидва береги півострова Сан-Лоренсу, а на горизонті — острів Порту-Санту.',
      },
      {
        question: 'Чи є вебкамера на Понта-ду-Рошту?',
        answer: 'Прямої камери на скелі немає; поєднуйте погодинний прогноз вище із камерою Канісал (2,9 км).',
      },
    ],
    ru: [
      {
        question: 'Подходит ли Miradouro da Ponta do Rosto для рассвета сегодня?',
        answer: 'Проверьте прогноз видимости и низкой облачности на ближайший рассвет выше. Понта-ду-Рошту находится на высоте 110 м на сухом восточном побережье Мадейры — это надёжная океанская альтернатива для рассвета, когда Пику-ду-Ариейру скрыт в облаках.',
      },
      {
        question: 'Видны ли с Понта-ду-Рошту северное и южное побережья?',
        answer: 'Да. В ясное утро можно увидеть оба берега полуострова Сан-Лоренсу и даже разглядеть остров Порту-Санту на северном горизонте.',
      },
      {
        question: 'Есть ли вебкамера на Понта-ду-Рошту?',
        answer: 'На самом утёсе вебкамеры нет, поэтому перед выездом сопоставляйте почасовую телеметрию выше с вебкамерой Канисала (в 2,9 км).',
      },
    ]
  },
  'miradouro-do-guindaste': {
    en: [
      {
        question: 'Is Miradouro do Guindaste clear for sunrise today?',
        answer: 'Check the Next Sunrise cloud and visibility forecast above together with the Praia do Faial camera just 0.2 km away. Its two glass skywalks face straight east over the Atlantic.',
      },
      {
        question: 'Is Miradouro do Guindaste free to visit?',
        answer: 'Yes. Access to both glass viewing platforms at Miradouro do Guindaste in Faial (Santana) is free, with small roadside parking right beside the viewpoint.',
      },
      {
        question: 'When is the best time to visit Miradouro do Guindaste?',
        answer: 'Sunrise is the highlight, illuminating Ponta de São Lourenço and the Penha d’Águia rock formation; arrive 20–30 minutes early for the cleanest sky colors.',
      },
    ],
    pt: [
      {
        question: 'O Miradouro do Guindaste está limpo para o nascer do sol hoje?',
        answer: 'Consulte a previsão para o Próximo Nascer do Sol acima e a câmara da Praia do Faial a apenas 0,2 km. As duas plataformas de vidro olham diretamente para leste sobre o mar.',
      },
      {
        question: 'A entrada no Miradouro do Guindaste é gratuita?',
        answer: 'Sim. O acesso às duas plataformas de vidro no Faial (Santana) é gratuito e tem pequeno estacionamento mesmo ao lado.',
      },
      {
        question: 'Qual é a melhor hora para visitar o Miradouro do Guindaste?',
        answer: 'O nascer do sol é o momento ideal, iluminando a Ponta de São Lourenço e a Penha d’Águia; chegue 20 a 30 minutos antes.',
      },
    ],
    de: [
      {
        question: 'Ist der Miradouro do Guindaste heute klar für den Sonnenaufgang?',
        answer: 'Prüfen Sie oben die Sonnenaufgangsprognose zusammen mit der Kamera Praia do Faial (nur 0,2 km entfernt). Beide Glasplattformen blicken nach Osten über den Atlantik.',
      },
      {
        question: 'Kostet der Miradouro do Guindaste Eintritt?',
        answer: 'Nein, beide gläsernen Skywalks in Faial (Santana) sind kostenlos zugänglich und bieten kleine Parkbuchten direkt am Aussichtspunkt.',
      },
      {
        question: 'Wann ist die beste Zeit für den Miradouro do Guindaste?',
        answer: 'Zum Sonnenaufgang mit Blick auf Penha d’Águia und die Ostspitze — planen Sie 20–30 Minuten vor Sonnenaufgang ein.',
      },
    ],
    fr: [
      {
        question: 'Le Miradouro do Guindaste est-il dégagé pour le lever du soleil ?',
        answer: 'Consultez la prévision du prochain lever du soleil ci-dessus et la caméra Praia do Faial (à 0,2 km). Ses deux passerelles vitrées font face à l’est.',
      },
      {
        question: 'Le Miradouro do Guindaste est-il gratuit ?',
        answer: 'Oui, l’accès aux deux plateformes en verre à Faial (Santana) est gratuit, avec un petit stationnement à côté.',
      },
      {
        question: 'Quel est le meilleur moment pour visiter Guindaste ?',
        answer: 'Le lever du soleil, qui éclaire le rocher de Penha d’Águia et la côte est ; arrivez 20 à 30 minutes avant.',
      },
    ],
    es: [
      {
        question: '¿Está despejado hoy el Miradouro do Guindaste para el amanecer?',
        answer: 'Consulta la previsión del próximo amanecer arriba junto con la cámara de Praia do Faial (a solo 0,2 km). Sus dos miradores de cristal miran al este.',
      },
      {
        question: '¿Es gratis entrar al Miradouro do Guindaste?',
        answer: 'Sí, el acceso a ambas plataformas de cristal en Faial (Santana) es gratuito y cuenta con pequeño aparcamiento junto a la carretera.',
      },
      {
        question: '¿Cuándo es mejor ir al Miradouro do Guindaste?',
        answer: 'Al amanecer, cuando el sol ilumina Penha d’Águia y Ponta de São Lourenço; llega 20–30 minutos antes.',
      },
    ],
    pl: [
      {
        question: 'Czy na Miradouro do Guindaste będzie dziś czysty wschód słońca?',
        answer: 'Sprawdź prognozę następnego wschodu słońca powyżej oraz kamerę Praia do Faial oddaloną o zaledwie 0,2 km. Dwa szklane tarasy wychodzą wprost na wschód.',
      },
      {
        question: 'Czy wstęp na Miradouro do Guindaste jest bezpłatny?',
        answer: 'Tak, oba szklane tarasy w Faial (Santana) są bezpłatne, a obok znajduje się niewielki parking.',
      },
      {
        question: 'Kiedy najlepiej odwiedzić Miradouro do Guindaste?',
        answer: 'O wschodzie słońca, gdy światło oświetla skałę Penha d’Águia i wschodnie wybrzeże — przyjedź 20–30 minut wcześniej.',
      },
    ],
    uk: [
      {
        question: 'Чи чисте небо на Мірадоуру-ду-Гіндаште для світанку сьогодні?',
        answer: 'Перевірте прогноз наступного світанку вище та камеру Прая-ду-Фаял за 0,2 км. Обидві скляні тераси дивляться прямо на схід над океаном.',
      },
      {
        question: 'Чи безкоштовний вхід на Мірадоуру-ду-Гіндаште?',
        answer: 'Так, вхід на обидві скляні платформи у Фаялі (Сантана) безкоштовний, поруч є невеликий паркінг.',
      },
      {
        question: 'Коли найкраще їхати на Мірадоуру-ду-Гіндаште?',
        answer: 'На світанку, коли перше світло підсвічує скелю Penha d’Águia і східний мис — приїжджайте за 20–30 хвилин до сходу.',
      },
    ],
    ru: [
      {
        question: 'Ясно ли на Miradouro do Guindaste для рассвета сегодня?',
        answer: 'Проверьте прогноз облачности и видимости на ближайший рассвет выше вместе с камерой Прая-ду-Фаял всего в 0,2 км. Две его стеклянные смотровые площадки выходят прямо на восток над Атлантикой.',
      },
      {
        question: 'Вход на Miradouro do Guindaste бесплатный?',
        answer: 'Да. Доступ на обе стеклянные смотровые площадки в Фаяле (Сантана) бесплатный, а прямо рядом с точкой есть небольшая парковка у дороги.',
      },
      {
        question: 'Когда лучше всего посетить Miradouro do Guindaste?',
        answer: 'Рассвет — лучшее время, когда солнце освещает Понта-де-Сан-Лоренсу и скалу Penha d’Águia; приезжайте за 20–30 минут до восхода, чтобы застать самые чистые краски неба.',
      },
    ]
  },
};
