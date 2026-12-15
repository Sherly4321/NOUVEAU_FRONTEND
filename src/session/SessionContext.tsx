import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { callRoute, configureAuth } from "../api/client";

/**
 * Session — IMPLÉMENTATION PROVISOIRE de la fondation (Ryan).
 *
 * Lorenzo Alan (L1/L15) remplacera l'intérieur de ce fichier par le mécanisme d'identité
 * validé par Milene : jeton signé stocké de façon sécurisée, renouvellement, déconnexion
 * serveur, ouverture par code PIN. L'INTERFACE exposée (type SessionValue) doit rester
 * la même : la navigation et tous les écrans en dépendent.
 *
 * Aujourd'hui : connexion via les deux routes « C » du contrat, session gardée en mémoire
 * seulement (pas de persistance : fermer l'onglet déconnecte), aucun jeton inventé.
 */

/** Acteur, déduit du poste renvoyé par le serveur. CAC = commissaire aux comptes (lecture seule, cadrage §18-5). */
export type SessionRole = "SG" | "PR" | "TR" | "CAC" | "MB";
export type Espace = "admin" | "dashboard" | "membre";
export type AccountKind = "membre" | "administration";

export interface SessionUser {
  id: string;
  /** Nom affiché (prénom nom, ou intitulé du poste). */
  displayName: string;
  login: string;
  role: SessionRole;
  /** Identifiant du membre lié (le membre lui-même, ou l'occupant du poste). */
  membreId?: string;
}

export interface SessionValue {
  user: SessionUser | null;
  espace: Espace | null;
  /** Preuve d'identité (jeton signé) — null tant que le backend n'en délivre pas. */
  token: string | null;
  isReadOnly: boolean;
  connecter: (login: string, motDePasse: string, kind: AccountKind) => Promise<void>;
  deconnecter: () => Promise<void>;
}

export const ROLE_LABELS: Record<SessionRole, string> = {
  SG: "Secrétaire Générale",
  PR: "Président",
  TR: "Trésorier",
  CAC: "Commissaire aux comptes",
  MB: "Membre",
};

export function espaceFor(role: SessionRole): Espace {
  if (role === "SG") return "admin";
  if (role === "MB") return "membre";
  return "dashboard";
}

const INTITULE_TO_ROLE: Record<string, SessionRole> = {
  SECRETAIRE_GENERAL: "SG",
  PRESIDENT: "PR",
  TRESORIER: "TR",
  COMMISSAIRE_AUX_COMPTES: "CAC",
};

interface LoginResponse {
  success?: boolean;
  message?: string;
  data?: any;
}

function toUser(data: any, kind: AccountKind): SessionUser {
  if (kind === "administration") {
    const intitule = String(data?.intitule ?? "");
    const role = INTITULE_TO_ROLE[intitule];
    if (!role) throw { status: 403, data: { message: "Ce poste n'est pas reconnu par l'application." } };
    const m = data?.membre;
    const nom = [m?.prenom, m?.nom].filter(Boolean).join(" ");
    return { id: String(data?.id), displayName: nom || ROLE_LABELS[role], login: String(data?.login ?? ""), role, membreId: m?.id };
  }
  const nom = [data?.prenom, data?.nom].filter(Boolean).join(" ");
  return { id: String(data?.id), displayName: nom || String(data?.couriel ?? "Membre"), login: String(data?.couriel ?? ""), role: "MB", membreId: data?.id };
}

const SessionContext = createContext<SessionValue | null>(null);

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const tokenRef = useRef<string | null>(null);
  tokenRef.current = token;

  const deconnecter = useCallback(async () => {
    // La route de révocation (POST /api/auth/deconnexion, « N ») sera appelée ici par Lorenzo une fois publiée.
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    configureAuth({ getToken: () => tokenRef.current, onUnauthorized: () => { if (tokenRef.current) deconnecter(); } });
  }, [deconnecter]);

  const connecter = useCallback(async (login: string, motDePasse: string, kind: AccountKind) => {
    const response = await callRoute<LoginResponse>(kind === "administration" ? "loginAdministration" : "loginMembre", {
      body: { login, password: motDePasse },
    });
    if (!response || response.success === false || !response.data) {
      throw { status: 401, data: { message: response?.message || "Identifiant ou mot de passe incorrect." } };
    }
    setUser(toUser(response.data, kind));
  }, []);

  const value = useMemo<SessionValue>(() => ({
    user,
    espace: user ? espaceFor(user.role) : null,
    token,
    isReadOnly: !!user && espaceFor(user.role) === "dashboard",
    connecter,
    deconnecter,
  }), [user, token, connecter, deconnecter]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
};

export function useSession(): SessionValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession doit être utilisé sous <SessionProvider>.");
  return ctx;
}
