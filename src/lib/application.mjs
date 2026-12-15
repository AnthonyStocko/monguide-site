// Adresses publiques de l'application Mon guide, reprises de la rubrique « public » de
// supabase/functions/_shared/domain/config/rules.js et de docs/liens-publics.md (dépôt Monguide, source de vérité).
// Lien Google Play sans paramètre de campagne (utm) : le site ne suit pas ses visiteurs.
// Sans dépendance à Astro : lu par les pages, par scripts/captures.mjs et par les tests.

export const VERSION_WEB = "https://monguide.mgapp.workers.dev/";
export const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=com.monguide.app";
