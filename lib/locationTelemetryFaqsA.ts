import type { Locale } from './i18n/config';
import type { FaqItem } from './seoOverrides';

/**
 * 7-language FAQPage entries for telemetry locations 1–6:
 * fanal-forest, cabo-girao-skywalk, ponta-de-sao-lourenco,
 * pr6-25-fontes, pr9-levada-do-caldeirao-verde, anjos-waterfall.
 */
export const TELEMETRY_FAQS_PART_A: Record<string, Record<Locale, FaqItem[]>> = {
  'fanal-forest': {
    en: [
      {
        question: 'Is there fog in Fanal Forest today?',
        answer: 'Check the hourly visibility and 850 hPa cloud-layer forecast above. When low clouds exceed 55% or visibility drops below 5 km at 1,150 m elevation, mystical mist is likely among the ancient laurel trees.',
      },
      {
        question: 'Is there a live webcam directly inside Fanal Forest?',
        answer: 'There is no fixed public webcam mounted inside Fanal Forest itself. Use our Open-Meteo hourly fog telemetry together with the nearby Rabaçal (5.1 km) and Seixal (3.3 km) live webcams before driving up.',
      },
      {
        question: 'What is the best time of day to see fog in Fanal Forest?',
        answer: 'Early morning and late afternoon bring the highest mist probability on the Paul da Serra plateau, especially when northeast trade winds push humid air up Madeira’s north slope.',
      },
    ],
    pt: [
      {
        question: 'Há nevoeiro na Floresta do Fanal hoje?',
        answer: 'Consulte a previsão horária de visibilidade e nuvens baixas acima. Quando as nuvens baixas superam 55% ou a visibilidade desce abaixo de 5 km aos 1 150 m, o nevoeiro místico é provável.',
      },
      {
        question: 'Existe uma webcam em direto dentro da Floresta do Fanal?',
        answer: 'Não há webcam pública fixa no Fanal. Combine a nossa previsão horária Open-Meteo com as webcams próximas do Rabaçal (5,1 km) e do Seixal (3,3 km) antes de subir.',
      },
      {
        question: 'Qual é a melhor hora para apanhar nevoeiro no Fanal?',
        answer: 'O início da manhã e o final da tarde oferecem a maior probabilidade de nevoeiro no planalto do Paul da Serra, sobretudo com ventos alísios de nordeste.',
      },
    ],
    de: [
      {
        question: 'Gibt es heute Nebel im Fanal Wald (Feenwald) auf Madeira?',
        answer: 'Prüfen Sie oben die stündliche Sichtweite und tiefe Bewölkung auf 1.150 m Höhe. Bei über 55 % tiefen Wolken oder unter 5 km Sicht liegt der Lorbeerwald häufig im mystischen Nebel.',
      },
      {
        question: 'Gibt es eine Live-Webcam direkt im Fanal Wald?',
        answer: 'Direkt im Fanal Wald gibt es keine öffentliche Live-Webcam. Nutzen Sie die stündliche Open-Meteo-Nebelprognose sowie die nahen Webcams Rabaçal (5,1 km) und Seixal (3,3 km).',
      },
      {
        question: 'Wann ist die beste Tageszeit für Nebel im Fanal Wald?',
        answer: 'Frühmorgens und am späten Nachmittag ist die Nebelwahrscheinlichkeit auf dem Plateau Paul da Serra am höchsten, besonders bei Nordost-Passatwind.',
      },
    ],
    fr: [
      {
        question: 'Y a-t-il du brouillard dans la forêt de Fanal aujourd’hui ?',
        answer: 'Consultez la prévision horaire de visibilité et de nuages bas ci-dessus à 1 150 m. Au-delà de 55 % de nuages bas ou sous 5 km de visibilité, le brouillard est fréquent.',
      },
      {
        question: 'Existe-t-il une webcam en direct dans la forêt de Fanal ?',
        answer: 'Il n’y a pas de webcam publique fixe à Fanal même. Combinez nos prévisions horaires Open-Meteo avec les webcams voisines de Rabaçal (5,1 km) et Seixal (3,3 km).',
      },
      {
        question: 'Quel est le meilleur moment pour voir la brume à Fanal ?',
        answer: 'Tôt le matin et en fin d’après-midi offrent les meilleures chances de brouillard sur le plateau de Paul da Serra avec les alizés du nord-est.',
      },
    ],
    es: [
      {
        question: '¿Hay niebla en el Bosque de Fanal hoy?',
        answer: 'Consulta la previsión horaria de visibilidad y nubes bajas arriba a 1.150 m. Con más de un 55 % de nubes bajas o menos de 5 km de visibilidad, la niebla es muy probable.',
      },
      {
        question: '¿Hay una webcam en directo dentro del Bosque de Fanal?',
        answer: 'No existe una webcam pública fija en el propio Fanal. Usa nuestra telemetría horaria de Open-Meteo junto a las webcams cercanas de Rabaçal (5,1 km) y Seixal (3,3 km).',
      },
      {
        question: '¿Cuál es la mejor hora para ver niebla en Fanal?',
        answer: 'A primera hora de la mañana y al final de la tarde la probabilidad de niebla en Paul da Serra es más alta con vientos alisios del noreste.',
      },
    ],
    pl: [
      {
        question: 'Czy w lesie Fanal jest dziś mgła?',
        answer: 'Sprawdź powyższą godzinową prognozę widoczności i niskich chmur na 1150 m n.p.m. Gdy niskie chmury przekraczają 55% lub widoczność spada poniżej 5 km, mgła jest bardzo prawdopodobna.',
      },
      {
        question: 'Czy w lesie Fanal jest kamera na żywo?',
        answer: 'Bezpośrednio w lesie Fanal nie ma stałej publicznej kamery. Skorzystaj z godzinowej prognozy Open-Meteo oraz pobliskich kamer Rabaçal (5,1 km) i Seixal (3,3 km).',
      },
      {
        question: 'Kiedy najlepiej jechać do lasu Fanal, żeby trafić na mgłę?',
        answer: 'Największe szanse na mgłę na płaskowyżu Paul da Serra są wczesnym rankiem i późnym popołudniem przy pasatach z północnego wschodu.',
      },
    ],
    uk: [
      {
        question: 'Чи є сьогодні туман у лісі Фанал?',
        answer: 'Перевірте погодинний прогноз видимості й низьких хмар вище на висоті 1 150 м. Коли низька хмарність перевищує 55% або видимість нижча за 5 км, у лавровому лісі ймовірний туман.',
      },
      {
        question: 'Чи є вебкамера безпосередньо в лісі Фанал?',
        answer: 'Прямої публічної камери в самому лісі Фанал немає. Поєднуйте наш погодинний прогноз Open-Meteo із сусідніми камерами Рабасал (5,1 км) і Сейшал (3,3 км).',
      },
      {
        question: 'Коли найкраще їхати у Фанал, щоб застати туман?',
        answer: 'Рано-вранці та пізно вдень імовірність містичного туману на плато Paul da Serra найвища, особливо за північно-східних пасатів.',
      },
    ],
    ru: [
      {
        question: 'Есть ли сегодня туман в лесу Фанал?',
        answer: 'Проверьте почасовой прогноз видимости и облачности на уровне 850 гПа выше. Когда низкая облачность превышает 55% или видимость падает ниже 5 км на высоте 1 150 м, среди древних лавровых деревьев вероятен мистический туман.',
      },
      {
        question: 'Есть ли живая вебкамера прямо в лесу Фанал?',
        answer: 'В самом лесу Фанал нет стационарной публичной вебкамеры. Используйте наш почасовой прогноз тумана от Open-Meteo вместе с ближайшими живыми вебкамерами в Рабасале (5,1 км) и Сейшале (3,3 км) перед поездкой.',
      },
      {
        question: 'В какое время суток лучше всего увидеть туман в лесу Фанал?',
        answer: 'Раннее утро и поздний день дают наибольшую вероятность тумана на плато Paul da Serra, особенно когда северо-восточные пассаты поднимают влажный воздух по северному склону Мадейры.',
      },
    ]
  },
  'cabo-girao-skywalk': {
    en: [
      {
        question: 'Is Cabo Girão Skywalk clear or in clouds right now?',
        answer: 'At 580 m elevation, Cabo Girão usually sits below the mountain cloud layer, though passing coastal clouds can lower visibility. Check the hourly table above and the Câmara de Lobos webcam (1.1 km away).',
      },
      {
        question: 'Do I need tickets for Cabo Girão Skywalk?',
        answer: 'Yes, entry to the glass skywalk platform requires a low-cost official ticket (available online via SIMplifica Madeira or at the entrance kiosk). Use the official Tickets button above.',
      },
      {
        question: 'What is the best time to visit Cabo Girão Skywalk?',
        answer: 'Early morning before tour buses arrive (08:30–10:00) or late afternoon offers lighter crowds and clearer views over Funchal and the terraced Fajãs do Cabo Girão below.',
      },
    ],
    pt: [
      {
        question: 'O Miradouro do Cabo Girão está limpo ou com nuvens agora?',
        answer: 'Aos 580 m de altitude, o Cabo Girão fica muitas vezes abaixo das nuvens de montanha, mas nuvens costeiras podem reduzir a visibilidade. Veja a tabela acima e a webcam de Câmara de Lobos (1,1 km).',
      },
      {
        question: 'É preciso bilhete para o Cabo Girão Skywalk?',
        answer: 'Sim, o acesso à plataforma de vidro tem bilhete oficial disponível no portal SIMplifica Madeira ou no local. Pode abrir o link direto no botão Bilhetes acima.',
      },
      {
        question: 'Qual a melhor hora para visitar o Cabo Girão?',
        answer: 'De manhã cedo antes dos autocarros turísticos ou ao final da tarde há menos movimento e melhor luz sobre o Funchal e as Fajãs do Cabo Girão.',
      },
    ],
    de: [
      {
        question: 'Ist der Cabo Girão Skywalk heute frei oder in Wolken?',
        answer: 'Auf 580 m liegt Cabo Girão meist unter der Bergwolkendecke, dennoch können Küstenwolken die Sicht trüben. Prüfen Sie die Tabelle oben und die Webcam Câmara de Lobos (1,1 km).',
      },
      {
        question: 'Braucht man Tickets für den Cabo Girão Skywalk?',
        answer: 'Ja, für die gläserne Aussichtsplattform ist ein günstiges offizielles Ticket (online über SIMplifica oder vor Ort) erforderlich.',
      },
      {
        question: 'Wann ist die beste Besuchszeit für Cabo Girão?',
        answer: 'Frühmorgens vor den Ausflugsbussen oder am späten Nachmittag ist es ruhiger und die Sicht Richtung Funchal oft besonders klar.',
      },
    ],
    fr: [
      {
        question: 'Le Cabo Girão Skywalk est-il dégagé ou dans les nuages ?',
        answer: 'À 580 m d’altitude, le Cabo Girão reste souvent sous les nuages de montagne. Vérifiez le tableau horaire ci-dessus et la webcam proche de Câmara de Lobos (1,1 km).',
      },
      {
        question: 'Faut-il un billet pour le Cabo Girão Skywalk ?',
        answer: 'Oui, l’accès à la plateforme en verre nécessite un billet officiel (en ligne via SIMplifica Madeira ou sur place).',
      },
      {
        question: 'Quel est le meilleur moment pour visiter le Cabo Girão ?',
        answer: 'Tôt le matin avant les bus touristiques ou en fin d’après-midi pour éviter la foule et profiter de la vue sur Funchal.',
      },
    ],
    es: [
      {
        question: '¿Está despejado el Cabo Girão Skywalk ahora mismo?',
        answer: 'A 580 m de altura suele quedar bajo la capa de nubes de montaña, pero conviene revisar la tabla horaria de arriba y la webcam cercana de Câmara de Lobos (1,1 km).',
      },
      {
        question: '¿Se necesitan entradas para el Cabo Girão Skywalk?',
        answer: 'Sí, el acceso a la pasarela de cristal requiere una entrada oficial económica disponible online en SIMplifica Madeira o en taquilla.',
      },
      {
        question: '¿Cuál es la mejor hora para visitar Cabo Girão?',
        answer: 'A primera hora de la mañana antes de los autobuses turísticos o al atardecer hay menos gente y mejor luz sobre Funchal.',
      },
    ],
    pl: [
      {
        question: 'Czy na Cabo Girão Skywalk jest dziś dobra widoczność?',
        answer: 'Na wysokości 580 m Cabo Girão zwykle znajduje się poniżej chmur górskich. Sprawdź powyższą tabelę godzinową oraz kamerę w Câmara de Lobos (1,1 km stąd).',
      },
      {
        question: 'Czy na Cabo Girão Skywalk potrzebny jest bilet?',
        answer: 'Tak, wstęp na szklany taras wymaga oficjalnego biletu dostępnego online w systemie SIMplifica Madeira lub przy wejściu.',
      },
      {
        question: 'Kiedy najlepiej odwiedzić Cabo Girão Skywalk?',
        answer: 'Wcześnie rano przed przyjazdem autokarów lub późnym popołudniem, gdy ruch jest mniejszy, a widoki na Funchal wyraźniejsze.',
      },
    ],
    uk: [
      {
        question: 'Чи чистий огляд на Кабу-Жіран Skywalk зараз?',
        answer: 'На висоті 580 м Кабу-Жіран зазвичай нижче гірської хмарності, але прибережні хмари можуть знижувати видимість. Перевірте погодинну таблицю вище й камеру Камара-де-Лобуш (1,1 км).',
      },
      {
        question: 'Чи потрібні квитки на скляну платформу Кабу-Жіран?',
        answer: 'Так, для входу на платформу потрібен недорогий офіційний квиток (онлайн через SIMplifica Madeira або на місці). Посилання є на кнопці «Квитки» вище.',
      },
      {
        question: 'Коли найкраще відвідати Кабу-Жіран Skywalk?',
        answer: 'Рано-вранці до прибуття екскурсійних автобусів або ближче до вечора — менше людей і краще світло над Фуншалом.',
      },
    ],
    ru: [
      {
        question: 'Открыт ли обзор на Кабу-Жиран Skywalk прямо сейчас?',
        answer: 'На высоте 580 м Кабу-Жиран обычно находится ниже горного слоя облаков, однако проходящие прибрежные облака могут снижать видимость. Проверьте почасовую таблицу выше и вебкамеру Камара-де-Лобуш (в 1,1 км).',
      },
      {
        question: 'Нужны ли билеты на Кабу-Жиран Skywalk?',
        answer: 'Да, для выхода на стеклянную смотровую платформу требуется недорогой официальный билет (доступен онлайн через SIMplifica Madeira или в киоске на входе). Воспользуйтесь официальной кнопкой «Билеты» выше.',
      },
      {
        question: 'Когда лучше всего посетить Кабу-Жиран Skywalk?',
        answer: 'Раннее утро до прибытия туристических автобусов (08:30–10:00) или поздний день предлагают меньше людей и более ясные виды на Фуншал и террасы Fajãs do Cabo Girão внизу.',
      },
    ]
  },
  'ponta-de-sao-lourenco': {
    en: [
      {
        question: 'How windy is Ponta de São Lourenço (PR8) today?',
        answer: 'Ponta de São Lourenço is Madeira’s most wind-exposed peninsula with almost no trees. Check the hourly wind speed above — gusts above 30–35 km/h feel noticeably stronger on the narrow ridge.',
      },
      {
        question: 'Do I need a SIMplifica booking to hike PR8 Ponta de São Lourenço?',
        answer: 'Yes. Non-resident hikers must book an official entry fee and 30-minute time slot on SIMplifica Madeira before starting PR8.',
      },
      {
        question: 'Is Ponta de São Lourenço sunny when the rest of Madeira is cloudy?',
        answer: 'Often yes. The eastern peninsula is Madeira’s driest microclimate and frequently stays bright when the north coast or central peaks are in fog.',
      },
    ],
    pt: [
      {
        question: 'Como está o vento na Ponta de São Lourenço (PR8) hoje?',
        answer: 'A península leste é muito exposta ao vento e quase sem sombra. Consulte a velocidade horária acima — acima de 30–35 km/h o vento sente-se forte nas cristas.',
      },
      {
        question: 'É preciso reserva SIMplifica para o PR8 Ponta de São Lourenço?',
        answer: 'Sim. Não residentes devem reservar a taxa e o horário de 30 minutos no portal SIMplifica antes de iniciar o trilho PR8.',
      },
      {
        question: 'Costuma estar sol na Ponta de São Lourenço quando o norte está nublado?',
        answer: 'Muitas vezes sim — é o microclima mais seco da Madeira e fica frequentemente limpo mesmo com nevoeiro nas montanhas.',
      },
    ],
    de: [
      {
        question: 'Wie windig ist es heute auf der Ponta de São Lourenço (PR8)?',
        answer: 'Die Osthalbinsel ist sehr windexponiert und schattenlos. Prüfen Sie die stündlichen Windwerte oben — ab 30–35 km/h wirkt der Wind auf dem schmalen Grat deutlich stärker.',
      },
      {
        question: 'Braucht man eine SIMplifica-Buchung für PR8 Ponta de São Lourenço?',
        answer: 'Ja, Nicht-Residenten müssen vor dem Start ein 30-Minuten-Zeitfenster über SIMplifica Madeira reservieren.',
      },
      {
        question: 'Ist es auf Ponta de São Lourenço oft sonnig, wenn der Norden bewölkt ist?',
        answer: 'Ja, die Ostspitze hat das trockenste Mikroklima der Insel und bleibt oft sonnig, während Berge oder Nordküste in Wolken liegen.',
      },
    ],
    fr: [
      {
        question: 'Y a-t-il beaucoup de vent à Ponta de São Lourenço (PR8) aujourd’hui ?',
        answer: 'Cette péninsule est très exposée au vent et sans ombre. Vérifiez le vent horaire ci-dessus : au-delà de 30–35 km/h, les rafales sont marquées sur la crête.',
      },
      {
        question: 'Faut-il réserver sur SIMplifica pour le PR8 ?',
        answer: 'Oui, les non-résidents doivent réserver un créneau de 30 minutes sur SIMplifica Madeira avant de parcourir le PR8.',
      },
      {
        question: 'Fait-il souvent soleil à Ponta de São Lourenço ?',
        answer: 'Oui, c’est le microclimat le plus sec de Madère, souvent dégagé même lorsque les montagnes ou le nord sont couverts.',
      },
    ],
    es: [
      {
        question: '¿Hace mucho viento en Ponta de São Lourenço (PR8) hoy?',
        answer: 'La península este está muy expuesta al viento y sin sombra. Revisa el viento por horas arriba: por encima de 30–35 km/h se nota con fuerza en la cresta.',
      },
      {
        question: '¿Hay que reservar en SIMplifica para hacer la ruta PR8?',
        answer: 'Sí, los no residentes necesitan reservar tasa y franja de 30 minutos en SIMplifica Madeira antes de iniciar el PR8.',
      },
      {
        question: '¿Suele hacer sol en Ponta de São Lourenço cuando el norte está nublado?',
        answer: 'Con frecuencia sí: es el microclima más seco de Madeira y suele estar despejado incluso con niebla en las cumbres.',
      },
    ],
    pl: [
      {
        question: 'Jak silny wiatr wieje dziś na Ponta de São Lourenço (PR8)?',
        answer: 'Wschodni półwysep jest mocno odsłonięty i pozbawiony cienia. Sprawdź godzinową prędkość wiatru powyżej — powyżej 30–35 km/h podmuchy na grani są mocno odczuwalne.',
      },
      {
        question: 'Czy na szlak PR8 Ponta de São Lourenço trzeba mieć rezerwację SIMplifica?',
        answer: 'Tak, nierezydenci muszą wykupić wstęp i zarezerwować 30-minutowy slot na portalu SIMplifica Madeira.',
      },
      {
        question: 'Czy na Ponta de São Lourenço często świeci słońce, gdy w górach są chmury?',
        answer: 'Tak — to najsuchszy mikroklimat Madery, często słoneczny mimo zachmurzenia na północy lub szczytach.',
      },
    ],
    uk: [
      {
        question: 'Який сьогодні вітер на Понта-де-Сан-Лоренсу (PR8)?',
        answer: 'Східний півострів відкритий вітрам і майже без тіні. Перевірте погодинний вітер вище — понад 30–35 км/год пориви на вузькому хребті відчуваються дуже сильно.',
      },
      {
        question: 'Чи потрібне бронювання SIMplifica для маршруту PR8?',
        answer: 'Так, нерезидентам потрібно заздалегідь забронювати 30-хвилинний слот входу на порталі SIMplifica Madeira.',
      },
      {
        question: 'Чи буває на Понта-де-Сан-Лоренсу сонячно, коли північ у хмарах?',
        answer: 'Часто так — це найсухіший мікроклімат Мадейри, де сонячно навіть тоді, коли північне узбережжя або гори в тумані.',
      },
    ],
    ru: [
      {
        question: 'Сильный ли ветер сегодня на Понта-де-Сан-Лоренсу (PR8)?',
        answer: 'Понта-де-Сан-Лоренсу — самый открытый ветрам полуостров Мадейры, почти без деревьев. Проверьте почасовую скорость ветра выше — порывы свыше 30–35 км/ч на узком хребте ощущаются заметно сильнее.',
      },
      {
        question: 'Нужно ли бронирование в SIMplifica для маршрута PR8 Понта-де-Сан-Лоренсу?',
        answer: 'Да. Нерезидентам необходимо оплатить официальный сбор и забронировать 30-минутный временной слот на портале SIMplifica Madeira перед выходом на маршрут PR8.',
      },
      {
        question: 'Бывает ли на Понта-де-Сан-Лоренсу солнечно, когда остальная Мадейра в облаках?',
        answer: 'Часто да. Восточный полуостров — самый сухой микроклимат Мадейры, и там нередко остаётся ясно, даже когда северное побережье или центральные вершины скрыты в тумане.',
      },
    ]
  },
  'pr6-25-fontes': {
    en: [
      {
        question: 'Is it raining at PR6 Levada das 25 Fontes right now?',
        answer: 'Check the hourly precipitation and low-cloud table above (980 m elevation at Rabaçal) together with the live Rabaçal webcam just 2.1 km away before starting the descent.',
      },
      {
        question: 'Do I need a SIMplifica slot for PR6 Levada das 25 Fontes?',
        answer: 'Yes. PR6 is one of Madeira’s busiest official trails and requires a booked 30-minute entry slot on SIMplifica for non-residents. Check open dates on our Trail Availability page.',
      },
      {
        question: 'Can I combine PR6 25 Fontes with PR6.1 Levada do Risco?',
        answer: 'Yes, both start from the same Rabaçal Forestry House hub. Pack a waterproof layer and grippy shoes because stone steps stay damp even on dry coastal days.',
      },
    ],
    pt: [
      {
        question: 'Está a chover na PR6 Levada das 25 Fontes agora?',
        answer: 'Confirme a tabela horária de chuva e nuvens baixas acima (980 m no Rabaçal) em conjunto com a webcam em direto do Rabaçal a apenas 2,1 km.',
      },
      {
        question: 'É necessária reserva no SIMplifica para a PR6 25 Fontes?',
        answer: 'Sim. A PR6 exige reserva de horário de 30 minutos no SIMplifica para não residentes. Veja as vagas disponíveis na nossa página de Disponibilidade dos Trilhos.',
      },
      {
        question: 'Posso combinar a PR6 25 Fontes com a Levada do Risco (PR6.1)?',
        answer: 'Sim, ambos partem da Casa Florestal do Rabaçal. Leve calçado com boa aderência e impermeável, pois os degraus costumam estar húmidos.',
      },
    ],
    de: [
      {
        question: 'Regnet es gerade auf der PR6 Levada das 25 Fontes?',
        answer: 'Prüfen Sie oben den stündlichen Niederschlag auf 980 m Höhe sowie die Live-Webcam Rabaçal (nur 2,1 km entfernt) vor dem Abstieg.',
      },
      {
        question: 'Braucht man ein SIMplifica-Zeitfenster für PR6 25 Fontes?',
        answer: 'Ja, für Nicht-Residenten ist ein gebuchter 30-Minuten-Slot über SIMplifica Pflicht. Freie Termine sehen Sie auf unserer Seite für Wegverfügbarkeit.',
      },
      {
        question: 'Lässt sich PR6 25 Fontes mit dem Risco-Wasserfall kombinieren?',
        answer: 'Ja, beide Wege starten am Forsthaus Rabaçal. Nehmen Sie griffige Schuhe und eine Regenjacke mit, da die Steinstufen oft feucht sind.',
      },
    ],
    fr: [
      {
        question: 'Pleut-il actuellement sur la PR6 Levada das 25 Fontes ?',
        answer: 'Consultez la pluie horaire ci-dessus (980 m à Rabaçal) ainsi que la webcam en direct de Rabaçal à 2,1 km avant de descendre.',
      },
      {
        question: 'Faut-il un créneau SIMplifica pour la PR6 25 Fontes ?',
        answer: 'Oui, un créneau de 30 minutes réservé sur SIMplifica est obligatoire pour les non-résidents. Vérifiez les disponibilités sur notre page dédiée.',
      },
      {
        question: 'Peut-on combiner 25 Fontes et la cascade de Risco (PR6.1) ?',
        answer: 'Oui, les deux sentiers partent de la maison forestière de Rabaçal. Prévoyez des chaussures adhérentes et un vêtement imperméable.',
      },
    ],
    es: [
      {
        question: '¿Está lloviendo ahora en la PR6 Levada das 25 Fontes?',
        answer: 'Comprueba la lluvia por horas y nubes bajas arriba (980 m en Rabaçal) junto con la webcam en directo de Rabaçal a solo 2,1 km.',
      },
      {
        question: '¿Se necesita plaza en SIMplifica para la PR6 25 Fontes?',
        answer: 'Sí, los no residentes deben reservar franja de 30 minutos en SIMplifica. Consulta las fechas libres en nuestra herramienta de disponibilidad.',
      },
      {
        question: '¿Se puede combinar PR6 25 Fontes con PR6.1 Levada do Risco?',
        answer: 'Sí, ambas salen desde la Casa Forestal de Rabaçal. Lleva calzado con buen agarre e impermeable porque los escalones suelen estar húmedos.',
      },
    ],
    pl: [
      {
        question: 'Czy na PR6 Levada das 25 Fontes pada teraz deszcz?',
        answer: 'Sprawdź godzinowe opady powyżej (980 m n.p.m. w Rabaçal) oraz kamerę na żywo z Rabaçal oddaloną o zaledwie 2,1 km.',
      },
      {
        question: 'Czy na PR6 25 Fontes potrzebna jest rezerwacja SIMplifica?',
        answer: 'Tak, turyści muszą zarezerwować 30-minutowe okno wejścia w SIMplifica. Wolne terminy sprawdzisz w naszym narzędziu dostępności szlaków.',
      },
      {
        question: 'Czy warto połączyć PR6 25 Fontes z wodospadem Risco (PR6.1)?',
        answer: 'Tak, oba szlaki zaczynają się przy leśniczówce Rabaçal. Zabierz buty z dobrą przyczepnością i kurtkę przeciwdeszczową.',
      },
    ],
    uk: [
      {
        question: 'Чи йде зараз дощ на PR6 Леваді 25 Фонтеш?',
        answer: 'Перевірте погодинні опади вище (980 м у Рабасал) разом із живою вебкамерою Рабасал за 2,1 км перед спуском на маршрут.',
      },
      {
        question: 'Чи потрібен слот SIMplifica для PR6 25 Фонтеш?',
        answer: 'Так, PR6 — один із найпопулярніших маршрутів і вимагає бронювання 30-хвилинного слоту в SIMplifica. Вільні дати дивіться на нашій сторінці завантаженості маршрутів.',
      },
      {
        question: 'Чи можна поєднати PR6 25 Фонтеш із водоспадом Risco (PR6.1)?',
        answer: 'Так, обидва маршрути стартують від будиночка лісника Rabaçal. Візьміть трекінгове взуття та дощовик, адже кам’яні сходи часто вологі.',
      },
    ],
    ru: [
      {
        question: 'Идёт ли сейчас дождь на PR6 Леваде 25 Фонтеш?',
        answer: 'Перед началом спуска проверьте почасовую таблицу осадков и низкой облачности выше (высота 980 м в Рабасале) вместе с живой вебкамерой Рабасала всего в 2,1 км.',
      },
      {
        question: 'Нужен ли слот SIMplifica для PR6 Левада даш 25 Фонтеш?',
        answer: 'Да. PR6 — один из самых популярных официальных маршрутов Мадейры, для нерезидентов требуется забронированный 30-минутный слот входа в SIMplifica. Свободные даты смотрите на нашей странице доступности маршрутов.',
      },
      {
        question: 'Можно ли совместить PR6 25 Фонтеш с PR6.1 Левада-ду-Ришку?',
        answer: 'Да, оба маршрута начинаются от лесничества Rabaçal Forestry House. Возьмите непромокаемую куртку и обувь с хорошим сцеплением, так как каменные ступени остаются влажными даже в сухие дни на побережье.',
      },
    ]
  },
  'pr9-levada-do-caldeirao-verde': {
    en: [
      {
        question: 'What is the weather like on PR9 Levada do Caldeirão Verde today?',
        answer: 'PR9 runs through humid north-slope Laurissilva forest around 900 m altitude, where showers and mist occur even when Funchal is sunny. Check hourly rain above plus the Santana and Achada do Teixeira cameras.',
      },
      {
        question: 'Do I need a headlamp and SIMplifica booking for PR9?',
        answer: 'Yes to both. PR9 passes through four unlit rock tunnels where a headlamp or torch is essential, and non-residents must reserve a 30-minute SIMplifica entry slot.',
      },
      {
        question: 'How long does the PR9 Caldeirão Verde hike take?',
        answer: 'Plan 3.5 to 4.5 hours for the ~12 km round trip from Parque Florestal das Queimadas to the Caldeirão Verde waterfall and back.',
      },
    ],
    pt: [
      {
        question: 'Como está o tempo na PR9 Levada do Caldeirão Verde hoje?',
        answer: 'A PR9 percorre a floresta Laurissilva a cerca de 900 m na vertente norte, onde há chuva e nevoeiro mesmo com sol no Funchal. Veja a chuva horária acima e as webcams de Santana.',
      },
      {
        question: 'Preciso de lanterna e reserva SIMplifica para a PR9?',
        answer: 'Sim para ambos: o trilho atravessa quatro túneis escuros onde uma lanterna é indispensável, e os não residentes precisam de reserva no SIMplifica.',
      },
      {
        question: 'Quanto tempo demora a PR9 Caldeirão Verde?',
        answer: 'Conte com 3h30 a 4h30 para o percurso de ida e volta (~12 km) desde o Parque Florestal das Queimadas até à lagoa do Caldeirão Verde.',
      },
    ],
    de: [
      {
        question: 'Wie ist das Wetter heute auf der PR9 Levada do Caldeirão Verde?',
        answer: 'PR9 verläuft auf rund 900 m im feuchten Lorbeerwald der Nordseite, wo Schauer und Nebel häufiger sind als in Funchal. Prüfen Sie oben Regen und nahe Santana-Webcams.',
      },
      {
        question: 'Braucht man Stirnlampe und SIMplifica-Buchung für PR9?',
        answer: 'Ja, beides: Der Weg führt durch vier unbeleuchtete Tunnel (Stirnlampe Pflicht), und Nicht-Residenten benötigen ein SIMplifica-Zeitfenster.',
      },
      {
        question: 'Wie lange dauert die Wanderung PR9 Caldeirão Verde?',
        answer: 'Planen Sie 3,5 bis 4,5 Stunden für die rund 12 km hin und zurück ab dem Forstpark Queimadas ein.',
      },
    ],
    fr: [
      {
        question: 'Quel temps fait-il sur la PR9 Levada do Caldeirão Verde aujourd’hui ?',
        answer: 'La PR9 traverse la forêt humide de Laurissilva vers 900 m au nord. Vérifiez la pluie horaire ci-dessus ainsi que les webcams de Santana et d’Achada do Teixeira.',
      },
      {
        question: 'Faut-il une lampe frontale et une réservation SIMplifica pour la PR9 ?',
        answer: 'Oui pour les deux : quatre tunnels non éclairés jalonnent le sentier et les non-résidents doivent réserver un créneau sur SIMplifica.',
      },
      {
        question: 'Combien de temps dure la randonnée PR9 Caldeirão Verde ?',
        answer: 'Comptez 3 h 30 à 4 h 30 aller-retour (~12 km) depuis le parc forestier de Queimadas.',
      },
    ],
    es: [
      {
        question: '¿Qué tiempo hace hoy en la PR9 Levada do Caldeirão Verde?',
        answer: 'La PR9 recorre la laurisilva húmeda a unos 900 m en la cara norte, con más lluvia y niebla que Funchal. Revisa la lluvia por horas arriba y las webcams de Santana.',
      },
      {
        question: '¿Necesito linterna y reserva SIMplifica para el PR9?',
        answer: 'Sí a ambas cosas: la ruta cruza cuatro túneles sin luz y los no residentes deben reservar franja de 30 minutos en SIMplifica.',
      },
      {
        question: '¿Cuánto se tarda en hacer la PR9 Caldeirão Verde?',
        answer: 'Calcula entre 3,5 y 4,5 horas ida y vuelta (~12 km) desde el Parque Forestal das Queimadas.',
      },
    ],
    pl: [
      {
        question: 'Jaka jest dziś pogoda na PR9 Levada do Caldeirão Verde?',
        answer: 'PR9 biegnie na ok. 900 m n.p.m. po wilgotnej północnej stronie wyspy. Sprawdź godzinowe opady powyżej oraz pobliskie kamery w Santanie i Achada do Teixeira.',
      },
      {
        question: 'Czy na PR9 potrzebna jest czołówka i rezerwacja SIMplifica?',
        answer: 'Tak — na trasie są cztery nieoświetlone tunele, a nierezydenci muszą zarezerwować slot w systemie SIMplifica.',
      },
      {
        question: 'Ile czasu zajmuje wędrówka PR9 Caldeirão Verde?',
        answer: 'Zaplanuj 3,5 do 4,5 godziny na ok. 12 km w obie strony z Parku Leśnego Queimadas.',
      },
    ],
    uk: [
      {
        question: 'Яка сьогодні погода на PR9 Леваді Кальдейран-Верде?',
        answer: 'PR9 проходить вологим лавровим лісом на північному схилі (~900 м), де дощ і туман бувають навіть у сонячний день у Фуншалі. Перевірте погодинні опади вище та камери Сантани.',
      },
      {
        question: 'Чи потрібні ліхтарик і бронювання SIMplifica для PR9?',
        answer: 'Так: маршрут проходить через чотири неосвітлені тунелі (потрібен налобний ліхтарик), а нерезидентам необхідний слот у SIMplifica.',
      },
      {
        question: 'Скільки триває похід PR9 Кальдейран-Верде?',
        answer: 'Закладайте 3,5–4,5 години на ~12 км туди й назад від лісового парку Queimadas до водоспаду.',
      },
    ],
    ru: [
      {
        question: 'Какая сегодня погода на PR9 Леваде-ду-Калдейран-Верде?',
        answer: 'Маршрут PR9 проходит по влажному лавровому лесу Laurissilva на северном склоне на высоте около 900 м, где дожди и туман случаются даже тогда, когда в Фуншале солнечно. Проверьте почасовой прогноз осадков выше, а также камеры Сантаны и Ашада-ду-Тейшейра.',
      },
      {
        question: 'Нужны ли налобный фонарик и бронь в SIMplifica для PR9?',
        answer: 'Да, нужно и то и другое. Маршрут PR9 проходит через четыре неосвещённых скальных туннеля, где необходим фонарик, а нерезидентам требуется забронировать 30-минутный слот входа в SIMplifica.',
      },
      {
        question: 'Сколько времени занимает поход PR9 Калдейран-Верде?',
        answer: 'Закладывайте от 3,5 до 4,5 часов на маршрут туда и обратно (~12 км) от лесного парка Parque Florestal das Queimadas до водопада Caldeirão Verde.',
      },
    ]
  },
  'anjos-waterfall': {
    en: [
      {
        question: 'Is Cascata dos Anjos (Anjos Waterfall) open right now?',
        answer: 'The old ER101 coastal road section and waterfall area at Cascata dos Anjos are officially closed for safety reasons due to rockfall risk. Always respect local barriers and municipal notices.',
      },
      {
        question: 'Where is Cascata dos Anjos located in Madeira?',
        answer: 'Cascata dos Anjos is located along the old ER101 coastal road just west of Ponta do Sol on Madeira’s sunny south-west coast, about 25 minutes by car from Funchal.',
      },
      {
        question: 'What can I check nearby instead of entering the closed road?',
        answer: 'Check our live Ponta do Sol webcam (1.5 km away) and hourly microclimate forecast above, or visit Ponta do Sol promenade and nearby Calheta Beach.',
      },
    ],
    pt: [
      {
        question: 'A Cascata dos Anjos na Madeira está aberta ou fechada?',
        answer: 'O troço da antiga estrada ER101 e a zona da Cascata dos Anjos encontram-se oficialmente encerrados por motivos de segurança devido ao risco de queda de pedras. Respeite sempre as barreiras e avisos oficiais.',
      },
      {
        question: 'Onde fica a Cascata dos Anjos na Madeira?',
        answer: 'Fica na antiga estrada costeira ER101 junto à Ponta do Sol, na costa sudoeste da Madeira, a cerca de 25 minutos de carro do Funchal.',
      },
      {
        question: 'O que ver por perto em segurança?',
        answer: 'Consulte a webcam em direto da Ponta do Sol (a 1,5 km) e a previsão horária acima, ou aproveite a frente marítima da Ponta do Sol e a Praia da Calheta.',
      },
    ],
    de: [
      {
        question: 'Ist die Cascata dos Anjos auf Madeira geöffnet oder gesperrt?',
        answer: 'Der Abschnitt der alten Küstenstraße ER101 samt Wasserfallbereich an der Cascata dos Anjos ist aus Sicherheitsgründen wegen Steinschlaggefahr offiziell gesperrt. Bitte beachten Sie die Absperrungen vor Ort.',
      },
      {
        question: 'Wo liegt die Cascata dos Anjos auf Madeira?',
        answer: 'Sie liegt an der alten Küstenstraße ER101 westlich von Ponta do Sol an Madeiras sonniger Südwestküste, rund 25 Fahrminuten von Funchal entfernt.',
      },
      {
        question: 'Welche sicheren Alternativen gibt es in der Nähe?',
        answer: 'Prüfen Sie unsere Live-Webcam Ponta do Sol (1,5 km entfernt) und die Wetterprognose oben oder besuchen Sie die Promenade von Ponta do Sol und den Strand von Calheta.',
      },
    ],
    fr: [
      {
        question: 'La Cascata dos Anjos à Madère est-elle ouverte ou fermée ?',
        answer: 'L’ancienne route côtière ER101 et la zone de la Cascata dos Anjos sont officiellement fermées pour des raisons de sécurité liées aux chutes de pierres. Respectez toujours la signalisation sur place.',
      },
      {
        question: 'Où se trouve la Cascata dos Anjos à Madère ?',
        answer: 'Elle se situe sur l’ancienne route côtière ER101 juste à l’ouest de Ponta do Sol, sur la côte sud-ouest, à environ 25 minutes de Funchal.',
      },
      {
        question: 'Que visiter à proximité en toute sécurité ?',
        answer: 'Consultez la webcam en direct de Ponta do Sol (1,5 km) et les prévisions ci-dessus, ou profitez du front de mer de Ponta do Sol et de la plage de Calheta.',
      },
    ],
    es: [
      {
        question: '¿Está abierta o cerrada la Cascata dos Anjos (Cascada de los Ángeles)?',
        answer: 'El tramo de la antigua carretera ER101 y la zona de la Cascata dos Anjos están oficialmente cerrados por motivos de seguridad debido al riesgo de desprendimientos. Respeta siempre las barreras y avisos oficiales.',
      },
      {
        question: '¿Dónde está la Cascata dos Anjos en Madeira?',
        answer: 'Está situada en la antigua carretera costera ER101 junto a Ponta do Sol, en la costa suroeste de Madeira, a unos 25 minutos en coche de Funchal.',
      },
      {
        question: '¿Qué alternativas seguras hay cerca?',
        answer: 'Puedes revisar la webcam en directo de Ponta do Sol (a 1,5 km) y el tiempo horario arriba, o visitar el paseo marítimo de Ponta do Sol y la Playa de Calheta.',
      },
    ],
    pl: [
      {
        question: 'Czy wodospad Cascata dos Anjos na Maderze jest otwarty czy zamknięty?',
        answer: 'Odcinek starej drogi nadbrzeżnej ER101 oraz teren przy Cascata dos Anjos są oficjalnie zamknięte ze względów bezpieczeństwa i ryzyka osuwisk skalnych. Należy przestrzegać lokalnych blokad.',
      },
      {
        question: 'Gdzie znajduje się Cascata dos Anjos na Maderze?',
        answer: 'Wodospad leży przy starej drodze ER101 tuż obok Ponta do Sol na słonecznym południowo-zachodnim wybrzeżu, ok. 25 minut jazdy z Funchal.',
      },
      {
        question: 'Co warto zobaczyć w pobliżu?',
        answer: 'Sprawdź kamerę na żywo w Ponta do Sol (1,5 km stąd) oraz powyższą prognozę lub odwiedź promenadę Ponta do Sol i plażę Calheta.',
      },
    ],
    uk: [
      {
        question: 'Чи відкритий зараз водоспад Cascata dos Anjos на Мадейрі?',
        answer: 'Ділянка старої прибережної дороги ER101 та зона біля водоспаду Cascata dos Anjos офіційно закриті з міркувань безпеки через ризик каменепадів. Завжди дотримуйтесь огороджень і офіційних попереджень.',
      },
      {
        question: 'Де розташований водоспад Cascata dos Anjos?',
        answer: 'Він розташований на старій прибережній дорозі ER101 поруч із Понта-ду-Сол на сонячному південному заході Мадейри, приблизно за 25 хв авто від Фуншала.',
      },
      {
        question: 'Що подивитися поруч замість закритої ділянки?',
        answer: 'Перевірте живу камеру Понта-ду-Сол (1,5 км) і погодинний прогноз вище або завітайте на набережну Понта-ду-Сол і пляж Кальєта.',
      },
    ],
    ru: [
      {
        question: 'Открыт ли водопад Cascata dos Anjos прямо сейчас?',
        answer: 'Участок старой прибрежной дороги ER101 и зона водопада Cascata dos Anjos официально закрыты из соображений безопасности из-за риска камнепадов. Всегда соблюдайте местные ограждения и муниципальные предупреждения.',
      },
      {
        question: 'Где находится водопад Cascata dos Anjos на Мадейре?',
        answer: 'Cascata dos Anjos расположен вдоль старой прибрежной дороги ER101 сразу к западу от Понта-ду-Сол на солнечном юго-западном побережье Мадейры, примерно в 25 минутах езды от Фуншала.',
      },
      {
        question: 'Что можно посмотреть рядом вместо закрытой дороги?',
        answer: 'Проверьте нашу живую вебкамеру Понта-ду-Сол (в 1,5 км) и почасовой прогноз микроклимата выше или посетите набережную Понта-ду-Сол и соседний пляж Кальета.',
      },
    ]
  },
};
