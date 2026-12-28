// Copy for the "Nos offres et réservations" section, in French and English.
import type { Lang } from "./translations";
import type { LineId, Meal, Service } from "@/lib/offers";

type ServiceCopy = {
  name: string;
  short: string;
  desc: string;
  prices: { label: string; price: string }[];
  notes: string[];
};

export type OffersCopy = {
  nav: string;
  eyebrow: string;
  title: string;
  lead: string;
  badge: string;
  choose: string;
  selected: string;
  services: Record<Service, ServiceCopy>;
  menuTitle: string;
  menuLead: string;
  menuOfDay: string;
  days: string[];
  mealNames: Record<Meal, string>;
  breakfastDish: string;
  formTitle: string;
  formLead: string;
  serviceLabel: string;
  optionsLabel: string;
  optStayLunch: string;
  optStayDinner: string;
  optStayBbq: string;
  optBbqBreakfast: string;
  optBbqMeals: string;
  perPerson: string;
  perDay: string;
  arrival: string;
  departure: string;
  date: string;
  guests: string;
  guestsFewer: string;
  guestsMore: string;
  guestsNote: string;
  roomPref: string;
  roomAny: string;
  name: string;
  phone: string;
  notes: string;
  notesPlaceholder: string;
  restaurantReminder: string;
  summaryTitle: string;
  totalLabel: string;
  totalNote: string;
  onRequest: string;
  plusOnRequest: string;
  nights: (n: number) => string;
  lines: Record<LineId, string>;
  submit: string;
  errors: {
    name: string;
    phone: string;
    dates: string;
    order: string;
    date: string;
    past: string;
    meal: string;
  };
  msg: {
    hello: string;
    intro: string;
    service: string;
    arrival: string;
    departure: string;
    nights: string;
    date: string;
    menu: string;
    guests: string;
    room: string;
    options: string;
    none: string;
    total: string;
    totalSuffix: string;
    name: string;
    phone: string;
    notes: string;
    thanks: string;
  };
};

const fr: OffersCopy = {
  nav: "Nos offres et réservations",
  eyebrow: "Offres",
  title: "Nos offres et réservations",
  lead: "Une nuit au jardin, une table marocaine ou une journée barbecue : choisissez votre moment, nous le préparons pour vous.",
  badge: "Sur réservation uniquement — Réservation préalable obligatoire via WhatsApp.",
  choose: "Choisir",
  selected: "Sélectionné",
  services: {
    stay: {
      name: "Hébergement",
      short: "Nuitée avec petit-déjeuner",
      desc: "Profitez d'un séjour dans un cadre agréable.",
      prices: [
        { label: "1 personne", price: "600 DH / nuit" },
        { label: "2 personnes", price: "900 DH / nuit" },
      ],
      notes: ["Petit-déjeuner inclus"],
    },
    restaurant: {
      name: "Restaurant",
      short: "Restauration",
      desc: "Un moment gourmand dans un cadre agréable.",
      prices: [
        { label: "Petit Déjeuner Marocain Complet", price: "100 DH / personne" },
        { label: "Déjeuner (Salade • Plat principal • Dessert)", price: "150 DH / personne" },
        { label: "Dîner (Entrée • Plat principal • Dessert)", price: "150 DH / personne" },
      ],
      notes: [],
    },
    bbq: {
      name: "Espace BBQ",
      short: "Journée barbecue",
      desc: "Profitez d'une journée barbecue en famille ou entre amis.",
      prices: [
        { label: "Tarif", price: "800 DH / journée" },
        { label: "Horaires", price: "De 10h à 18h" },
      ],
      notes: ["Espace privé et barbecue inclus", "Vous apportez vos provisions !"],
    },
  },
  menuTitle: "Menu de la semaine",
  menuLead: "Un menu différent chaque jour, préparé maison.",
  menuOfDay: "Menu du",
  days: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"],
  mealNames: { breakfast: "Petit déjeuner", lunch: "Déjeuner", dinner: "Dîner" },
  breakfastDish: "Petit Déjeuner Marocain Complet",
  formTitle: "Votre réservation",
  formLead: "Remplissez le formulaire, nous confirmons par WhatsApp.",
  serviceLabel: "Service choisi",
  optionsLabel: "Options supplémentaires",
  optStayLunch: "Ajouter un déjeuner",
  optStayDinner: "Ajouter un dîner",
  optStayBbq: "Accès Espace BBQ",
  optBbqBreakfast: "Petit Déjeuner Marocain Complet",
  optBbqMeals: "Repas sur demande",
  perPerson: "DH / pers.",
  perDay: "DH / journée",
  arrival: "Date d'arrivée",
  departure: "Date de départ",
  date: "Date souhaitée",
  guests: "Nombre de personnes",
  guestsFewer: "Une personne de moins",
  guestsMore: "Une personne de plus",
  guestsNote: "À partir de 3 personnes, le tarif de l'hébergement est confirmé sur WhatsApp.",
  roomPref: "Chambre souhaitée (optionnel)",
  roomAny: "Sans préférence",
  name: "Nom complet",
  phone: "Numéro de téléphone",
  notes: "Remarques / demandes particulières (optionnel)",
  notesPlaceholder: "Allergies, heure d'arrivée, occasion spéciale…",
  restaurantReminder:
    "Rappel : le restaurant est accessible sur réservation uniquement. Merci de réserver à l'avance via WhatsApp.",
  summaryTitle: "Votre sélection",
  totalLabel: "Total estimé",
  totalNote: "Estimation — Confirmation finale sur WhatsApp",
  onRequest: "Sur demande",
  plusOnRequest: "+ tarif sur demande",
  nights: (n) => (n > 1 ? `${n} nuits` : `${n} nuit`),
  lines: {
    stay: "Hébergement",
    breakfast: "Petit déjeuner",
    lunch: "Déjeuner",
    dinner: "Dîner",
    bbq: "Espace BBQ",
    mealsOnRequest: "Repas sur demande",
  },
  submit: "Réserver sur WhatsApp",
  errors: {
    name: "Merci d'indiquer votre nom complet.",
    phone: "Merci d'indiquer un numéro de téléphone valide.",
    dates: "Merci de choisir vos dates d'arrivée et de départ.",
    order: "La date de départ doit être après la date d'arrivée.",
    date: "Merci de choisir la date souhaitée.",
    past: "La date choisie est déjà passée.",
    meal: "Merci de choisir au moins une formule : petit déjeuner, déjeuner ou dîner.",
  },
  msg: {
    hello: "Bonjour Bougainvilla Guesthouse,",
    intro: "Je souhaite faire une réservation :",
    service: "Service",
    arrival: "Arrivée",
    departure: "Départ",
    nights: "Nuits",
    date: "Date",
    menu: "Menu du jour",
    guests: "Personnes",
    room: "Chambre souhaitée",
    options: "Options",
    none: "Aucune",
    total: "Estimation",
    totalSuffix: "(confirmation finale sur WhatsApp)",
    name: "Nom",
    phone: "Téléphone",
    notes: "Remarques",
    thanks: "Merci de me confirmer la disponibilité.",
  },
};

const en: OffersCopy = {
  nav: "Offers & Booking",
  eyebrow: "Offers",
  title: "Our Offers & Reservations",
  lead: "A night in the garden, a Moroccan table or a barbecue day: pick your moment and we get it ready for you.",
  badge: "By reservation only — Advance booking required via WhatsApp.",
  choose: "Select",
  selected: "Selected",
  services: {
    stay: {
      name: "Accommodation",
      short: "Night with breakfast",
      desc: "Enjoy a stay in a pleasant setting.",
      prices: [
        { label: "1 person", price: "600 DH / night" },
        { label: "2 people", price: "900 DH / night" },
      ],
      notes: ["Breakfast included"],
    },
    restaurant: {
      name: "Restaurant",
      short: "Dining",
      desc: "A delicious moment in a pleasant setting.",
      prices: [
        { label: "Full Moroccan Breakfast", price: "100 DH / person" },
        { label: "Lunch (Salad • Main course • Dessert)", price: "150 DH / person" },
        { label: "Dinner (Starter • Main course • Dessert)", price: "150 DH / person" },
      ],
      notes: [],
    },
    bbq: {
      name: "BBQ Area",
      short: "Barbecue day",
      desc: "Enjoy a barbecue day with family or friends.",
      prices: [
        { label: "Rate", price: "800 DH / day" },
        { label: "Hours", price: "10am to 6pm" },
      ],
      notes: ["Private area and barbecue included", "You bring your own food!"],
    },
  },
  menuTitle: "Weekly Menu",
  menuLead: "A different home-cooked menu every day.",
  menuOfDay: "Menu for",
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  mealNames: { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" },
  breakfastDish: "Full Moroccan Breakfast",
  formTitle: "Your reservation",
  formLead: "Fill in the form and we confirm by WhatsApp.",
  serviceLabel: "Selected service",
  optionsLabel: "Extra options",
  optStayLunch: "Add a lunch",
  optStayDinner: "Add a dinner",
  optStayBbq: "BBQ Area access",
  optBbqBreakfast: "Full Moroccan Breakfast",
  optBbqMeals: "Meals on request",
  perPerson: "DH / person",
  perDay: "DH / day",
  arrival: "Check-in date",
  departure: "Check-out date",
  date: "Preferred date",
  guests: "Number of guests",
  guestsFewer: "One guest fewer",
  guestsMore: "One more guest",
  guestsNote: "For 3 or more guests, the accommodation rate is confirmed on WhatsApp.",
  roomPref: "Room preference (optional)",
  roomAny: "No preference",
  name: "Full name",
  phone: "Phone number",
  notes: "Notes / special requests (optional)",
  notesPlaceholder: "Allergies, arrival time, special occasion…",
  restaurantReminder:
    "Reminder: the restaurant is open by reservation only. Please book in advance via WhatsApp.",
  summaryTitle: "Your selection",
  totalLabel: "Estimated total",
  totalNote: "Estimate — Final confirmation on WhatsApp",
  onRequest: "On request",
  plusOnRequest: "+ rate on request",
  nights: (n) => (n > 1 ? `${n} nights` : `${n} night`),
  lines: {
    stay: "Accommodation",
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    bbq: "BBQ Area",
    mealsOnRequest: "Meals on request",
  },
  submit: "Book via WhatsApp",
  errors: {
    name: "Please enter your full name.",
    phone: "Please enter a valid phone number.",
    dates: "Please choose your check-in and check-out dates.",
    order: "Check-out must be after check-in.",
    date: "Please choose your preferred date.",
    past: "The chosen date is in the past.",
    meal: "Please choose at least one option: breakfast, lunch or dinner.",
  },
  msg: {
    hello: "Hello Bougainvilla Guesthouse,",
    intro: "I'd like to make a reservation:",
    service: "Service",
    arrival: "Check-in",
    departure: "Check-out",
    nights: "Nights",
    date: "Date",
    menu: "Menu of the day",
    guests: "Guests",
    room: "Room preference",
    options: "Options",
    none: "None",
    total: "Estimate",
    totalSuffix: "(final confirmation on WhatsApp)",
    name: "Name",
    phone: "Phone",
    notes: "Notes",
    thanks: "Please confirm availability. Thank you!",
  },
};

export const OFFERS_COPY: Record<Lang, OffersCopy> = { fr, en };

type DayMenu = { lunch: string[]; dinner: string[] };

// Monday first. Exact dishes supplied by the owner.
export const WEEKLY_MENU: Record<Lang, DayMenu[]> = {
  fr: [
    { lunch: ["Salade", "Tajine de poulet frites", "Dessert"], dinner: ["Soupe", "Émincé de poulet", "Dessert"] },
    { lunch: ["Salade", "Tajine de viande aux oignons", "Dessert"], dinner: ["Soupe", "Brochette de kefta", "Dessert"] },
    { lunch: ["Salade", "Rfissa au poulet", "Dessert"], dinner: ["Soupe", "Brochette de poulet", "Dessert"] },
    { lunch: ["Salade", "Tajine de viande aux légumes", "Dessert"], dinner: ["Soupe", "Pizza au thon", "Dessert"] },
    { lunch: ["Lben", "Couscous", "Dessert"], dinner: ["Soupe", "Lasagnes à la kefta", "Dessert"] },
    { lunch: ["Salade", "Tajine de viande aux pruneaux", "Dessert"], dinner: ["Soupe", "Pâte blanche", "Dessert"] },
    { lunch: ["Salade", "Tajine de poulet aux légumes", "Dessert"], dinner: ["Soupe", "Spaghettis bolognaise", "Dessert"] },
  ],
  en: [
    { lunch: ["Salad", "Chicken tagine with fries", "Dessert"], dinner: ["Soup", "Sliced chicken", "Dessert"] },
    { lunch: ["Salad", "Meat tagine with onions", "Dessert"], dinner: ["Soup", "Kefta skewer", "Dessert"] },
    { lunch: ["Salad", "Chicken rfissa", "Dessert"], dinner: ["Soup", "Chicken skewer", "Dessert"] },
    { lunch: ["Salad", "Meat tagine with vegetables", "Dessert"], dinner: ["Soup", "Tuna pizza", "Dessert"] },
    { lunch: ["Lben", "Couscous", "Dessert"], dinner: ["Soup", "Kefta lasagna", "Dessert"] },
    { lunch: ["Salad", "Meat tagine with prunes", "Dessert"], dinner: ["Soup", "Pasta in white sauce", "Dessert"] },
    { lunch: ["Salad", "Chicken tagine with vegetables", "Dessert"], dinner: ["Soup", "Spaghetti bolognese", "Dessert"] },
  ],
};
