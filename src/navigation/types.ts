/** Routes de navigation du frontend A (voir docs/NAVIGATION_MAP.md). Une seule pile, pas d'onglets. */
export type AppStackParamList = {
  Home: undefined;
  Registre: undefined;
  Historique: undefined;
  Assistant: undefined;
  Profil: undefined;
  Feature: { key: string };
};

export type AuthStackParamList = {
  Login: undefined;
};

export type NavKey = Exclude<keyof AppStackParamList, "Feature">;
