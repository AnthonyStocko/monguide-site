import { test } from "node:test";
import assert from "node:assert/strict";
import { sansTitreEnDouble, texteComparable } from "../src/lib/titre-markdown.mjs";

// Contexte minimal du moteur Markdown : front matter, parent, texte, et nœuds retirés.
function visiter(node, { titre, parent = { type: "root" }, texte = "" } = {}) {
  const retires = [];
  const ctx = {
    data: { astro: { frontmatter: titre === undefined ? {} : { titre } } },
    parent: () => parent,
    textContent: () => texte,
    removeNode: (n) => retires.push(n),
  };
  sansTitreEnDouble().element.visit(node, ctx);
  return retires;
}

test("ne visite que les h1", () => {
  assert.deepEqual(sansTitreEnDouble().element.filter, ["h1"]);
});

test("h1 qui répète le titre du front matter : retiré", () => {
  const h1 = { tagName: "h1" };
  assert.deepEqual(visiter(h1, { titre: "Toutes les fonctionnalités de Mon guide", texte: "Toutes les fonctionnalités de Mon guide" }), [h1]);
  // Espaces et apostrophes typographiques ne comptent pas.
  assert.deepEqual(visiter(h1, { titre: "L'esprit  libre", texte: " L’esprit libre " }), [h1]);
});

test("h1 différent du titre, imbriqué, ou texte sans titre : gardé", () => {
  const h1 = { tagName: "h1" };
  assert.deepEqual(visiter(h1, { titre: "Accueil", texte: "Un autre titre" }), []);
  assert.deepEqual(visiter(h1, { titre: "Accueil", texte: "Accueil", parent: { type: "element", tagName: "blockquote" } }), []);
  assert.deepEqual(visiter(h1, { texte: "Accueil" }), []);
  assert.deepEqual(visiter(h1, { titre: "  ", texte: "" }), []);
});

test("texteComparable", () => {
  assert.equal(texteComparable("  a\n  b’c "), "a b'c");
  assert.equal(texteComparable(undefined), "");
});
