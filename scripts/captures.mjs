// Captures de la version web publique de Mon guide vers public/captures/ (npm run captures, lancé par la CI et le
// déploiement avant la construction). Aucun secret : l'adresse est publique et les écrans capturés ne demandent ni
// compte ni génération de séjour sur le serveur de l'application.
//
// Ne fait jamais échouer la CI : application injoignable, écran changé ou navigateur impossible à installer, la
// capture concernée est sautée et la version déjà versionnée dans public/captures/ est gardée.
import { execFileSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { VERSION_WEB } from "../src/lib/application.mjs";
import { HAUTEUR_CAPTURE, LARGEUR_CAPTURE, POIDS_MAXIMAL } from "../src/lib/captures.mjs";

export const APPLICATION = VERSION_WEB;
const DOSSIER = new URL("../public/captures/", import.meta.url);
const ECHELLE = 1.5;
const DELAI = 20_000;
// En dessous, l'image est presque vide (écran blanc, chargement) : on garde l'ancienne.
const TAILLE_MINIMALE = 8_000;

const passerAccueil = async (page) => {
  const passer = page.getByRole("button", { name: "Passer", exact: true });
  if (await passer.isVisible().catch(() => false)) await passer.click();
};
const suivant = (page) => page.getByRole("button", { name: "Suivant", exact: true }).click();

// Une capture par écran : chemin d'arrivée, gestes, puis texte qui prouve que le bon écran est affiché.
export const VUES = [
  { nom: "ecran-preparer", gestes: async () => {}, attendu: "Écran 1 sur 3" },
  { nom: "ecran-suivre", gestes: suivant, attendu: "Écran 2 sur 3" },
  {
    nom: "ecran-esprit-libre",
    gestes: async (page) => { await suivant(page); await suivant(page); },
    attendu: "Écran 3 sur 3",
  },
  {
    nom: "creer",
    gestes: async (page) => {
      await passerAccueil(page);
      await page.getByRole("link", { name: "Créer", exact: true }).click();
    },
    attendu: "Étape 1 sur 6",
  },
];

function navigateurDisponible() {
  try {
    // --with-deps installe aussi les bibliothèques système (sudo sans mot de passe sur les machines de la CI).
    const options = process.env.CI ? ["--with-deps"] : [];
    execFileSync("npx", ["--no-install", "playwright", "install", ...options, "chromium"], { stdio: "inherit" });
    return true;
  } catch (e) {
    console.warn(`Captures non mises à jour : installation du navigateur impossible (${e.message}).`);
    return false;
  }
}

async function capturer(navigateur, vue) {
  // Un contexte neuf par vue : stockage vide, donc écrans d'accueil affichés ; animations coupées.
  const contexte = await navigateur.newContext({
    viewport: { width: LARGEUR_CAPTURE / ECHELLE, height: HAUTEUR_CAPTURE / ECHELLE },
    deviceScaleFactor: ECHELLE,
    isMobile: true,
    hasTouch: true,
    locale: "fr-FR",
    timezoneId: "Europe/Paris",
    colorScheme: "light",
    reducedMotion: "reduce",
    serviceWorkers: "block",
  });
  contexte.setDefaultTimeout(DELAI);
  try {
    const page = await contexte.newPage();
    await page.goto(APPLICATION, { waitUntil: "networkidle", timeout: DELAI });
    await vue.gestes(page);
    await page.getByText(vue.attendu, { exact: false }).first().waitFor({ state: "visible" });
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);
    const image = await page.screenshot({ type: "jpeg", quality: 80 });
    if (image.length < TAILLE_MINIMALE) throw new Error("image presque vide");
    // Trop lourde, elle ferait échouer les tests de la construction : on garde l'ancienne.
    if (image.length > POIDS_MAXIMAL) throw new Error(`image de ${image.length} octets, au-delà de ${POIDS_MAXIMAL}`);
    await writeFile(new URL(`${vue.nom}.jpg`, DOSSIER), image);
    console.log(`Capture mise à jour : ${vue.nom}.jpg`);
  } finally {
    await contexte.close();
  }
}

export async function main() {
  await mkdir(DOSSIER, { recursive: true });
  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch (e) {
    console.warn(`Captures non mises à jour : Playwright absent (${e.message}).`);
    return;
  }
  if (!navigateurDisponible()) return;
  let navigateur;
  try {
    navigateur = await chromium.launch();
  } catch (e) {
    console.warn(`Captures non mises à jour : navigateur impossible à lancer (${e.message}).`);
    return;
  }
  try {
    for (const vue of VUES) {
      try {
        await capturer(navigateur, vue);
      } catch (e) {
        // Application injoignable ou écran changé : on garde la capture déjà versionnée, sans bloquer la CI.
        console.warn(`Capture ${vue.nom}.jpg non mise à jour : ${e.message.split("\n")[0]}`);
      }
    }
  } finally {
    await navigateur.close();
  }
}

// Lancé directement (npm run captures) ; importé par les tests, il ne fait rien.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
