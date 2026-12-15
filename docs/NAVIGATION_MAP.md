# Carte de navigation — Frontend A

Livrable de la fiche 1, tâche 1. La source de vérité est `src/navigation/featureRegistry.ts`.

## 1. Arbre

```
RootNavigator
├─ non connecté ──► Login                      (provisoire — remplacé par Lorenzo Alan, L1)
└─ connecté ─────► AppStack
    ├─ Tabs  (selon l'espace, voir §2)
    └─ Feature {key}   écran empilé d'une fonction, avec bouton retour
```

L'espace est déduit du **poste renvoyé par le serveur** à la connexion (`src/session/SessionContext.tsx`) :

| Poste serveur | Rôle | Espace |
|---|---|---|
| `SECRETAIRE_GENERAL` | SG | Administration (écriture) |
| `PRESIDENT`, `TRESORIER`, `COMMISSAIRE_AUX_COMPTES` | PR, TR, CAC | Tableau de bord (lecture seule) |
| connexion membre | MB | Espace membre |

## 2. Onglets par espace

| Espace | Onglet 1 | Onglet 2 | Onglet 3 | Onglet 4 |
|---|---|---|---|---|
| Administration (SG) | Accueil | **Gestion** (toutes les fonctions) | Assistant | Profil |
| Tableau de bord (PR, TR, CAC) | Tableau de bord | **Consultation** (badge « Lecture seule ») | Assistant | Profil |
| Membre | Accueil | Historique | Assistant | Profil |

L'assistant (L14) est accessible depuis **les trois espaces**.

## 3. Fonctions et écrans

| Fonction (clé) | Lot | Espaces | Écran | Responsable | Routes du contrat |
|---|---|---|---|---|---|
| membres | L2 | admin, tableau de bord | accueil de la fonction | Rosy | membres, membre, creerMembre, modifierMembre, desactiverMembre (N) |
| inscriptions | L3 | admin, tableau de bord | accueil de la fonction | Rosy | versementInscription |
| solidarite | L4 | admin, tableau de bord | accueil de la fonction | Rosy | versementSolidarite, versements |
| sessions | L5 | admin, tableau de bord | accueil de la fonction | Rosy | sessions, sessionActive, creerSession, cloturerSession (toutes N) |
| exercices | L6 | admin, tableau de bord | accueil de la fonction | Rosy | exercices, exerciceEnCours, simulationClotureExercice (N), cloturerExercice |
| prets | L7 | admin, tableau de bord | accueil de la fonction | Rosy | prets, eligiblePret, demandePret, appliquerPenalite |
| remboursements | L8 | admin, tableau de bord | accueil de la fonction | Rosy | remboursementsEnAttente, creerRemboursement, validerRemboursement, pret (N) |
| assistances | L9 | admin, tableau de bord | accueil de la fonction | Rosy | typesAide, eligibleAide, demandeAide |
| epargne | L10 | admin, tableau de bord | accueil de la fonction | Rosy | versementEpargne, demandeRetrait, versementsEnAttente |
| renflouement | L11 | admin, tableau de bord | accueil de la fonction | Rosy | renflouements, simulation, calculer, paiement (toutes N) |
| bilans | L12 | admin, tableau de bord | accueil de la fonction | Rosy | bilanGlobal, bilanExercice, bilanSession, exportBilan (toutes N) |
| historique | L16 | admin, tableau de bord | accueil de la fonction | Rosy | operations (N) |
| **parametres** | L13 | admin, tableau de bord | **écran pilote** (lecture) | Ryan → Rosy | parametres, modifierParametres |
| monEpargne | L10 | membre | accueil de la fonction | Lorenzo Alan | soldeTotal, versementsMembre |
| mesDettes | L16 | membre | accueil de la fonction | Lorenzo Alan | dettesMembre (N) |
| monHistorique | L16 | membre (onglet) | accueil de la fonction | Lorenzo Alan | operationsMembre (N) |
| maSession | L5 | membre | accueil de la fonction | Lorenzo Alan | sessionActive (N) |
| profil | L15 | tous (onglet) | identité et déconnexion | Lorenzo Alan | modifierMotDePasse, changement d'adresse (N), definirPin (N) |
| assistant | L14 | tous (onglet) | **écran réel** | Ryan | assistantEtat (N), assistantMessage (N) |

« Accueil de la fonction » désigne l'écran générique `FeatureScreen`. Il affiche le statut du contrat (« Disponible », « Contrat partiel » ou « En attente de contrat »), les routes attendues et le responsable. Il n'appelle aucune route non publiée et n'affiche aucun texte d'excuse.

## 4. Parcours

- **SG** : Accueil → accès rapides (sessions, renflouement, bilans, historique, membres, épargne), ou onglet Gestion → n'importe quelle fonction → retour.
- **Président, Trésorier, Commissaire** : Tableau de bord, ou onglet Consultation → fonction en lecture seule (badge) → retour.
- **Membre** : Accueil → mon épargne, mes dettes, mon historique, session en cours ; onglet Historique ; onglet Profil.
- **Tous** : onglet Assistant ; Profil → « Se déconnecter » (confirmation) → page de connexion.

## 5. Quand une route est publiée
1. La route est fusionnée dans le backend canonique (`main`).
2. Ajouter sa clé dans `PUBLISHED_NEW_ROUTES` (`src/api/contract.ts`).
3. Les badges disparaissent d'eux-mêmes. Le responsable branche alors son écran (voir `INTEGRATION.md`).
