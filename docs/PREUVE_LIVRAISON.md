# Preuve de livraison — Fondation du frontend A (fiche 1, DEFO TAKOUKAM Ryan)

Date : 2026-12-15 · Backend : `main` de `Dyleur/MUTUELLE_MOBILE2_2026` (`1978ce3`), lancé sur une **base de test isolée** (`mutuelle_db_test`, migrations V1 à V21).

## 1. Correspondance avec la fiche 1

| # | Tâche | Livré |
|---|---|---|
| 1 | Carte des routes et des parcours | `docs/NAVIGATION_MAP.md`, `src/navigation/featureRegistry.ts` |
| 2 | Écrans dupliqués, liens cassés, retours | Nouveau frontend construit sans doublon. Chaque écran empilé a un bouton retour (`ScreenHeader variant="stack"`). |
| 3 | Composants communs | `src/components/ui/` : Button, TextField, Card, StatusBadge, Loader, EmptyState, ConfirmDialog, ServerErrorView, AsyncContent, ScreenHeader, Screen |
| 4 | Couleurs, typographie, espacements, tailles, responsive | `src/theme/tokens.ts`, `src/theme/useResponsive.ts`, `docs/DESIGN_SYSTEM.md` |
| 5 | Entrées des fonctions nouvelles | 19 fonctions dans le registre. Sessions, renflouement, bilans, historique et profil sont accessibles dans les trois espaces, avec un statut de contrat honnête. |
| 6 | Composant d'erreur unique, 4 catégories | `src/errors/classifyServerError.ts`, `ServerErrorView`, `useServerError` |
| 7 | Écran pilote | `src/screens/pilot/ParametresPilotScreen.tsx` (GET /api/parametres), avec les états chargement, erreur avec réessai, vide et succès |
| 8 | Test sur navigateur et téléphone | Navigateur : voir §3. Téléphone : **à faire** (Expo Go, même Wi-Fi). |
| L14 | Assistant | Onglet dans les trois espaces ; état affiché (« En attente de contrat », « Vérification », « En ligne » ou « Service indisponible ») ; **aucune clé ni service externe dans l'application** |

## 2. Contrôles exécutés

| Contrôle | Commande | Résultat |
|---|---|---|
| TypeScript strict | `npx tsc --noEmit` | **0 erreur** |
| Bundle web | `npx expo export --platform web` | **OK**, 723 modules |
| Pas d'`Alert.alert` (ne fonctionne pas sur le web) | `grep -rn "Alert.alert" src` | 0 appel (1 commentaire) |
| Pas de clé ni de service externe | `grep -rniE "gemini\|genai\|generativelanguage\|api_key" src` | 0 |
| Pas de couleur codée en dur hors `theme/` | `grep -rnE "#[0-9A-Fa-f]{6}" src` hors `src/theme` | 0 |
| Pas d'URL écrite dans le code | `grep -rnE "https?://" src` | 0 (tout passe par `EXPO_PUBLIC_API_BASE_URL`) |
| Routes appelées | `src/api/contract.ts` | 100 % issues du contrat §6 ; les routes « N » non publiées sont bloquées **avant** tout appel réseau |

## 3. Recette API (appels identiques à ceux de l'application)

| Appel | Corps | Résultat observé | Espace ouvert dans l'application |
|---|---|---|---|
| POST /api/auth/login-administration | secretaire_general@mutuelle.cm | 200, `SECRETAIRE_GENERAL` | Administration |
| POST /api/auth/login-administration | president@mutuelle.cm | 200, `PRESIDENT` | Tableau de bord (lecture seule) |
| POST /api/auth/login-administration | tresorier@mutuelle.cm | 200, `TRESORIER` | Tableau de bord (lecture seule) |
| POST /api/auth/login-administration | commissaire_aux_comptes@mutuelle.cm | 200, `COMMISSAIRE_AUX_COMPTES` | Tableau de bord (lecture seule) |
| POST /api/auth/login-membre | bernabe.batchakui@univ-yaounde1.cm | 200, membre | Espace membre |
| POST /api/auth/login-administration | mauvais mot de passe | **401** | Message « Connexion impossible » sous le formulaire |
| GET /api/parametres | — | 200 | Écran pilote rempli |
| GET /api/sessions (route N) | — | 404 côté serveur | Jamais appelée par l'application : badge « En attente de contrat » |

## 4. Recette manuelle à dérouler (navigateur puis téléphone)
1. **SG** :
   - onglets Accueil, Gestion, Assistant, Profil ;
   - dans Gestion, ouvrir les 13 fonctions et revenir à chaque fois ;
   - Paramètres affiche les valeurs.
2. **Président** (puis Trésorier, Commissaire) :
   - onglets Tableau de bord, Consultation (badge « Lecture seule »), Assistant, Profil.
3. **Membre** :
   - Accueil (mon épargne, mes dettes, mon historique, session en cours) ;
   - onglet Historique, Assistant, Profil.
4. **Profil**, depuis chaque espace : « Se déconnecter », confirmation, retour à la connexion.
5. **Paramètres, backend arrêté** : « Service injoignable » avec le bouton « Réessayer ».
6. **Largeur d'écran** : 360 px (2 colonnes), 768 px (3 colonnes), 1280 px (4 colonnes, contenu limité à 1100 px).

## 5. Limites et suites
- **Session provisoire** : elle est gardée en mémoire, sans jeton ni PIN. Lorenzo Alan doit la remplacer (L1/L15) une fois l'authentification de Milene fusionnée. La branche de Milene ne démarre pas sans migration PIN.
- **Écrans métier** : Rosy (L2 à L13) et Lorenzo Alan (L10, L15, L16) les branchent selon `docs/INTEGRATION.md`.
- **Assistant** : il deviendra actif dès que `/api/assistant/etat` et `/api/assistant/message` seront publiées (ajout dans `PUBLISHED_NEW_ROUTES`).
- **Téléphone** : la recette sur Expo Go reste à faire.
- **Fichier `package-lock.json`** : il n'a pas encore été généré (registre npm instable pendant la livraison). Lancer `npm install` sur un bon réseau, puis le commiter.
