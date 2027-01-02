import { brancherTheme, brancherInstallation, enregistrerServiceWorker, afficherVersion, echapperHtml } from "../../shared/base.js";
import { TAILLE, nouvelEtat, avancer, tourner } from "./logique-serpent.js";

brancherTheme(); brancherInstallation(); enregistrerServiceWorker(); afficherVersion();
const $ = (id) => document.getElementById(id);
const ctx = $("plateau").getContext("2d");
let etat = null, role = null, monIndex = 0, minuteur = null;
let peer = null, connexions = [], connexionHote = null, pseudos = [];

$("pseudo").value = localStorage.getItem("pwavre-serpent-pseudo") || "";
function pseudo() {
  const p = $("pseudo").value.trim() || "Joueur";
  localStorage.setItem("pwavre-serpent-pseudo", p);
  return p;
}
function dessiner() {
  const c = 440 / TAILLE;
  ctx.fillStyle = "#111"; ctx.fillRect(0, 0, 440, 440);
  ctx.strokeStyle = "#222";
  for (let i = 1; i < TAILLE; i++) {
    ctx.beginPath(); ctx.moveTo(i * c, 0); ctx.lineTo(i * c, 440); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * c); ctx.lineTo(440, i * c); ctx.stroke();
  }
  if (!etat) return;
  if (etat.pomme) {
    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc((etat.pomme.x + .5) * c, (etat.pomme.y + .5) * c, c * .38, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const serpent of etat.serpents) {
    serpent.corps.forEach((segment, i) => {
      ctx.fillStyle = serpent.couleur;
      ctx.globalAlpha = serpent.vivant ? (i === 0 ? 1 : .75) : .25;
      ctx.fillRect(segment.x * c + 1, segment.y * c + 1, c - 2, c - 2);
    });
    ctx.globalAlpha = 1;
  }
  $("scores").innerHTML = etat.serpents.map((s) =>
    `<span class="${s.vivant ? "" : "mort"}" style="background:${s.couleur}">${echapperHtml(s.nom)} · ${s.score}</span>`).join("");
  if (etat.termine) {
    $("message").textContent = etat.vainqueur
      ? `Partie terminée : ${etat.vainqueur} gagne !`
      : "Partie terminée : aucun survivant.";
  }
}
function diffuser() {
  for (const connexion of connexions) connexion.send({ type: "etat", etat });
}
function boucle() {
  clearInterval(minuteur);
  minuteur = setInterval(() => {
    avancer(etat);
    dessiner(); diffuser();
    if (etat.termine) {
      clearInterval(minuteur);
      if (role === "hote") $("btn-lancer").hidden = false;
    }
  }, 170);
}
function lancer(noms) {
  etat = nouvelEtat(noms);
  $("btn-lancer").hidden = true;
  $("message").textContent = "C'est parti ! Dernier serpent vivant gagne.";
  dessiner(); diffuser(); boucle();
}
function direction(x, y) {
  if (!etat || etat.termine) return;
  if (role === "invite") connexionHote?.send({ type: "direction", x, y });
  else tourner(etat, monIndex, { x, y });
}
document.querySelectorAll("[data-dir]").forEach((b) => {
  const [x, y] = b.dataset.dir.split(",").map(Number);
  b.addEventListener("pointerdown", (e) => { e.preventDefault(); direction(x, y); });
});
document.addEventListener("keydown", (e) => {
  const dirs = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  if (dirs[e.key]) { e.preventDefault(); direction(...dirs[e.key]); }
});
let toucher = null;
$("plateau").addEventListener("pointerdown", (e) => { toucher = [e.clientX, e.clientY]; });
$("plateau").addEventListener("pointerup", (e) => {
  if (!toucher) return;
  const dx = e.clientX - toucher[0], dy = e.clientY - toucher[1];
  toucher = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
  if (Math.abs(dx) > Math.abs(dy)) direction(Math.sign(dx), 0);
  else direction(0, Math.sign(dy));
});

$("btn-solo").addEventListener("click", () => { role = "solo"; monIndex = 0; lancer([pseudo()]); });
$("btn-creer").addEventListener("click", () => {
  const code = Array.from({ length: 6 }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 31)]).join("");
  role = "hote"; monIndex = 0; pseudos = [pseudo()]; connexions = [];
  peer = new Peer(`pwavre-serpent-${code}`);
  peer.on("open", () => {
    $("message").textContent = `Salon créé. Partagez ce code : ${code} — en attente de joueurs (2 à 4).`;
    $("btn-lancer").hidden = false;
  });
  peer.on("connection", (connexion) => {
    if (pseudos.length >= 4) { connexion.on("open", () => connexion.send({ type: "plein" })); return; }
    const index = pseudos.length;
    pseudos.push("…"); connexions.push(connexion);
    connexion.on("data", (donnees) => {
      if (donnees.type === "pseudo") {
        pseudos[index] = String(donnees.pseudo || "Joueur").slice(0, 14);
        connexion.send({ type: "bienvenue", index, joueurs: pseudos });
        $("message").textContent = `Salon ${code} : ${pseudos.join(", ")}. Lancez quand tout le monde est là.`;
      }
      if (donnees.type === "direction" && etat) tourner(etat, index, { x: donnees.x, y: donnees.y });
    });
    connexion.on("close", () => { $("message").textContent = `${pseudos[index]} s'est déconnecté.`; });
  });
  peer.on("error", (e) => { $("message").textContent = `Connexion impossible : ${e.type}. Réessayez.`; });
});
$("btn-lancer").addEventListener("click", () => {
  if (role === "hote") lancer(pseudos);
});
$("btn-rejoindre").addEventListener("click", () => {
  const code = $("code").value.trim().toUpperCase();
  if (code.length !== 6) { $("message").textContent = "Le code fait six caractères."; return; }
  role = "invite";
  peer = new Peer();
  peer.on("open", () => {
    connexionHote = peer.connect(`pwavre-serpent-${code}`, { reliable: true });
    connexionHote.on("open", () => connexionHote.send({ type: "pseudo", pseudo: pseudo() }));
    connexionHote.on("data", (donnees) => {
      if (donnees.type === "bienvenue") {
        monIndex = donnees.index;
        $("message").textContent = `Dans le salon : ${donnees.joueurs.join(", ")}. En attente du lancement par l'hôte.`;
      }
      if (donnees.type === "etat") { etat = donnees.etat; dessiner(); }
      if (donnees.type === "plein") $("message").textContent = "Salon plein : quatre joueurs maximum.";
    });
    connexionHote.on("close", () => { $("message").textContent = "Connexion à l'hôte perdue."; });
  });
  peer.on("error", (e) => {
    $("message").textContent = e.type === "peer-unavailable"
      ? "Salon introuvable : vérifiez le code, l'hôte doit avoir créé le salon."
      : `Connexion impossible : ${e.type}.`;
  });
});
dessiner();
