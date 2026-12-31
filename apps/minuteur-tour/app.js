import {
  brancherTheme, brancherInstallation, enregistrerServiceWorker, afficherVersion,
} from "../../shared/base.js";

brancherTheme();
brancherInstallation();
enregistrerServiceWorker();
afficherVersion();

const $ = (id) => document.getElementById(id);
const DUREES = [30, 60, 120, 180, 300, 600];
const CIRCONFERENCE = 2 * Math.PI * 88;

let duree = Number(localStorage.getItem("pwavre-minuteur-duree")) || 60;
let restant = duree;
let enCours = false;
let finPrevue = 0;
let minuteur = null;
let indexJoueur = 0;
let contexteAudio = null;

$("joueurs").value = localStorage.getItem("pwavre-minuteur-joueurs") || "";
$("joueurs").addEventListener("input", () => {
  localStorage.setItem("pwavre-minuteur-joueurs", $("joueurs").value);
  indexJoueur = 0;
  afficher();
});

function joueursRotation() {
  return $("joueurs").value.split("\n").map((n) => n.trim()).filter(Boolean);
}

function formater(secondes) {
  const s = Math.max(0, Math.ceil(secondes));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function afficher() {
  $("temps").textContent = formater(restant);
  const fraction = duree > 0 ? restant / duree : 0;
  const anneau = $("anneau-progres");
  anneau.style.strokeDashoffset = String(CIRCONFERENCE * (1 - fraction));
  anneau.classList.toggle("urgent", enCours && restant <= 10);
  const joueurs = joueursRotation();
  $("joueur-actuel").textContent = joueurs.length
    ? `Au tour de ${joueurs[indexJoueur % joueurs.length]}` : "";
  $("btn-suivant").hidden = joueurs.length === 0;
  document.querySelectorAll("[data-duree]").forEach((b) =>
    b.classList.toggle("actif", Number(b.dataset.duree) === duree));
  $("btn-demarrer").textContent = enCours ? "Pause" : (restant < duree && restant > 0 ? "Reprendre" : "Démarrer");
}

$("durees").innerHTML = DUREES.map((d) =>
  `<button type="button" data-duree="${d}">${d < 60 ? `${d} s` : `${d / 60} min`}</button>`
).join("");
document.querySelectorAll("[data-duree]").forEach((bouton) => {
  bouton.addEventListener("click", () => definirDuree(Number(bouton.dataset.duree)));
});

$("duree-perso").addEventListener("change", () => {
  const valeur = Number($("duree-perso").value);
  if (valeur >= 5) definirDuree(Math.min(3600, valeur));
});

function definirDuree(secondes) {
  duree = secondes;
  localStorage.setItem("pwavre-minuteur-duree", String(duree));
  arreter();
  restant = duree;
  afficher();
}

function sonner() {
  try {
    contexteAudio = contexteAudio || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.25, 0.5].forEach((decalage) => {
      const oscillateur = contexteAudio.createOscillator();
      const gain = contexteAudio.createGain();
      oscillateur.frequency.value = 880;
      gain.gain.setValueAtTime(0.25, contexteAudio.currentTime + decalage);
      gain.gain.exponentialRampToValueAtTime(0.001, contexteAudio.currentTime + decalage + 0.2);
      oscillateur.connect(gain).connect(contexteAudio.destination);
      oscillateur.start(contexteAudio.currentTime + decalage);
      oscillateur.stop(contexteAudio.currentTime + decalage + 0.22);
    });
  } catch { /* son indisponible, la vibration reste */ }
  if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 400]);
}

function tic() {
  restant = Math.max(0, (finPrevue - Date.now()) / 1000);
  if (restant <= 0) {
    arreter();
    sonner();
    const joueurs = joueursRotation();
    if (joueurs.length) indexJoueur = (indexJoueur + 1) % joueurs.length;
    restant = duree;
    afficher();
    return;
  }
  afficher();
}

function arreter() {
  enCours = false;
  if (minuteur) clearInterval(minuteur);
  minuteur = null;
}

$("btn-demarrer").addEventListener("click", () => {
  if (enCours) {
    arreter();
    afficher();
    return;
  }
  if (restant <= 0) restant = duree;
  enCours = true;
  finPrevue = Date.now() + restant * 1000;
  minuteur = setInterval(tic, 100);
  afficher();
});

$("btn-reinitialiser").addEventListener("click", () => {
  arreter();
  restant = duree;
  afficher();
});

$("btn-suivant").addEventListener("click", () => {
  const joueurs = joueursRotation();
  if (!joueurs.length) return;
  indexJoueur = (indexJoueur + 1) % joueurs.length;
  arreter();
  restant = duree;
  afficher();
});

restant = duree;
afficher();
