/**
 * Registre UNIQUE des fonctions du périmètre (fiche 1, tâches 1 et 5).
 *
 * Chaque entrée dit : où la fonction apparaît (espaces), quelles routes du contrat elle
 * utilise, qui construit son écran, et donc si elle est « publiée » ou « en attente de
 * contrat ». Les menus, le hub et les en-têtes se construisent à partir de ce fichier.
 *
 * Ajouter une fonction = ajouter une entrée ici (et, si son écran existe, l'enregistrer
 * dans navigation/screenRegistry.ts).
 */
import { Ionicons } from "@expo/vector-icons";
import { ROUTES, RouteKey, isPublished } from "../api/contract";
import { SECTION_COLORS } from "../theme/tokens";
import type { Espace } from "../session/SessionContext";

export type Owner = "Ryan" | "Lorenzo Alan" | "Rosy";

/** Sections du sommaire (identité « Registre »). */
export type Section = keyof typeof SECTION_COLORS;

export const SECTIONS: { key: Section; label: string }[] = [
  { key: "operations", label: "Opérations" },
  { key: "caisses", label: "Caisses & engagements" },
  { key: "restitution", label: "Restitution" },
  { key: "parametrage", label: "Paramétrage" },
  { key: "membre", label: "Mon dossier" },
];

export interface Feature {
  key: string;
  label: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  section: Section;
  lot: string;
  /** Besoins fonctionnels couverts (cadrage §7). */
  besoins: string[];
  /** Responsable de l'écran dans le frontend A. */
  owner: Owner;
  espaces: Espace[];
  /** Routes du contrat dont l'écran a besoin pour fonctionner. */
  routes: RouteKey[];
  /** L'écran comporte des actions d'écriture (réservées à la SG). */
  write: boolean;
}

export const FEATURES: Feature[] = [
  // ——— Gestion (Secrétaire Générale) et consultation (Président, Trésorier, Commissaire) ———
  { key: "membres", label: "Membres", description: "Fiches, création, désactivation", icon: "people", color: SECTION_COLORS.operations, section: "operations", lot: "L2", besoins: ["BF-02"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["membres", "membre", "creerMembre", "modifierMembre", "desactiverMembre"], write: true },
  { key: "inscriptions", label: "Inscriptions", description: "Adhésion soldée en une opération", icon: "person-add", color: SECTION_COLORS.operations, section: "operations", lot: "L3", besoins: ["BF-03"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["versementInscription"], write: true },
  { key: "solidarite", label: "Solidarité", description: "Paiement par tranches", icon: "heart", color: SECTION_COLORS.caisses, section: "caisses", lot: "L4", besoins: ["BF-04"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["versementSolidarite", "versements"], write: true },
  { key: "sessions", label: "Sessions", description: "Session active, planifiée, clôturée ; agapè", icon: "calendar", color: SECTION_COLORS.operations, section: "operations", lot: "L5", besoins: ["BF-05"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["sessions", "sessionActive", "creerSession", "cloturerSession"], write: true },
  { key: "exercices", label: "Exercices", description: "Ouverture, simulation et clôture", icon: "albums", color: SECTION_COLORS.parametrage, section: "parametrage", lot: "L6", besoins: ["BF-06"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["exercices", "exerciceEnCours", "simulationClotureExercice", "cloturerExercice"], write: true },
  { key: "prets", label: "Prêts", description: "Éligibilité, octroi, pénalité", icon: "cash", color: SECTION_COLORS.caisses, section: "caisses", lot: "L7", besoins: ["BF-07", "BF-09"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["prets", "eligiblePret", "demandePret", "appliquerPenalite"], write: true },
  { key: "remboursements", label: "Remboursements", description: "Par prêt, reste dû exact", icon: "repeat", color: SECTION_COLORS.caisses, section: "caisses", lot: "L8", besoins: ["BF-08"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["remboursementsEnAttente", "creerRemboursement", "validerRemboursement", "pret"], write: true },
  { key: "assistances", label: "Assistances", description: "Éligibilité, décision, versement", icon: "medkit", color: SECTION_COLORS.operations, section: "operations", lot: "L9", besoins: ["BF-12"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["typesAide", "eligibleAide", "demandeAide"], write: true },
  { key: "epargne", label: "Épargne", description: "Dépôts et retraits", icon: "wallet", color: SECTION_COLORS.caisses, section: "caisses", lot: "L10", besoins: ["BF-13"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["versementEpargne", "demandeRetrait", "versementsEnAttente"], write: true },
  { key: "renflouement", label: "Renflouement", description: "Calcul de fin d'exercice et paiements", icon: "refresh-circle", color: SECTION_COLORS.caisses, section: "caisses", lot: "L11", besoins: ["BF-11"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["renflouements", "simulationRenflouement", "calculerRenflouement", "paiementRenflouement"], write: true },
  { key: "bilans", label: "Bilans", description: "Global, exercice, session ; export", icon: "bar-chart", color: SECTION_COLORS.restitution, section: "restitution", lot: "L12", besoins: ["BF-14", "BF-18"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["bilanGlobal", "bilanExercice", "bilanSession", "exportBilan"], write: false },
  { key: "historique", label: "Historique", description: "Journal des opérations validées", icon: "time", color: SECTION_COLORS.restitution, section: "restitution", lot: "L16", besoins: ["BF-22"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["operations"], write: false },
  { key: "parametres", label: "Paramètres", description: "Montants, taux, bornes", icon: "settings", color: SECTION_COLORS.parametrage, section: "parametrage", lot: "L13", besoins: ["BF-15"], owner: "Rosy", espaces: ["admin", "dashboard"], routes: ["parametres", "modifierParametres"], write: true },

  // ——— Espace membre ———
  { key: "monEpargne", label: "Mon épargne", description: "Solde et historique des dépôts", icon: "wallet", color: SECTION_COLORS.membre, section: "membre", lot: "L10", besoins: ["BF-20"], owner: "Lorenzo Alan", espaces: ["membre"], routes: ["soldeTotal", "versementsMembre"], write: false },
  { key: "mesDettes", label: "Mes dettes", description: "Solidarité, renflouement, emprunt", icon: "alert-circle", color: SECTION_COLORS.membre, section: "membre", lot: "L16", besoins: ["BF-21"], owner: "Lorenzo Alan", espaces: ["membre"], routes: ["dettesMembre"], write: false },
  { key: "monHistorique", label: "Mon historique", description: "Toutes mes opérations", icon: "time", color: SECTION_COLORS.membre, section: "membre", lot: "L16", besoins: ["BF-20", "BF-22"], owner: "Lorenzo Alan", espaces: ["membre"], routes: ["operationsMembre"], write: false },
  { key: "maSession", label: "Session en cours", description: "Session active de l'exercice", icon: "calendar", color: SECTION_COLORS.membre, section: "membre", lot: "L5", besoins: ["BF-05"], owner: "Lorenzo Alan", espaces: ["membre"], routes: ["sessionActive"], write: false },

  // ——— Transverse ———
  { key: "profil", label: "Profil", description: "Adresse, mot de passe, code PIN", icon: "person-circle", color: SECTION_COLORS.transverse, section: "transverse", lot: "L15", besoins: ["BF-10", "BF-19", "BF-23"], owner: "Lorenzo Alan", espaces: ["admin", "dashboard", "membre"], routes: ["modifierMotDePasse", "demanderChangementCourriel", "confirmerCourriel", "definirPin"], write: false },
  { key: "assistant", label: "Assistant", description: "Questions sur la mutuelle", icon: "chatbubbles", color: SECTION_COLORS.transverse, section: "transverse", lot: "L14", besoins: ["BF-16", "BF-24"], owner: "Ryan", espaces: ["admin", "dashboard", "membre"], routes: ["assistantEtat", "assistantMessage"], write: false },
];

export type ContractState = "publiee" | "partielle" | "en_attente_contrat";

/** « publiée » si toutes ses routes sont servies, « partielle » si certaines seulement. */
export function contractState(f: Feature): ContractState {
  const published = f.routes.filter(isPublished).length;
  if (published === f.routes.length) return "publiee";
  return published === 0 ? "en_attente_contrat" : "partielle";
}

export function missingRoutes(f: Feature): string[] {
  return f.routes.filter((k) => !isPublished(k)).map((k) => `${ROUTES[k].method} ${ROUTES[k].path}`);
}

export function featuresFor(espace: Espace): Feature[] {
  return FEATURES.filter((f) => f.espaces.includes(espace) && f.key !== "assistant" && f.key !== "profil");
}

export function getFeature(key: string): Feature {
  const f = FEATURES.find((x) => x.key === key);
  if (!f) throw new Error(`Fonction inconnue : ${key}`);
  return f;
}
