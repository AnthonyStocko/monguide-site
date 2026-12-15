// Extension du moteur Markdown d'Astro (Sätteri) : retire d'un texte le titre « # … » qui répète son front matter.
// Le titre d'une page (h1) ou d'une section (h2) est déjà écrit par la mise en page à partir de « titre » : les
// textes de l'agent communication commencent pourtant par « # Le même titre », qui donnerait deux h1. On ne retire
// que ce doublon exact (h1 au premier niveau du document, même texte que « titre ») : le texte n'est pas réécrit,
// et tout autre h1 reste en place (les tests du site construit signalent alors un second h1).

/** Texte comparable : espaces resserrés, apostrophes typographiques ramenées à « ' ». */
export function texteComparable(texte) {
  return String(texte ?? "").replace(/[’ʼ]/g, "'").replace(/\s+/g, " ").trim();
}

export function sansTitreEnDouble() {
  return {
    name: "sans-titre-en-double",
    element: {
      filter: ["h1"],
      visit(node, ctx) {
        const titre = ctx.data?.astro?.frontmatter?.titre;
        if (typeof titre !== "string" || !texteComparable(titre)) return;
        if (ctx.parent(node)?.type !== "root") return;
        if (texteComparable(ctx.textContent(node)) === texteComparable(titre)) ctx.removeNode(node);
      },
    },
  };
}
