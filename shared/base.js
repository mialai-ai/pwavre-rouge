// Socle commun Pwavre Rouge : thème, installation, service worker, version.
export const VERSION = "0.15.1";

const CLE_THEME = "pwavre-rouge-theme";
const CLE_OLED = "pwavre-rouge-oled";
const EST_DOUBLE_AGENT = typeof location !== "undefined" && location.pathname.includes("/double-agent/");

export function appliquerTheme() {
  const sauvegarde = localStorage.getItem(CLE_THEME);
  const sombre = sauvegarde
    ? sauvegarde === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = sombre ? "dark" : "light";
  const oled = !EST_DOUBLE_AGENT && localStorage.getItem(CLE_OLED) !== "0";
  document.documentElement.dataset.oled = oled ? "1" : "0";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = sombre ? (oled ? "#000000" : "#170d0f") : "#fff8f6";
  const bouton = document.getElementById("btn-theme");
  if (bouton) bouton.textContent = sombre ? "☀" : "☾";
}

export function brancherTheme() {
  appliquerTheme();
  const bouton = document.getElementById("btn-theme");
  if (!bouton) return;
  bouton.addEventListener("click", () => {
    const sombre = document.documentElement.dataset.theme !== "dark";
    localStorage.setItem(CLE_THEME, sombre ? "dark" : "light");
    appliquerTheme();
  });
  brancherMenuPoints(bouton);
}

// Menu trois points : fond noir OLED (sauf Double Agent, fond rouille ag3)
// et thème clair/sombre. Le choix vaut pour toute la bibliothèque.
function brancherMenuPoints(boutonTheme) {
  if (EST_DOUBLE_AGENT || typeof boutonTheme.after !== "function") return;
  const zone = document.createElement("div");
  zone.className = "menu-points";
  zone.innerHTML = `
    <button class="btn-icone" type="button" aria-label="Options d'affichage"
      aria-haspopup="true" aria-expanded="false">⋮</button>
    <div class="panneau" hidden>
      <button type="button" data-action="oled">Fond noir OLED
        <span class="etat"></span></button>
      <button type="button" data-action="theme">Thème sombre
        <span class="etat"></span></button>
      <button type="button" data-action="partager">Partager le lien du jeu</button>
    </div>`;
  boutonTheme.after(zone);
  const bouton = zone.querySelector("button");
  const panneau = zone.querySelector(".panneau");
  const majEtats = () => {
    panneau.querySelector('[data-action="oled"] .etat').textContent =
      document.documentElement.dataset.oled === "1" ? "Oui" : "Non";
    panneau.querySelector('[data-action="theme"] .etat').textContent =
      document.documentElement.dataset.theme === "dark" ? "Oui" : "Non";
  };
  bouton.addEventListener("click", () => {
    panneau.hidden = !panneau.hidden;
    bouton.setAttribute("aria-expanded", String(!panneau.hidden));
    majEtats();
  });
  document.addEventListener("click", (e) => {
    if (!zone.contains(e.target)) panneau.hidden = true;
  });
  panneau.addEventListener("click", (e) => {
    const action = e.target.closest("button")?.dataset.action;
    if (action === "oled") {
      const actif = document.documentElement.dataset.oled === "1";
      localStorage.setItem(CLE_OLED, actif ? "0" : "1");
      if (!actif) localStorage.setItem(CLE_THEME, "dark");
    } else if (action === "partager") {
      const lien = location.href;
      const titre = document.title;
      if (navigator.share) {
        navigator.share({ title: titre, url: lien }).catch(() => {});
      } else if (navigator.clipboard) {
        const boutonPartage = panneau.querySelector('[data-action="partager"]');
        navigator.clipboard.writeText(lien).then(() => {
          boutonPartage.textContent = "Lien copié !";
          setTimeout(() => { boutonPartage.textContent = "Partager le lien du jeu"; }, 2000);
        }).catch(() => {});
      }
      return;
    } else if (action === "theme") {
      const sombre = document.documentElement.dataset.theme !== "dark";
      localStorage.setItem(CLE_THEME, sombre ? "dark" : "light");
    } else return;
    appliquerTheme();
    majEtats();
  });
}

export function brancherInstallation() {
  const bouton = document.getElementById("btn-installer");
  if (!bouton) return;
  let invite = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    invite = e;
    bouton.hidden = false;
  });
  bouton.addEventListener("click", async () => {
    if (!invite) return;
    bouton.hidden = true;
    invite.prompt();
    await invite.userChoice.catch(() => {});
    invite = null;
  });
  window.addEventListener("appinstalled", () => { bouton.hidden = true; });
}

export function enregistrerServiceWorker(chemin = "./service-worker.js") {
  if (!("serviceWorker" in navigator)) return;
  // Mise à jour vérifiée à l'ouverture et au retour au premier plan ; quand un
  // nouveau service worker prend le contrôle, on recharge une seule fois pour
  // ne pas mélanger ancienne page et nouveau code. Pas de rechargement à la
  // première installation (aucun contrôleur précédent).
  const avaitControleur = Boolean(navigator.serviceWorker.controller);
  let recharge = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!avaitControleur || recharge) return;
    recharge = true;
    window.location.reload();
  });
  window.addEventListener("load", async () => {
    try {
      const enregistrement = await navigator.serviceWorker.register(chemin);
      enregistrement.update().catch(() => {});
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          enregistrement.update().catch(() => {});
        }
      });
    } catch { /* hors connexion ou navigateur sans service worker */ }
  });
}

export function afficherVersion() {
  document.querySelectorAll("[data-version]").forEach((el) => {
    el.textContent = VERSION;
  });
}

export function melanger(tableau) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

export function echapperHtml(texte) {
  return String(texte).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}
