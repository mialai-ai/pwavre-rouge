// Socle commun Pwavre Rouge : thème, installation, service worker, version.
export const VERSION = "0.2.6";

const CLE_THEME = "pwavre-rouge-theme";

export function appliquerTheme() {
  const sauvegarde = localStorage.getItem(CLE_THEME);
  const sombre = sauvegarde
    ? sauvegarde === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = sombre ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = sombre ? "#170d0f" : "#fff8f6";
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
