// Tout le contenu du site est ici : pour l'adapter, on ne modifie que ce fichier.
// Sources (relevé du 30/11/2026) : planity.com, booksy.com. À confirmer avec le salon.

export const site = {
  name: "Le Barbiy'O",
  fullName: "Le Barbiy'O",
  url: "https://www.lebarbiyo.fr", // domaine à réserver
  booking: "https://www.planity.com/le-barbiyo-94400-vitry-sur-seine",
  phone: "", // non public au 30/11/2026 : à ajouter
  phoneHref: "",
  address: "139 avenue Rouget de Lisle",
  city: "94400 Vitry-sur-Seine",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=139+avenue+Rouget+de+Lisle+94400+Vitry-sur-Seine",
  description:
    "Barbier et coiffeur homme à Vitry-sur-Seine, 139 avenue Rouget de Lisle. Dégradés, barbe au rasoir, coupe enfant. Ouvert 7j/7, réservation en ligne.",
};

export const nav = [
  { href: "/#tarifs", label: "Tarifs" },
  { href: "/#savoir-faire", label: "Savoir-faire" },
  { href: "/#equipe", label: "L'équipe" },
  { href: "/#infos", label: "Infos" },
];

export const marquee = ["Dégradé", "Barbe au rasoir", "Coupe ciseaux", "Contours", "Coupe enfant", "Défrisage", "Soins", "7j/7"];

export const about =
  "Ici, pas de coupe à la chaîne. On écoute ce que vous voulez, on regarde votre implantation, et on travaille au millimètre, à la tondeuse, aux ciseaux et au rasoir. Une ambiance haute en couleur, de la bonne musique, et vous ressortez frais.";

export type Price = { title: string; detail: string; price: string; perks: string[]; featured?: boolean };

export const prices: Price[] = [
  { title: "Coupe homme", detail: "Dégradé, ciseaux ou tondeuse", price: "15", perks: ["Shampoing et coiffage", "Contours nets", "Conseils d'entretien"] },
  { title: "Coupe + barbe", detail: "La formule complète", price: "20", perks: ["Coupe au choix", "Barbe taillée au rasoir", "Serviette chaude"], featured: true },
  { title: "Barbe", detail: "Taille et contours", price: "10", perks: ["Tracé au rasoir", "Soin après-rasage", "Produits pros"] },
];

export const extras = [
  { label: "Coupe enfant", price: "12 €" },
  { label: "Défrisage", price: "dès 10 €" },
  { label: "Soin visage", price: "dès 5 €" },
  { label: "Soin barbe", price: "dès 10 €" },
];

export type Skill = { tag: string; title: string; text: string; hue: number; icon: "clipper" | "razor" | "scissors" | "kid" | "drop" | "jar" };

export const skills: Skill[] = [
  { tag: "01", title: "Le dégradé", text: "Bas, mi-haut ou haut, américain ou à blanc : la transition parfaite, sans marche.", hue: 48, icon: "clipper" },
  { tag: "02", title: "Barbe au rasoir", text: "Tracé net des joues et du cou, serviette chaude et soin après-rasage.", hue: 335, icon: "razor" },
  { tag: "03", title: "Coupe ciseaux", text: "Pour les cheveux plus longs, une coupe travaillée mèche par mèche.", hue: 185, icon: "scissors" },
  { tag: "04", title: "Les petits", text: "Coupe enfant à 12 €, avec patience et dans la bonne humeur.", hue: 265, icon: "kid" },
  { tag: "05", title: "Défrisage et soins", text: "Défrisage, soins visage et barbe pour un rendu propre plus longtemps.", hue: 18, icon: "drop" },
  { tag: "06", title: "Les produits", text: "Cires et huiles Reuzel et Mr Bear Family, aussi en vente au salon.", hue: 150, icon: "jar" },
];

export const stats = [
  { value: 4.9, decimals: 1, suffix: "/5", label: "Note moyenne sur Planity" },
  { value: 300, decimals: 0, suffix: "", label: "Avis clients sur Planity" },
  { value: 7, decimals: 0, suffix: "j/7", label: "Ouvert tous les jours" },
  { value: 15, decimals: 0, suffix: " €", label: "La coupe homme" },
];

export const team = [
  { name: "Sabri", role: "Barbier", hue: 48 },
  { name: "Zak", role: "Barbier", hue: 335 },
  { name: "Obyd", role: "Barbier", hue: 185 },
];

export const hours = [
  { day: "Lundi – dimanche", value: "10h30 – 19h00" },
  { day: "Sans rendez-vous", value: "selon disponibilité" },
];
