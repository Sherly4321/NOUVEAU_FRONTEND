/**
 * Contrat API commun (document « 02 — Contrat API commun », §6), transcrit tel quel.
 *
 * Règles (contrat §2 et §6.14) :
 *  - le frontend n'appelle QUE des routes listées ici ;
 *  - une route « N » (nouvelle) n'est appelée qu'après sa publication, c'est-à-dire
 *    lorsqu'elle est réellement servie par le backend canonique (`main` de
 *    Dyleur/MUTUELLE_MOBILE2_2026, dossier mutuelle_web/Backend_Mutuelle) ;
 *  - aucun nom de route n'est modifié ici : toute évolution passe par le processus §10.
 *
 * Pour publier une route : ajouter sa clé dans PUBLISHED (bas de fichier).
 * Les écrans dépendants passent alors automatiquement de « En attente de contrat » à « Publiée ».
 */

export type Role = "SG" | "PR" | "TR" | "MB";
export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
/** P présente · C à compléter · N nouvelle (contrat §1.1). */
export type RouteStatus = "P" | "C" | "N";

export interface ContractRoute {
  method: HttpMethod;
  path: string;
  roles: Role[] | "AN";
  status: RouteStatus;
  lot: string;
}

const POSTES: Role[] = ["SG", "PR", "TR"];
const TOUS: Role[] = ["SG", "PR", "TR", "MB"];
const SG: Role[] = ["SG"];

export const ROUTES = {
  // 6.1 Authentification et identité
  loginMembre: { method: "POST", path: "/api/auth/login-membre", roles: "AN", status: "C", lot: "L1" },
  loginAdministration: { method: "POST", path: "/api/auth/login-administration", roles: "AN", status: "C", lot: "L1" },
  loginPin: { method: "POST", path: "/api/auth/login-pin", roles: "AN", status: "N", lot: "L15" },
  moi: { method: "GET", path: "/api/auth/moi", roles: TOUS, status: "N", lot: "L1" },
  renouveler: { method: "POST", path: "/api/auth/renouveler", roles: TOUS, status: "N", lot: "L1" },
  deconnexion: { method: "POST", path: "/api/auth/deconnexion", roles: TOUS, status: "N", lot: "L1" },

  // 6.2 Membres et profil
  membres: { method: "GET", path: "/api/membres", roles: POSTES, status: "P", lot: "L2" },
  membre: { method: "GET", path: "/api/membres/{id}", roles: TOUS, status: "P", lot: "L2" },
  creerMembre: { method: "POST", path: "/api/membres", roles: SG, status: "C", lot: "L2" },
  modifierMembre: { method: "PUT", path: "/api/membres/{id}", roles: SG, status: "P", lot: "L2" },
  desactiverMembre: { method: "DELETE", path: "/api/membres/{id}", roles: SG, status: "N", lot: "L2" },
  modifierMotDePasse: { method: "POST", path: "/api/membres/{id}/modifier-mot-de-passe", roles: ["SG", "MB"], status: "P", lot: "L15" },
  demanderChangementCourriel: { method: "POST", path: "/api/membres/{id}/demander-changement-courriel", roles: ["SG", "MB"], status: "N", lot: "L2" },
  confirmerCourriel: { method: "POST", path: "/api/membres/{id}/confirmer-courriel", roles: ["SG", "MB"], status: "N", lot: "L2" },
  definirPin: { method: "POST", path: "/api/membres/{id}/definir-pin", roles: ["MB"], status: "N", lot: "L15" },
  dettesMembre: { method: "GET", path: "/api/membres/{id}/dettes", roles: TOUS, status: "N", lot: "L16" },

  // 6.3 Versements
  versements: { method: "GET", path: "/api/versements", roles: POSTES, status: "P", lot: "L10" },
  versementsMembre: { method: "GET", path: "/api/versements/membre/{membreId}", roles: TOUS, status: "P", lot: "L10" },
  versementsEnAttente: { method: "GET", path: "/api/versements/en-attente", roles: SG, status: "P", lot: "L10" },
  versementInscription: { method: "POST", path: "/api/versements/inscription", roles: SG, status: "C", lot: "L3" },
  versementSolidarite: { method: "POST", path: "/api/versements/solidarite", roles: SG, status: "P", lot: "L4" },
  versementEpargne: { method: "POST", path: "/api/versements/epargne", roles: SG, status: "P", lot: "L10" },
  accepterVersement: { method: "POST", path: "/api/versements/{id}/accepter", roles: SG, status: "P", lot: "L10" },
  refuserVersement: { method: "POST", path: "/api/versements/{id}/refuser", roles: SG, status: "P", lot: "L10" },

  // 6.4 Sorties : prêts, retraits et assistance
  sorties: { method: "GET", path: "/api/sorties", roles: POSTES, status: "P", lot: "L7" },
  sortiesEnAttenteSg: { method: "GET", path: "/api/sorties/en-attente-sg", roles: SG, status: "P", lot: "L7" },
  sortiesEnAttenteTr: { method: "GET", path: "/api/sorties/en-attente-tr", roles: SG, status: "P", lot: "L7" },
  soldeTotal: { method: "GET", path: "/api/membres/{membreId}/solde-total", roles: TOUS, status: "P", lot: "L10" },
  sortiesMembre: { method: "GET", path: "/api/membres/{membreId}/sorties", roles: TOUS, status: "P", lot: "L7" },
  pretsMembre: { method: "GET", path: "/api/membres/{membreId}/prets", roles: TOUS, status: "P", lot: "L7" },
  eligibleAide: { method: "GET", path: "/api/membres/{membreId}/eligible-aide", roles: SG, status: "C", lot: "L9" },
  eligiblePret: { method: "GET", path: "/api/membres/{membreId}/eligible-pret", roles: SG, status: "P", lot: "L7" },
  demandePret: { method: "POST", path: "/api/sorties/demande-pret", roles: SG, status: "P", lot: "L7" },
  demandeRetrait: { method: "POST", path: "/api/sorties/demande-retrait", roles: SG, status: "P", lot: "L10" },
  demandeAide: { method: "POST", path: "/api/sorties/demande-aide", roles: SG, status: "C", lot: "L9" },
  accepterSg: { method: "POST", path: "/api/sorties/{id}/accepter-sg", roles: SG, status: "P", lot: "L7" },
  refuserSg: { method: "POST", path: "/api/sorties/{id}/refuser-sg", roles: SG, status: "P", lot: "L7" },
  accepterTr: { method: "POST", path: "/api/sorties/{id}/accepter-tr", roles: SG, status: "P", lot: "L7" },
  refuserTr: { method: "POST", path: "/api/sorties/{id}/refuser-tr", roles: SG, status: "P", lot: "L7" },
  confirmerMembre: { method: "POST", path: "/api/sorties/{id}/confirmer-membre", roles: SG, status: "C", lot: "L7" },

  // 6.5 Prêts, intérêts et remboursements
  prets: { method: "GET", path: "/api/prets", roles: POSTES, status: "P", lot: "L7" },
  pret: { method: "GET", path: "/api/prets/{id}", roles: TOUS, status: "N", lot: "L8" },
  remboursementsPret: { method: "GET", path: "/api/prets/{id}/remboursements", roles: TOUS, status: "P", lot: "L8" },
  verifierEcheances: { method: "POST", path: "/api/prets/verifier-echeances", roles: SG, status: "P", lot: "L7" },
  appliquerPenalite: { method: "POST", path: "/api/prets/{id}/appliquer-penalite", roles: SG, status: "C", lot: "L7" },
  creerRemboursement: { method: "POST", path: "/api/remboursements", roles: SG, status: "P", lot: "L8" },
  remboursementsEnAttente: { method: "GET", path: "/api/remboursements/en-attente", roles: SG, status: "P", lot: "L8" },
  validerRemboursement: { method: "POST", path: "/api/remboursements/{id}/valider", roles: SG, status: "P", lot: "L8" },
  refuserRemboursement: { method: "POST", path: "/api/remboursements/{id}/refuser", roles: SG, status: "P", lot: "L8" },

  // 6.6 Sessions et agapè
  sessions: { method: "GET", path: "/api/sessions", roles: POSTES, status: "N", lot: "L5" },
  sessionActive: { method: "GET", path: "/api/sessions/active", roles: TOUS, status: "N", lot: "L5" },
  creerSession: { method: "POST", path: "/api/sessions", roles: SG, status: "N", lot: "L5" },
  cloturerSession: { method: "POST", path: "/api/sessions/{id}/cloturer", roles: SG, status: "N", lot: "L5" },
  session: { method: "GET", path: "/api/sessions/{id}", roles: POSTES, status: "N", lot: "L5" },

  // 6.7 Exercices
  exercices: { method: "GET", path: "/api/exercices", roles: POSTES, status: "P", lot: "L6" },
  exerciceEnCours: { method: "GET", path: "/api/exercices/en-cours", roles: TOUS, status: "P", lot: "L6" },
  ouvrirExercice: { method: "POST", path: "/api/exercices/ouvrir", roles: SG, status: "P", lot: "L6" },
  ouvrirExerciceForce: { method: "POST", path: "/api/exercices/ouvrir-force", roles: SG, status: "C", lot: "L6" },
  cloturerExercice: { method: "POST", path: "/api/exercices/cloturer", roles: SG, status: "C", lot: "L6" },
  simulationClotureExercice: { method: "GET", path: "/api/exercices/{id}/cloture-simulation", roles: SG, status: "N", lot: "L6" },

  // 6.8 Renflouement
  renflouements: { method: "GET", path: "/api/renflouements", roles: POSTES, status: "N", lot: "L11" },
  simulationRenflouement: { method: "GET", path: "/api/renflouements/simulation", roles: SG, status: "N", lot: "L11" },
  calculerRenflouement: { method: "POST", path: "/api/renflouements/calculer", roles: SG, status: "N", lot: "L11" },
  renflouementMembre: { method: "GET", path: "/api/renflouements/membre/{membreId}", roles: TOUS, status: "N", lot: "L11" },
  paiementRenflouement: { method: "POST", path: "/api/renflouements/paiement", roles: SG, status: "N", lot: "L11" },

  // 6.9 Bilans et export
  bilanGlobal: { method: "GET", path: "/api/bilan/global", roles: POSTES, status: "N", lot: "L12" },
  bilanExercice: { method: "GET", path: "/api/bilan/exercice/{id}", roles: POSTES, status: "N", lot: "L12" },
  bilanSession: { method: "GET", path: "/api/bilan/session/{id}", roles: POSTES, status: "N", lot: "L12" },
  exportBilan: { method: "GET", path: "/api/bilan/{portee}/{id}/export", roles: POSTES, status: "N", lot: "L12" },

  // 6.10 Journal des opérations et historique
  operations: { method: "GET", path: "/api/operations", roles: POSTES, status: "N", lot: "L16" },
  operationsMembre: { method: "GET", path: "/api/operations/membre/{membreId}", roles: TOUS, status: "N", lot: "L16" },
  operation: { method: "GET", path: "/api/operations/{id}", roles: POSTES, status: "N", lot: "L16" },

  // 6.11 Paramètres, postes et types d'aide
  parametres: { method: "GET", path: "/api/parametres", roles: TOUS, status: "P", lot: "L13" },
  modifierParametres: { method: "PUT", path: "/api/parametres", roles: SG, status: "C", lot: "L13" },
  montantInscription: { method: "GET", path: "/api/parametres/montant-inscription", roles: TOUS, status: "P", lot: "L13" },
  montantSolidarite: { method: "GET", path: "/api/parametres/montant-solidarite", roles: TOUS, status: "P", lot: "L13" },
  typesAide: { method: "GET", path: "/api/aides-parametres", roles: TOUS, status: "P", lot: "L9" },
  creerTypeAide: { method: "POST", path: "/api/aides-parametres", roles: SG, status: "P", lot: "L9" },
  modifierTypeAide: { method: "PUT", path: "/api/aides-parametres/{id}", roles: SG, status: "P", lot: "L9" },
  supprimerTypeAide: { method: "DELETE", path: "/api/aides-parametres/{id}", roles: SG, status: "C", lot: "L9" },
  postes: { method: "GET", path: "/api/postes", roles: POSTES, status: "P", lot: "L13" },
  poste: { method: "GET", path: "/api/postes/{id}", roles: POSTES, status: "P", lot: "L13" },
  occupantPoste: { method: "GET", path: "/api/postes/occupant/{intitule}", roles: POSTES, status: "P", lot: "L13" },
  modifierPoste: { method: "PUT", path: "/api/postes/{id}", roles: SG, status: "C", lot: "L13" },

  // 6.12 Assistant conversationnel
  assistantMessage: { method: "POST", path: "/api/assistant/message", roles: TOUS, status: "N", lot: "L14" },
  assistantEtat: { method: "GET", path: "/api/assistant/etat", roles: TOUS, status: "N", lot: "L14" },

  // 6.14 Diagnostic
  hello: { method: "GET", path: "/api/hello", roles: "AN", status: "P", lot: "Transverse" },
} as const satisfies Record<string, ContractRoute>;

export type RouteKey = keyof typeof ROUTES;

/**
 * Routes réellement servies par le backend canonique (`main`, relevé du 15/12/2026).
 * Toutes les routes « P » et « C » du contrat existent dans `main` ; aucune route « N » n'y est encore.
 * Ajouter ici une route « N » le jour où elle est fusionnée dans `main`.
 */
const PUBLISHED_NEW_ROUTES: RouteKey[] = [];

export const isPublished = (key: RouteKey): boolean =>
  ROUTES[key].status !== "N" || PUBLISHED_NEW_ROUTES.includes(key);

/** Remplace les paramètres de chemin : path("membre", { id: "42" }) → /api/membres/42 */
export function path(key: RouteKey, params: Record<string, string | number> = {}): string {
  return ROUTES[key].path.replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = params[name];
    if (value === undefined) throw new Error(`Paramètre « ${name} » manquant pour la route ${key}`);
    return encodeURIComponent(String(value));
  });
}
