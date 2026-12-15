import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { CAPTURES, CAPTURE_BANDEAU, GALERIES, HAUTEUR_CAPTURE, LARGEUR_CAPTURE, POIDS_MAXIMAL, galerie } from "../src/lib/captures.mjs";
import { APPLICATION, VUES } from "../scripts/captures.mjs";
import { GOOGLE_PLAY, VERSION_WEB } from "../src/lib/application.mjs";

const fichier = (id) => new URL(`../public/captures/${id}.jpg`, import.meta.url);

/** Largeur et hauteur d'un JPEG (segment SOF), sans dépendance. */
function dimensionsJpeg(octets) {
  assert.equal(octets.readUInt16BE(0), 0xffd8, "signature JPEG");
  let i = 2;
  while (i < octets.length) {
    const marqueur = octets.readUInt16BE(i);
    const longueur = octets.readUInt16BE(i + 2);
    if (marqueur >= 0xffc0 && marqueur <= 0xffc3) {
      return { hauteur: octets.readUInt16BE(i + 5), largeur: octets.readUInt16BE(i + 7) };
    }
    i += 2 + longueur;
  }
  throw new Error("segment SOF introuvable");
}

test("chaque capture est versionnée : JPEG 540 × 960, assez légère pour Lighthouse", () => {
  for (const id of Object.keys(CAPTURES)) {
    const octets = readFileSync(fichier(id));
    assert.deepEqual(dimensionsJpeg(octets), { largeur: LARGEUR_CAPTURE, hauteur: HAUTEUR_CAPTURE }, id);
    assert.ok(statSync(fichier(id)).size <= POIDS_MAXIMAL, `${id} : plus de ${POIDS_MAXIMAL} octets`);
  }
});

test("chaque capture a une origine, un texte alternatif et une légende", () => {
  for (const [id, c] of Object.entries(CAPTURES)) {
    assert.ok(["direct", "fiche"].includes(c.origine), id);
    assert.ok(c.alt.length > 30, `${id} : texte alternatif trop court`);
    assert.ok(c.legende.trim(), id);
  }
});

test("bandeau et galeries ne citent que des captures connues", () => {
  assert.ok(CAPTURES[CAPTURE_BANDEAU]);
  for (const [page, ids] of Object.entries(GALERIES)) {
    for (const id of ids) assert.ok(CAPTURES[id], `${page} : ${id}`);
    assert.equal(new Set(ids).size, ids.length, `${page} : capture en double`);
  }
  assert.deepEqual(galerie("page-sans-galerie"), []);
  assert.equal(galerie("accueil")[0].id, GALERIES.accueil[0]);
});

test("le script captures prend exactement les captures « direct », sur la version web publique", () => {
  const directes = Object.keys(CAPTURES).filter((id) => CAPTURES[id].origine === "direct").sort();
  assert.deepEqual(VUES.map((v) => v.nom).sort(), directes);
  for (const vue of VUES) assert.ok(vue.attendu && typeof vue.gestes === "function", vue.nom);
  assert.equal(APPLICATION, VERSION_WEB);
});

test("adresses de l'application : https, sans paramètre de suivi", () => {
  for (const url of [GOOGLE_PLAY, VERSION_WEB]) {
    const u = new URL(url);
    assert.equal(u.protocol, "https:");
    assert.ok(![...u.searchParams.keys()].some((k) => /^(utm_|referrer)/.test(k)), url);
  }
});
