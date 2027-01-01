import type { Locale } from './config';

export type CarRentalCalendarCopy = {
  legend: string;
  chooseDates: string;
  pickupPrefix: string;
  selectReturn: string;
  daysLabel: string;
  expand: string;
  collapse: string;
  help: string;
  prevMonth: string;
  nextMonth: string;
  weekdays: [string, string, string, string, string, string, string];
  pickupAria: string;
  returnAria: string;
  loading: string;
  clearDates: string;
  notSet: string;
};

export type CarRentalCopy = {
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  ogImageAlt: string;
  breadcrumbHome: string;
  breadcrumbPage: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  carsSectionLabel: string;
  illustrativePhoto: string;
  illustrativeAltPrefix: string;
  featuresAriaPrefix: string;
  perDay: string;
  perDayShort: string;
  fullInsurance: string;
  chooseCta: string;
  chooseAriaPrefix: string;
  photoDisclaimer: string;
  carLocalized: {
    nissan: { color: string; features: string[] };
    mini: { color: string; features: string[] };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    carLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    telegramCta: string;
    whatsappCta: string;
    privacyNote: string;
    openTelegram: string;
    openWhatsapp: string;
  };
  errors: {
    pastDate: string;
    incompletePeriod: string;
    invalidOrder: string;
  };
  message: {
    intro: string;
    carPrefix: string;
    priceLine: (price: number) => string;
    pickupPrefix: string;
    returnPrefix: string;
    notePrefix: string;
    outro: string;
  };
  calendar: CarRentalCalendarCopy;
};

export const carRentalCopy: Record<Locale, CarRentalCopy> = {
  en: {
    navLabel: 'Car Rental',
    seoTitle: 'Car Rental in Madeira — Nissan & MINI | Madeira Live Cams',
    seoDescription: 'Car rental in Madeira: Nissan Qashqai e-Power — 80 €/day, MINI Countryman S ALL4 — 80 €/day. No prepayment.',
    ogImageAlt: 'Illustrative photo of a white Nissan Qashqai e-Power in Madeira',
    breadcrumbHome: 'Home',
    breadcrumbPage: 'Car Rental',
    hero: {
      eyebrow: 'Madeira at your own pace',
      title: 'Car Rental in Madeira',
      subtitle: 'Choose a car and check availability for your dates via Telegram or WhatsApp.',
    },
    carsSectionLabel: 'Cars available for rent',
    illustrativePhoto: 'Illustrative photo',
    illustrativeAltPrefix: 'Illustrative photo:',
    featuresAriaPrefix: 'Specifications of',
    perDay: '/ day',
    perDayShort: '€/day',
    fullInsurance: 'Full insurance included',
    chooseCta: 'Choose',
    chooseAriaPrefix: 'Choose',
    photoDisclaimer: 'Photos show the car models available for rent. Trim level and minor details may vary.',
    carLocalized: {
      nissan: { color: 'White', features: ['SUV', 'Automatic', '2WD', 'Panorama', '455 L', '190 hp', 'Hybrid'] },
      mini: { color: 'Blue', features: ['SUV', 'Automatic', '4x4', 'Panorama', '450 L', '192 hp', 'Petrol'] },
    },
    contact: {
      eyebrow: 'Direct contact',
      title: 'Check available dates',
      subtitle: 'Book with no prepayment — pay by cash or card on pickup. Select your car and dates and message us on Telegram or WhatsApp to confirm availability and pickup details.',
      carLabel: 'Vehicle',
      noteLabel: 'Notes (optional)',
      notePlaceholder: 'For example, preferred pickup location or flight number',
      telegramCta: 'Book via Telegram',
      whatsappCta: 'Book via WhatsApp',
      privacyNote: 'This site does not store form data. The button opens your chosen messenger with a prefilled message that you send yourself. Booking requires confirmation.',
      openTelegram: 'Open Telegram',
      openWhatsapp: 'Open WhatsApp',
    },
    errors: {
      pastDate: 'Please select today or a future date.',
      incompletePeriod: 'Open the calendar and pick a return date, or clear the dates if you are still planning.',
      invalidOrder: 'Return date must be later than pickup date.',
    },
    message: {
      intro: 'Hello! I am interested in renting a car in Madeira.',
      carPrefix: 'Car:',
      priceLine: (price) => `Website rate: ${price} €/day (full insurance included).`,
      pickupPrefix: 'Pickup:',
      returnPrefix: 'Return:',
      notePrefix: 'Notes:',
      outro: 'Could you please confirm availability, pickup location, and full rental terms?',
    },
    calendar: {
      legend: 'Rental period (optional)',
      chooseDates: 'Select dates',
      pickupPrefix: 'Pickup:',
      selectReturn: 'Select return date.',
      daysLabel: 'days',
      expand: 'Open calendar',
      collapse: 'Close calendar',
      help: 'Select the pickup date, then the return date.',
      prevMonth: 'Previous month',
      nextMonth: 'Next month',
      weekdays: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
      pickupAria: 'pickup',
      returnAria: 'return',
      loading: 'Loading calendar…',
      clearDates: 'Clear dates',
      notSet: 'not decided yet',
    },
  },
  uk: {
    navLabel: 'Оренда авто',
    seoTitle: 'Оренда авто на Мадейрі — Nissan та MINI | Madeira Live Cams',
    seoDescription: 'Оренда авто на Мадейрі: Nissan Qashqai e-Power — 80 €/добу, MINI Countryman S ALL4 — 80 €/добу. Без передоплати.',
    ogImageAlt: 'Ілюстративне фото білого Nissan Qashqai e-Power на Мадейрі',
    breadcrumbHome: 'Головна',
    breadcrumbPage: 'Оренда авто',
    hero: {
      eyebrow: 'Мадейра у вашому темпі',
      title: 'Оренда авто на Мадейрі',
      subtitle: 'Оберіть авто та уточніть доступність на ваші дати у Telegram або WhatsApp.',
    },
    carsSectionLabel: 'Авто для оренди',
    illustrativePhoto: 'Ілюстративне фото',
    illustrativeAltPrefix: 'Ілюстративне фото:',
    featuresAriaPrefix: 'Характеристики',
    perDay: '/ добу',
    perDayShort: '€/добу',
    fullInsurance: 'Повне страхування включено',
    chooseCta: 'Обрати',
    chooseAriaPrefix: 'Обрати',
    photoDisclaimer: 'На фото показані моделі авто, доступні для оренди. Комплектація та незначні деталі можуть відрізнятися.',
    carLocalized: {
      nissan: { color: 'Білий', features: ['SUV', 'Автомат', '2WD', 'Панорама', '455 л', '190 к.с.', 'Гібрид'] },
      mini: { color: 'Синій', features: ['SUV', 'Автомат', '4x4', 'Панорама', '450 л', '192 к.с.', 'Бензин'] },
    },
    contact: {
      eyebrow: 'Зв’язок напряму',
      title: 'Запитайте про вільні дати',
      subtitle: 'Бронюйте без передоплати з оплатою готівкою або карткою на місці. Оберіть авто й дати та напишіть у Telegram або WhatsApp — підтвердимо доступність і домовимося про отримання.',
      carLabel: 'Автомобіль',
      noteLabel: 'Побажання (необов’язково)',
      notePlaceholder: 'Наприклад, місце отримання авто',
      telegramCta: 'Забронювати в Telegram',
      whatsappCta: 'Забронювати у WhatsApp',
      privacyNote: 'Сайт не зберігає дані цієї форми. Кнопка відкриває обраний месенджер із підготовленим текстом; повідомлення ви надсилаєте самі. Бронювання потребує підтвердження.',
      openTelegram: 'Відкрити Telegram',
      openWhatsapp: 'Відкрити WhatsApp',
    },
    errors: {
      pastDate: 'Оберіть сьогоднішню або майбутню дату.',
      incompletePeriod: 'Розгорніть календар і оберіть дату повернення або очистіть дати, якщо ще плануєте подорож.',
      invalidOrder: 'Дата повернення має бути пізнішою за дату отримання.',
    },
    message: {
      intro: 'Вітаю! Цікавить оренда авто на Мадейрі.',
      carPrefix: 'Авто:',
      priceLine: (price) => `Ціна на сайті: ${price} €/добу (повне страхування включено).`,
      pickupPrefix: 'Отримання:',
      returnPrefix: 'Повернення:',
      notePrefix: 'Побажання:',
      outro: 'Підкажіть, будь ласка, доступність, місце отримання та повні умови оренди.',
    },
    calendar: {
      legend: 'Період оренди (необов’язково)',
      chooseDates: 'Оберіть дати',
      pickupPrefix: 'Отримання:',
      selectReturn: 'Оберіть повернення.',
      daysLabel: 'діб',
      expand: 'Розгорнути календар',
      collapse: 'Згорнути календар',
      help: 'Оберіть дату отримання, потім дату повернення.',
      prevMonth: 'Попередній місяць',
      nextMonth: 'Наступний місяць',
      weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'],
      pickupAria: 'отримання',
      returnAria: 'повернення',
      loading: 'Завантаження календаря…',
      clearDates: 'Очистити дати',
      notSet: 'ще не визначено',
    },
  },
  pt: {
    navLabel: 'Aluguer de Carros',
    seoTitle: 'Aluguer de Carros na Madeira — Nissan e MINI | Madeira Live Cams',
    seoDescription: 'Aluguer de carros na Madeira: Nissan Qashqai e-Power — 80 €/dia, MINI Countryman S ALL4 — 80 €/dia. Sem pré-pagamento.',
    ogImageAlt: 'Foto ilustrativa de um Nissan Qashqai e-Power branco na Madeira',
    breadcrumbHome: 'Início',
    breadcrumbPage: 'Aluguer de Carros',
    hero: {
      eyebrow: 'A Madeira ao seu ritmo',
      title: 'Aluguer de Carros na Madeira',
      subtitle: 'Escolha o carro e confirme a disponibilidade nas suas datas por Telegram ou WhatsApp.',
    },
    carsSectionLabel: 'Carros para aluguer',
    illustrativePhoto: 'Foto ilustrativa',
    illustrativeAltPrefix: 'Foto ilustrativa:',
    featuresAriaPrefix: 'Especificações de',
    perDay: '/ dia',
    perDayShort: '€/dia',
    fullInsurance: 'Seguro completo incluído',
    chooseCta: 'Escolher',
    chooseAriaPrefix: 'Escolher',
    photoDisclaimer: 'As fotos mostram os modelos disponíveis para aluguer. O equipamento e pequenos detalhes podem variar.',
    carLocalized: {
      nissan: { color: 'Branco', features: ['SUV', 'Automático', '2WD', 'Teto panorâmico', '455 L', '190 cv', 'Híbrido'] },
      mini: { color: 'Azul', features: ['SUV', 'Automático', '4x4', 'Teto panorâmico', '450 L', '192 cv', 'Gasolina'] },
    },
    contact: {
      eyebrow: 'Contacto direto',
      title: 'Consulte datas disponíveis',
      subtitle: 'Reserve sem pré-pagamento e pague em dinheiro ou cartão na entrega. Escolha o carro e as datas e envie mensagem no Telegram ou WhatsApp.',
      carLabel: 'Automóvel',
      noteLabel: 'Observações (opcional)',
      notePlaceholder: 'Por exemplo, local de entrega ou número do voo',
      telegramCta: 'Reservar no Telegram',
      whatsappCta: 'Reservar no WhatsApp',
      privacyNote: 'Este site não guarda os dados do formulário. O botão abre a aplicação escolhida com o texto pronto para enviar. A reserva carece de confirmação.',
      openTelegram: 'Abrir Telegram',
      openWhatsapp: 'Abrir WhatsApp',
    },
    errors: {
      pastDate: 'Escolha a data de hoje ou uma data futura.',
      incompletePeriod: 'Abra o calendário e escolha a data de devolução ou limpe as datas se ainda está a planear.',
      invalidOrder: 'A data de devolução deve ser posterior à data de levantamento.',
    },
    message: {
      intro: 'Olá! Tenho interesse em alugar um carro na Madeira.',
      carPrefix: 'Carro:',
      priceLine: (price) => `Preço no site: ${price} €/dia (seguro completo incluído).`,
      pickupPrefix: 'Levantamento:',
      returnPrefix: 'Devolução:',
      notePrefix: 'Notas:',
      outro: 'Pode confirmar a disponibilidade, local de entrega e condições completas?',
    },
    calendar: {
      legend: 'Período de aluguer (opcional)',
      chooseDates: 'Escolher datas',
      pickupPrefix: 'Levantamento:',
      selectReturn: 'Escolha a devolução.',
      daysLabel: 'dias',
      expand: 'Abrir calendário',
      collapse: 'Fechar calendário',
      help: 'Escolha a data de levantamento e depois a data de devolução.',
      prevMonth: 'Mês anterior',
      nextMonth: 'Mês seguinte',
      weekdays: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
      pickupAria: 'levantamento',
      returnAria: 'devolução',
      loading: 'A carregar calendário…',
      clearDates: 'Limpar datas',
      notSet: 'ainda por definir',
    },
  },
  de: {
    navLabel: 'Mietwagen',
    seoTitle: 'Mietwagen auf Madeira — Nissan & MINI | Madeira Live Cams',
    seoDescription: 'Mietwagen auf Madeira: Nissan Qashqai e-Power — 80 €/Tag, MINI Countryman S ALL4 — 80 €/Tag. Ohne Vorauszahlung.',
    ogImageAlt: 'Symbolfoto eines weißen Nissan Qashqai e-Power auf Madeira',
    breadcrumbHome: 'Startseite',
    breadcrumbPage: 'Mietwagen',
    hero: {
      eyebrow: 'Madeira in deinem Tempo',
      title: 'Mietwagen auf Madeira',
      subtitle: 'Wähle ein Fahrzeug und frage die Verfügbarkeit für deine Daten per Telegram oder WhatsApp an.',
    },
    carsSectionLabel: 'Verfügbare Mietwagen',
    illustrativePhoto: 'Symbolfoto',
    illustrativeAltPrefix: 'Symbolfoto:',
    featuresAriaPrefix: 'Ausstattung',
    perDay: '/ Tag',
    perDayShort: '€/Tag',
    fullInsurance: 'Vollkaskoversicherung inklusive',
    chooseCta: 'Auswählen',
    chooseAriaPrefix: 'Auswählen:',
    photoDisclaimer: 'Die Fotos zeigen die verfügbaren Fahrzeugmodelle. Ausstattung und kleine Details können abweichen.',
    carLocalized: {
      nissan: { color: 'Weiß', features: ['SUV', 'Automatik', '2WD', 'Panorama', '455 L', '190 PS', 'Hybrid'] },
      mini: { color: 'Blau', features: ['SUV', 'Automatik', '4x4', 'Panorama', '450 L', '192 PS', 'Benzin'] },
    },
    contact: {
      eyebrow: 'Direkter Kontakt',
      title: 'Freie Termine anfragen',
      subtitle: 'Buchung ohne Vorauszahlung — Bezahlung bar oder per Karte vor Ort. Wähle Auto und Zeitraum und schreibe uns per Telegram oder WhatsApp.',
      carLabel: 'Fahrzeug',
      noteLabel: 'Wünsche (optional)',
      notePlaceholder: 'Zum Beispiel Abholort oder Flugnummer',
      telegramCta: 'Per Telegram anfragen',
      whatsappCta: 'Per WhatsApp anfragen',
      privacyNote: 'Diese Website speichert keine Formulardaten. Der Button öffnet den gewählten Messenger mit einer vorbereiteten Nachricht. Buchungen bedürfen einer Bestätigung.',
      openTelegram: 'Telegram öffnen',
      openWhatsapp: 'WhatsApp öffnen',
    },
    errors: {
      pastDate: 'Bitte wähle heute oder ein zukünftiges Datum.',
      incompletePeriod: 'Öffne den Kalender und wähle ein Rückgabedatum oder lösche die Daten.',
      invalidOrder: 'Das Rückgabedatum muss nach dem Abholdatum liegen.',
    },
    message: {
      intro: 'Hallo! Ich interessiere mich für einen Mietwagen auf Madeira.',
      carPrefix: 'Fahrzeug:',
      priceLine: (price) => `Website-Preis: ${price} €/Tag (inkl. Vollkaskoversicherung).`,
      pickupPrefix: 'Abholung:',
      returnPrefix: 'Rückgabe:',
      notePrefix: 'Hinweise:',
      outro: 'Könnt ihr bitte Verfügbarkeit, Abholort und genaue Mietbedingungen mitteilen?',
    },
    calendar: {
      legend: 'Mietzeitraum (optional)',
      chooseDates: 'Daten wählen',
      pickupPrefix: 'Abholung:',
      selectReturn: 'Rückgabe wählen.',
      daysLabel: 'Tage',
      expand: 'Kalender öffnen',
      collapse: 'Kalender schließen',
      help: 'Wähle zuerst das Abholdatum, dann das Rückgabedatum.',
      prevMonth: 'Vorheriger Monat',
      nextMonth: 'Nächster Monat',
      weekdays: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
      pickupAria: 'Abholung',
      returnAria: 'Rückgabe',
      loading: 'Kalender wird geladen…',
      clearDates: 'Daten löschen',
      notSet: 'noch offen',
    },
  },
  fr: {
    navLabel: 'Location de Voiture',
    seoTitle: 'Location de voiture à Madère — Nissan & MINI | Madeira Live Cams',
    seoDescription: 'Location de voiture à Madère : Nissan Qashqai e-Power — 80 €/jour, MINI Countryman S ALL4 — 80 €/jour. Sans prépaiement.',
    ogImageAlt: 'Photo illustrative d’un Nissan Qashqai e-Power blanc à Madère',
    breadcrumbHome: 'Accueil',
    breadcrumbPage: 'Location de Voiture',
    hero: {
      eyebrow: 'Madère à votre rythme',
      title: 'Location de voiture à Madère',
      subtitle: 'Choisissez un véhicule et vérifiez sa disponibilité pour vos dates via Telegram ou WhatsApp.',
    },
    carsSectionLabel: 'Véhicules à louer',
    illustrativePhoto: 'Photo illustrative',
    illustrativeAltPrefix: 'Photo illustrative :',
    featuresAriaPrefix: 'Caractéristiques de',
    perDay: '/ jour',
    perDayShort: '€/jour',
    fullInsurance: 'Assurance tous risques incluse',
    chooseCta: 'Choisir',
    chooseAriaPrefix: 'Choisir',
    photoDisclaimer: 'Les photos montrent les modèles disponibles à la location. Les finitions et petits détails peuvent varier.',
    carLocalized: {
      nissan: { color: 'Blanc', features: ['SUV', 'Auto', '2WD', 'Toit pano', '455 L', '190 ch', 'Hybride'] },
      mini: { color: 'Bleu', features: ['SUV', 'Auto', '4x4', 'Toit pano', '450 L', '192 ch', 'Essence'] },
    },
    contact: {
      eyebrow: 'Contact direct',
      title: 'Demander les disponibilités',
      subtitle: 'Réservez sans prépaiement, règlement en espèces ou par carte sur place. Choisissez le véhicule et vos dates, puis écrivez-nous sur Telegram ou WhatsApp.',
      carLabel: 'Véhicule',
      noteLabel: 'Précisions (facultatif)',
      notePlaceholder: 'Par exemple, lieu de prise en charge ou numéro de vol',
      telegramCta: 'Réserver sur Telegram',
      whatsappCta: 'Réserver sur WhatsApp',
      privacyNote: 'Ce site ne stocke aucune donnée de ce formulaire. Le bouton ouvre la messagerie choisie avec un texte prérempli. Toute réservation nécessite confirmation.',
      openTelegram: 'Ouvrir Telegram',
      openWhatsapp: 'Ouvrir WhatsApp',
    },
    errors: {
      pastDate: 'Veuillez choisir aujourd’hui ou une date future.',
      incompletePeriod: 'Ouvrez le calendrier et choisissez une date de retour, ou effacez les dates.',
      invalidOrder: 'La date de retour doit être postérieure à la date de prise en charge.',
    },
    message: {
      intro: 'Bonjour ! Je suis intéressé(e) par une location de voiture à Madère.',
      carPrefix: 'Véhicule :',
      priceLine: (price) => `Tarif sur le site : ${price} €/jour (assurance tous risques incluse).`,
      pickupPrefix: 'Prise en charge :',
      returnPrefix: 'Retour :',
      notePrefix: 'Remarques :',
      outro: 'Pouvez-vous confirmer la disponibilité, le lieu de remise et les conditions complètes ?',
    },
    calendar: {
      legend: 'Période de location (facultatif)',
      chooseDates: 'Choisir les dates',
      pickupPrefix: 'Début :',
      selectReturn: 'Choisissez le retour.',
      daysLabel: 'jours',
      expand: 'Ouvrir le calendrier',
      collapse: 'Fermer le calendrier',
      help: 'Choisissez la date de prise en charge puis la date de retour.',
      prevMonth: 'Mois précédent',
      nextMonth: 'Mois suivant',
      weekdays: ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'],
      pickupAria: 'prise en charge',
      returnAria: 'retour',
      loading: 'Chargement du calendrier…',
      clearDates: 'Effacer les dates',
      notSet: 'pas encore défini',
    },
  },
  es: {
    navLabel: 'Alquiler de Coches',
    seoTitle: 'Alquiler de coches en Madeira — Nissan y MINI | Madeira Live Cams',
    seoDescription: 'Alquiler de coches en Madeira: Nissan Qashqai e-Power — 80 €/día, MINI Countryman S ALL4 — 80 €/día. Sin prepago.',
    ogImageAlt: 'Foto ilustrativa de un Nissan Qashqai e-Power blanco en Madeira',
    breadcrumbHome: 'Inicio',
    breadcrumbPage: 'Alquiler de Coches',
    hero: {
      eyebrow: 'Madeira a tu ritmo',
      title: 'Alquiler de coches en Madeira',
      subtitle: 'Elige un coche y consulta disponibilidad para tus fechas por Telegram o WhatsApp.',
    },
    carsSectionLabel: 'Coches en alquiler',
    illustrativePhoto: 'Foto ilustrativa',
    illustrativeAltPrefix: 'Foto ilustrativa:',
    featuresAriaPrefix: 'Características de',
    perDay: '/ día',
    perDayShort: '€/día',
    fullInsurance: 'Seguro a todo riesgo incluido',
    chooseCta: 'Elegir',
    chooseAriaPrefix: 'Elegir',
    photoDisclaimer: 'Las fotos muestran los modelos disponibles para alquilar. El equipamiento y pequeños detalles pueden variar.',
    carLocalized: {
      nissan: { color: 'Blanco', features: ['SUV', 'Automático', '2WD', 'Techo pano', '455 L', '190 CV', 'Híbrido'] },
      mini: { color: 'Azul', features: ['SUV', 'Automático', '4x4', 'Techo pano', '450 L', '192 CV', 'Gasolina'] },
    },
    contact: {
      eyebrow: 'Contacto directo',
      title: 'Consulta fechas disponibles',
      subtitle: 'Reserva sin prepago y paga en efectivo o con tarjeta al recoger. Elige coche y fechas y escríbenos por Telegram o WhatsApp.',
      carLabel: 'Vehículo',
      noteLabel: 'Comentarios (opcional)',
      notePlaceholder: 'Por ejemplo, lugar de entrega o número de vuelo',
      telegramCta: 'Reservar por Telegram',
      whatsappCta: 'Reservar por WhatsApp',
      privacyNote: 'Este sitio no guarda los datos del formulario. El botón abre la app elegida con el mensaje preparado. La reserva requiere confirmación.',
      openTelegram: 'Abrir Telegram',
      openWhatsapp: 'Abrir WhatsApp',
    },
    errors: {
      pastDate: 'Elige hoy o una fecha futura.',
      incompletePeriod: 'Abre el calendario y elige fecha de devolución o limpia las fechas si aún estás planificando.',
      invalidOrder: 'La fecha de devolución debe ser posterior a la de recogida.',
    },
    message: {
      intro: '¡Hola! Me interesa alquilar un coche en Madeira.',
      carPrefix: 'Coche:',
      priceLine: (price) => `Tarifa web: ${price} €/día (seguro a todo riesgo incluido).`,
      pickupPrefix: 'Recogida:',
      returnPrefix: 'Devolución:',
      notePrefix: 'Notas:',
      outro: '¿Podrías confirmar disponibilidad, lugar de entrega y condiciones completas?',
    },
    calendar: {
      legend: 'Periodo de alquiler (opcional)',
      chooseDates: 'Elegir fechas',
      pickupPrefix: 'Recogida:',
      selectReturn: 'Elige devolución.',
      daysLabel: 'días',
      expand: 'Abrir calendario',
      collapse: 'Cerrar calendario',
      help: 'Elige la fecha de recogida y después la de devolución.',
      prevMonth: 'Mes anterior',
      nextMonth: 'Mes siguiente',
      weekdays: ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'],
      pickupAria: 'recogida',
      returnAria: 'devolución',
      loading: 'Cargando calendario…',
      clearDates: 'Limpiar fechas',
      notSet: 'sin definir aún',
    },
  },
  pl: {
    navLabel: 'Wynajem Aut',
    seoTitle: 'Wynajem aut na Maderze — Nissan i MINI | Madeira Live Cams',
    seoDescription: 'Wynajem aut na Maderze: Nissan Qashqai e-Power — 80 €/dobę, MINI Countryman S ALL4 — 80 €/dobę. Bez przedpłaty.',
    ogImageAlt: 'Zdjęcie poglądowe białego Nissan Qashqai e-Power na Maderze',
    breadcrumbHome: 'Strona główna',
    breadcrumbPage: 'Wynajem Aut',
    hero: {
      eyebrow: 'Madera w Twoim tempie',
      title: 'Wynajem aut na Maderze',
      subtitle: 'Wybierz samochód i zapytaj o dostępność w Twoich terminach na Telegramie lub WhatsAppie.',
    },
    carsSectionLabel: 'Samochody na wynajem',
    illustrativePhoto: 'Zdjęcie poglądowe',
    illustrativeAltPrefix: 'Zdjęcie poglądowe:',
    featuresAriaPrefix: 'Specyfikacja',
    perDay: '/ dobę',
    perDayShort: '€/dobę',
    fullInsurance: 'Pełne ubezpieczenie w cenie',
    chooseCta: 'Wybierz',
    chooseAriaPrefix: 'Wybierz',
    photoDisclaimer: 'Zdjęcia przedstawiają modele dostępne do wynajęcia. Wersja wyposażenia i drobne szczegóły mogą się różnić.',
    carLocalized: {
      nissan: { color: 'Biały', features: ['SUV', 'Automat', '2WD', 'Panorama', '455 L', '190 KM', 'Hybryda'] },
      mini: { color: 'Niebieski', features: ['SUV', 'Automat', '4x4', 'Panorama', '450 L', '192 KM', 'Benzyna'] },
    },
    contact: {
      eyebrow: 'Bezpośredni kontakt',
      title: 'Zapytaj o wolne terminy',
      subtitle: 'Rezerwacja bez przedpłaty — płatność gotówką lub kartą na miejscu. Wybierz auto i daty oraz napisz na Telegramie lub WhatsAppie.',
      carLabel: 'Samochód',
      noteLabel: 'Uwagi (opcjonalnie)',
      notePlaceholder: 'Np. miejsce odbioru lub numer lotu',
      telegramCta: 'Zarezerwuj na Telegramie',
      whatsappCta: 'Zarezerwuj na WhatsAppie',
      privacyNote: 'Strona nie zapisuje danych z formularza. Przycisk otwiera wybrany komunikator z gotową wiadomością. Rezerwacja wymaga potwierdzenia.',
      openTelegram: 'Otwórz Telegram',
      openWhatsapp: 'Otwórz WhatsApp',
    },
    errors: {
      pastDate: 'Wybierz dzisiejszą lub przyszłą datę.',
      incompletePeriod: 'Otwórz kalendarz i wybierz datę zwrotu lub wyczyść daty, jeśli jeszcze planujesz.',
      invalidOrder: 'Data zwrotu musi być późniejsza niż data odbioru.',
    },
    message: {
      intro: 'Cześć! Interesuje mnie wynajem auta na Maderze.',
      carPrefix: 'Auto:',
      priceLine: (price) => `Cena na stronie: ${price} €/dobę (pełne ubezpieczenie w cenie).`,
      pickupPrefix: 'Odbiór:',
      returnPrefix: 'Zwrot:',
      notePrefix: 'Uwagi:',
      outro: 'Proszę o informację o dostępności, miejscu odbioru i pełnych warunkach wynajmu.',
    },
    calendar: {
      legend: 'Okres wynajmu (opcjonalnie)',
      chooseDates: 'Wybierz daty',
      pickupPrefix: 'Odbiór:',
      selectReturn: 'Wybierz zwrot.',
      daysLabel: 'dni',
      expand: 'Rozwiń kalendarz',
      collapse: 'Zwiń kalendarz',
      help: 'Wybierz datę odbioru, a następnie datę zwrotu.',
      prevMonth: 'Poprzedni miesiąc',
      nextMonth: 'Następny miesiąc',
      weekdays: ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'],
      pickupAria: 'odbiór',
      returnAria: 'zwrot',
      loading: 'Ładowanie kalendarza…',
      clearDates: 'Wyczyść daty',
      notSet: 'jeszcze nieustalone',
    },
  },
  ru: {
    navLabel: 'Аренда авто',
    seoTitle: 'Аренда авто на Мадейре — Nissan и MINI | Madeira Live Cams',
    seoDescription: 'Аренда авто на Мадейре: Nissan Qashqai e-Power — 80 €/сутки, MINI Countryman S ALL4 — 80 €/сутки. Без предоплаты.',
    ogImageAlt: 'Иллюстративное фото белого Nissan Qashqai e-Power на Мадейре',
    breadcrumbHome: 'Главная',
    breadcrumbPage: 'Аренда авто',
    hero: {
      eyebrow: 'Мадейра в вашем темпе',
      title: 'Аренда авто на Мадейре',
      subtitle: 'Выберите автомобиль и уточните наличие на ваши даты в Telegram или WhatsApp.',
    },
    carsSectionLabel: 'Автомобили для аренды',
    illustrativePhoto: 'Иллюстративное фото',
    illustrativeAltPrefix: 'Иллюстративное фото:',
    featuresAriaPrefix: 'Характеристики',
    perDay: '/ сутки',
    perDayShort: '€/сутки',
    fullInsurance: 'Полная страховка включена',
    chooseCta: 'Выбрать',
    chooseAriaPrefix: 'Выбрать',
    photoDisclaimer: 'На фото показаны модели автомобилей, доступные для аренды. Комплектация и незначительные детали могут отличаться.',
    carLocalized: {
      nissan: { color: 'Белый', features: ['SUV', 'Автомат', '2WD', 'Панорама', '455 л', '190 л.с.', 'Гибрид'] },
      mini: { color: 'Синий', features: ['SUV', 'Автомат', '4x4', 'Панорама', '450 л', '192 л.с.', 'Бензин'] },
    },
    contact: {
      eyebrow: 'Прямая связь',
      title: 'Уточните свободные даты',
      subtitle: 'Бронируйте без предоплаты — оплата наличными или картой при получении. Выберите авто и даты и напишите нам в Telegram или WhatsApp, чтобы подтвердить доступность и детали выдачи.',
      carLabel: 'Автомобиль',
      noteLabel: 'Пожелания (необязательно)',
      notePlaceholder: 'Например, место получения авто или номер рейса',
      telegramCta: 'Забронировать в Telegram',
      whatsappCta: 'Забронировать в WhatsApp',
      privacyNote: 'Сайт не сохраняет данные этой формы. Кнопка открывает выбранный мессенджер с подготовленным сообщением, которое вы отправляете сами. Бронирование требует подтверждения.',
      openTelegram: 'Открыть Telegram',
      openWhatsapp: 'Открыть WhatsApp',
    },
    errors: {
      pastDate: 'Выберите сегодняшнюю или будущую дату.',
      incompletePeriod: 'Откройте календарь и выберите дату возврата или очистите даты, если ещё планируете поездку.',
      invalidOrder: 'Дата возврата должна быть позже даты получения.',
    },
    message: {
      intro: 'Здравствуйте! Интересует аренда авто на Мадейре.',
      carPrefix: 'Авто:',
      priceLine: (price) => `Цена на сайте: ${price} €/сутки (полная страховка включена).`,
      pickupPrefix: 'Получение:',
      returnPrefix: 'Возврат:',
      notePrefix: 'Пожелания:',
      outro: 'Подскажите, пожалуйста, доступность, место получения и полные условия аренды.',
    },
    calendar: {
      legend: 'Период аренды (необязательно)',
      chooseDates: 'Выберите даты',
      pickupPrefix: 'Получение:',
      selectReturn: 'Выберите дату возврата.',
      daysLabel: 'дн.',
      expand: 'Открыть календарь',
      collapse: 'Скрыть календарь',
      help: 'Выберите дату получения, затем дату возврата.',
      prevMonth: 'Предыдущий месяц',
      nextMonth: 'Следующий месяц',
      weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
      pickupAria: 'получение',
      returnAria: 'возврат',
      loading: 'Загрузка календаря…',
      clearDates: 'Очистить даты',
      notSet: 'пока не определено',
    },
  }
};
