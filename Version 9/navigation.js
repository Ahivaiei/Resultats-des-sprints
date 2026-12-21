"use strict";
// Le profil et le mode sont transmis dans l'adresse, même en ouvrant le jeu hors ligne.
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const profil = params.get("profil");
const modes = ["voiture","bus","velo","scooter","marche","covoiturage"];
const trouver = selecteur => document.querySelector(selecteur);

function destination(nom, choix, mode) {
  const adresse = new URL(nom + ".html", location.href);
  if (choix) adresse.searchParams.set("profil", choix);
  if (mode) adresse.searchParams.set("mode", mode);
  return adresse.href;
}

if (page === "index") {
  trouver("#jouer").onclick = () => location.href = destination("profil");
}

if (page === "profil") {
  const suite = trouver(".bouton");
  const selection = () => trouver("input[name=profil]:checked");
  function actualiser() {
    suite.disabled = !selection();
    suite.style.opacity = suite.disabled ? ".65" : "1";
  }
  document.addEventListener("change", actualiser);
  window.addEventListener("pageshow", actualiser);
  actualiser();
  suite.onclick = () => location.href = destination("evenement", selection().value);
}

if (page === "evenement") {
  trouver("main a").href = destination("transport", profil);
}

if (page === "transport") {
  const suite = trouver("#continuer");
  const cartes = [...document.querySelectorAll("section button")];
  new Phaser.Game({
    type: Phaser.HEADLESS, audio: {noAudio:true}, banner:false,
    scene: {create() {
      cartes.forEach((carte, i) => {
        carte.querySelector("svg").setAttribute("aria-hidden","true");
        carte.setAttribute("aria-pressed","false");
        carte.onclick = () => {
          this.registry.set("transport", modes[i]);
          cartes.forEach(c => c.setAttribute("aria-pressed", c === carte));
          suite.disabled = false;
        };
      });
      suite.disabled = true;
      suite.onclick = () => location.href = destination("resultat", profil, this.registry.get("transport"));
    }}
  });
}

if (page === "resultat") {
  const mode = params.get("mode");
  if (!modes.includes(mode)) {
    location.replace(destination("transport", profil));
  } else {
    const r = calculer(mode);
    trouver("#reference").textContent = r.nom + " · Référence Papeete – Tahiti Lagoon Resort · " + r.distance + " km";
    trouver("#emission").textContent = r.emission;
    trouver("#cout").textContent = r.cout;
    trouver("#temps").textContent = r.temps;
    trouver("#comparaison").textContent = r.comparaison;
    trouver("#precision").textContent = r.precision;
    trouver("main button").onclick = () => location.href = destination("index");
  }
}
