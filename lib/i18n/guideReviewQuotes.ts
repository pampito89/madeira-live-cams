import type { Locale } from './config';

/**
 * Real anonymized guest review quotes transcribed faithfully from the 8 Telegram
 * screenshots in /public/images/content-guide/reviews/review-1..8.webp so search
 * engines, screen readers, and AI crawlers can read the authentic guest feedback.
 */
export const GUIDE_REVIEW_QUOTES: Record<Locale, readonly string[]> = {
  uk: [
    '«Було приємно провести час з гарними людьми. Гіду Олександру подяка за організацію чудового і комфортного відпочинку.»',
    '«Усім дякую за компанію! Олександр, щира вдячність за гарну організацію та супровід!»',
    '«Найкращий гід — не забудь, будь ласка, про наші відео, зняті на дрон із лісу!»',
    '«Тероризували гіда з лісом, але він витерпів. Дякую, Саша найкращий! Адаптувався під кожен запит і відповідав на все, що цікавило.»',
    '«Дуже дякую нашому гіду! Щаслива, що погода не зіпсувала настрій — завдяки Олександру, який підлаштовував нам програму як міг.»',
    '«Гід хороший і програма цікава. Дякую за компанію, за тур, за подорожі, емоції та види. Пане Олександре, дуже вдячна!»',
    '«Окрема подяка за програму і твій драйвовий настрій — ти реально найкращий!»',
    '«Дякую всім за класну компанію. Було круто — гід найкращий!»',
  ],
  en: [
    '“It was lovely spending time with great people. Thank you to our guide Alex for organizing such a wonderful, comfortable trip.”',
    '“Thank you everyone for the company! Alex, heartfelt thanks for the great organization and support throughout the trip!”',
    '“The best guide — please don’t forget our drone videos filmed in Fanal Forest!”',
    '“We kept asking for the forest and he handled it all. Alex is the best! He adapted to every request and answered every question we had.”',
    '“Huge thanks to our guide — so happy the weather never spoiled our mood thanks to Alex adjusting the itinerary whenever needed.”',
    '“Great guide and a really engaging itinerary. Thank you for the tour, the views, and the emotions — truly grateful, Alex!”',
    '“Special thanks to Alex for the itinerary and your energetic vibe — you really are the best!”',
    '“Thank you all for great company. It was awesome — the best guide!”',
  ],
  ru: [
    '«Было приятно провести время с хорошими людьми. Гиду Александру спасибо за организацию чудесного и комфортного отдыха.»',
    '«Всем спасибо за компанию! Александр, искренняя благодарность за отличную организацию и сопровождение!»',
    '«Лучший гид — не забудь, пожалуйста, про наши видео с дрона из леса!»',
    '«Мы постоянно просили лес, но он выдержал. Саша — лучший! Подстраивался под каждый запрос и отвечал на всё, что интересовало.»',
    '«Огромное спасибо нашему гиду! Очень рада, что погода не испортила настроение благодаря Александру, который адаптировал программу под нас.»',
    '«Гид отличный и программа интересная. Спасибо за тур, путешествие, эмоции и виды — очень благодарна, Александр!»',
    '«Отдельное спасибо за программу и твой драйвовый настрой — ты реально лучший!»',
    '«Спасибо всем за классную компанию. Было круто — лучший гид!»',
  ],
  pt: [
    '«Foi um prazer passar tempo com ótimas pessoas. Obrigado ao guia Alex pela organização de umas férias maravilhosas e confortáveis.»',
    '«Obrigado a todos pela companhia! Alex, muito obrigado pela excelente organização e acompanhamento!»',
    '«O melhor guia — não te esqueças dos nossos vídeos de drone gravados na floresta!»',
    '«Insistimos muito na floresta e ele teve toda a paciência. O Alex é o melhor! Adaptou-se a cada pedido e respondeu a todas as perguntas.»',
    '«Muito obrigado ao nosso guia — feliz por o tempo nunca ter estragado o ambiente graças ao Alex ajustar sempre o programa.»',
    '«Excelente guia e programa muito interessante. Obrigado pelo tour, pelas paisagens e emoções — muito grata, Alex!»',
    '«Um agradecimento especial ao Alex pelo roteiro e pela energia incrível — és mesmo o melhor!»',
    '«Obrigado a todos pela ótima companhia. Foi fantástico — o melhor guia!»',
  ],
  de: [
    '„Es war wunderbar, Zeit mit tollen Menschen zu verbringen. Vielen Dank an unseren Guide Alex für die perfekte, entspannte Organisation.“',
    '„Danke an alle für die tolle Gesellschaft! Alex, herzlichen Dank für die großartige Organisation und Begleitung!“',
    '„Der beste Guide — vergiss bitte unsere Drohnenvideos aus dem Fanal-Wald nicht!“',
    '„Wir haben ständig nach dem Wald gefragt und er blieb ganz entspannt. Alex ist der Beste! Er ging auf jeden Wunsch ein und beantwortete alle Fragen.“',
    '„Großen Dank an unseren Guide — das Wetter konnte die Stimmung nie trüben, weil Alex das Programm immer flexibel angepasst hat.“',
    '„Ein toller Guide und ein spannendes Programm. Danke für die Tour, die Ausblicke und Eindrücke — sehr dankbar, Alex!“',
    '„Besonderer Dank an Alex für die Route und deine mitreißende Stimmung — du bist wirklich der Beste!“',
    '„Danke an alle für die klasse Gesellschaft. Es war großartig — der beste Guide!“',
  ],
  fr: [
    '« Quel plaisir de partager ce moment avec de belles personnes. Merci à notre guide Alex pour l’organisation d’un séjour merveilleux et confortable. »',
    '« Merci à tous pour la compagnie ! Alex, un grand merci pour l’excellente organisation et l’accompagnement ! »',
    '« Le meilleur guide — n’oublie surtout pas nos vidéos drone filmées dans la forêt ! »',
    '« On n’arrêtait pas de réclamer la forêt et il a assuré. Alex est le meilleur ! Il s’est adapté à chaque demande et a répondu à toutes nos questions. »',
    '« Un immense merci à notre guide : la météo n’a jamais gâché l’ambiance grâce à Alex qui ajustait le programme à merveille. »',
    '« Super guide et programme passionnant. Merci pour le circuit, les panoramas et les émotions — infiniment reconnaissante, Alex ! »',
    '« Merci tout particulier à Alex pour l’itinéraire et ton énergie communicative — tu es vraiment le meilleur ! »',
    '« Merci à tous pour cette belle compagnie. C’était génial — le meilleur guide ! »',
  ],
  es: [
    '«Fue un placer compartir tiempo con gente estupenda. Gracias al guía Alex por organizar un viaje maravilloso y tan cómodo.»',
    '«¡Gracias a todos por la compañía! Alex, mil gracias por la gran organización y el acompañamiento.»',
    '«El mejor guía — ¡por favor no olvides nuestros vídeos con dron grabados en el bosque!»',
    '«Insistimos muchísimo con el bosque y lo llevó genial. ¡Alex es el mejor! Se adaptó a cada petición y respondió a todas nuestras dudas.»',
    '«Muchas gracias a nuestro guía — feliz de que el clima no arruinara nada gracias a que Alex ajustaba el programa en todo momento.»',
    '«Gran guía y programa muy interesante. Gracias por el tour, las vistas y las emociones — ¡muy agradecida, Alex!»',
    '«Agradecimiento especial a Alex por la ruta y tu gran energía — ¡eres realmente el mejor!»',
    '«Gracias a todos por la gran compañía. Estuvo genial — ¡el mejor guía!»',
  ],
  pl: [
    '„Miło było spędzić czas w świetnym towarzystwie. Podziękowania dla przewodnika Alexa za organizację wspaniałego i komfortowego wypoczynku.”',
    '„Dziękuję wszystkim za towarzystwo! Alex, serdeczne podziękowania za świetną organizację i opiekę!”',
    '„Najlepszy przewodnik — pamiętaj proszę o naszych nagraniach z drona z lasu!”',
    '„Męczyliśmy przewodnika o las, ale wytrzymał wszystko. Alex jest najlepszy! Dopasował się do każdej prośby i odpowiadał na każde pytanie.”',
    '„Ogromne podziękowania dla naszego przewodnika — pogoda nie zepsuła nam nastroju dzięki Alexowi, który cały czas dopasowywał program.”',
    '„Świetny przewodnik i ciekawy program. Dziękuję za wycieczkę, widoki i emocje — bardzo wdzięczna, Alex!”',
    '„Szczególne podziękowania dla Alexa za program i świetną energię — jesteś naprawdę najlepszy!”',
    '„Dziękuję wszystkim za świetne towarzystwo. Było super — najlepszy przewodnik!”',
  ],
};
