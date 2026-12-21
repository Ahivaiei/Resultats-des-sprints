// Les deux valeurs viennent du croquis du lundi. Aucun chronomètre.
const lundi = { limite: "17 h 30", minutes: 45 };
document.querySelector("#limite").textContent = lundi.limite;
document.querySelector("#duree").textContent = lundi.minutes + " minutes";
new Phaser.Game({
  type: Phaser.HEADLESS, banner: false, audio: { noAudio: true },
  scene: { create() { this.registry.set("evenement", lundi); } }
});
