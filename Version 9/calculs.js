"use strict";
// Charte 04. D01 en km, durées D04–08 en minutes sauf D06 (heures,minutes).
// D10 et D12 en L/100 km, D34 en XPF/L, émissions en g CO₂e/km.
const D01 = 14.6, D04 = 19, D05 = 25, D06 = "3 h 44", D07 = 32, D08 = 56;
const D10 = 10.5, D12 = 3, D13 = 0, D14 = [150, 200], D34 = 175;
const D20 = 170, D23 = 76.3, D25 = 0.17, D27 = 0, D28 = 37.6, D31 = 84.9;
const occupants = 2; // D31, conducteur et passager, partage validé.
const carburant = consommation => D01 * consommation / 100 * D34;
const transports = {
  voiture: ["Voiture thermique", D20, carburant(D10), D04,
    "Carburant du Hilux · Émissions d’une voiture essence moyenne."],
  bus: ["Bus thermique", D28, D14, D07,
    "150 XPF en ligne ou en agence · 200 XPF à bord · Bus plein."],
  velo: ["Vélo simple", D25, 0, D08,
    "Aucun carburant ni billet. Achat et entretien exclus."],
  scooter: ["Scooter thermique", D23, carburant(D12), D05,
    "Carburant du Zip · Émissions d’un scooter de 50 cm³."],
  marche: ["Marche", D27, D13, D06, "Trajet à pied gratuit."],
  covoiturage: ["Covoiturage thermique", D31, carburant(D10) / occupants, D04,
    "Par personne · Carburant du Hilux partagé à deux · Émissions D31."]
};

function calculer(mode) {
  const [nom, facteur, prix, duree, precision] = transports[mode];
  const grammes = valeur => valeur.toLocaleString("fr-FR",{maximumFractionDigits:3}) + " g";
  // Différence calculée avant tout arrondi. Les francs sont arrondis à l’unité.
  const economie = D01 * (D20 - facteur);
  return {
    nom, distance: D01.toLocaleString("fr-FR"),
    emission: grammes(D01 * facteur),
    cout: Array.isArray(prix) ? prix.join(" / ") : String(Math.round(prix)),
    temps: typeof duree === "number" ? duree + " min" : duree,
    comparaison: mode === "voiture" ? "La voiture thermique sert de référence pour comparer les émissions."
      : "Tu as économisé " + grammes(economie) + " de CO₂e par rapport à la voiture thermique !",
    precision
  };
}
