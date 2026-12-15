import React from "react";
import type { Feature } from "./featureRegistry";
import ParametresPilotScreen from "../screens/pilot/ParametresPilotScreen";

/**
 * Écrans réels branchés sur les fonctions du registre.
 *
 * Pour intégrer un écran (Rosy, Lorenzo Alan) : l'importer ici et l'associer à la clé de
 * sa fonction (voir featureRegistry.ts). Sans entrée ici, la fonction affiche son écran
 * d'accueil (statut du contrat, routes attendues, responsable).
 * Voir docs/INTEGRATION.md.
 */
export type FeatureScreenComponent = React.ComponentType<{ feature: Feature }>;

export const FEATURE_SCREENS: Partial<Record<string, FeatureScreenComponent>> = {
  parametres: ParametresPilotScreen,
};
