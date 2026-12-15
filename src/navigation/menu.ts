import type { Espace } from "../session/SessionContext";
import type { NavKey } from "./types";

export interface MenuEntry {
  key: NavKey;
  label: string;
  hint: string;
}

/** Entrées de navigation propres à chaque espace (identité « Registre »). */
export const MENU: Record<Espace, MenuEntry[]> = {
  admin: [
    { key: "Home", label: "Synthèse", hint: "Vue d'ensemble de la mutuelle" },
    { key: "Registre", label: "Registre des opérations", hint: "Toutes les fonctions de gestion" },
    { key: "Assistant", label: "Conciergerie", hint: "Assistant conversationnel" },
    { key: "Profil", label: "Mon compte", hint: "Identité, sécurité, déconnexion" },
  ],
  dashboard: [
    { key: "Home", label: "Synthèse", hint: "Tableau de bord en lecture seule" },
    { key: "Registre", label: "Consultation", hint: "Toutes les fonctions, en lecture" },
    { key: "Assistant", label: "Conciergerie", hint: "Assistant conversationnel" },
    { key: "Profil", label: "Mon compte", hint: "Identité, sécurité, déconnexion" },
  ],
  membre: [
    { key: "Home", label: "Mon relevé", hint: "Épargne, dettes, session" },
    { key: "Historique", label: "Mon historique", hint: "Toutes mes opérations" },
    { key: "Assistant", label: "Conciergerie", hint: "Assistant conversationnel" },
    { key: "Profil", label: "Mon compte", hint: "Identité, sécurité, déconnexion" },
  ],
};

export const ROMAN = ["I", "II", "III", "IV", "V", "VI"];
