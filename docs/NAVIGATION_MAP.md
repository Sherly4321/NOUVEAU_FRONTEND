# Carte de navigation — Frontend A

Livrable de la fiche 1, tâche 1. La source de vérité est `src/navigation/featureRegistry.ts` (fonctions et sections), avec `src/navigation/menu.ts` (entrées de navigation par espace).

## 1. Arbre

```
RootNavigator
├─ non connecté ──► Login                     (provisoire — remplacé par Lorenzo Alan, L1)
└─ connecté ─────► AppStack (une seule pile, aucune barre d'onglets)
    ├─ Home         Synthèse / Mon relevé
    ├─ Registre     Registre des opérations / Consultation (sommaire numéroté)
    ├─ Historique   Mon historique (espace membre)
    ├─ Assistant    Conciergerie (L14)
    ├─ Profil       Mon compte
    └─ Feature {key}   fiche d'une fonction, lien « ← Retour »
```

Chaque écran connecté est enveloppé par `AppShell` (`src/components/layout/AppShell.tsx`) :
- **largeur ≥ 820 px** (tablette paysage, bureau) : **rail latéral** anthracite, entrées numérotées en chiffres romains, indicateur or sur l'entrée active, identité et droits en bas ;
- **téléphone** : **barre supérieure** fine (monogramme, entrée courante, « Menu ») qui ouvre un **menu plein écran émeraude**.

L'espace est déduit du **poste renvoyé par le serveur** à la connexion (`src/session/SessionContext.tsx`) :

| Poste serveur | Rôle | Espace |
|---|---|---|
| `SECRETAIRE_GENERAL` | SG | Administration (écriture) |
| `PRESIDENT`, `TRESORIER`, `COMMISSAIRE_AUX_COMPTES` | PR, TR, CAC | Tableau de bord (lecture seule) |
| connexion membre | MB | Espace membre |

## 2. Entrées de navigation par espace

| Espace | I | II | III | IV |
|---|---|---|---|---|
| Administration (SG) | Synthèse | **Registre des opérations** | Conciergerie | Mon compte |
| Tableau de bord (PR, TR, CAC) | Synthèse | **Consultation** (lecture seule) | Conciergerie | Mon compte |
| Membre | Mon relevé | Mon historique | Conciergerie | Mon compte |

La conciergerie (assistant, L14) est accessible depuis **les trois espaces**.

Le registre est organisé en **sections** :
- *Opérations* : membres, inscriptions, sessions, assistances ;
- *Caisses & engagements* : épargne, solidarité, prêts, remboursements, renflouement ;
- *Restitution* : bilans, historique ;
- *Paramétrage* : exercices, paramètres.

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
| monHistorique | L16 | membre (entrée II) | accueil de la fonction | Lorenzo Alan | operationsMembre (N) |
| maSession | L5 | membre | accueil de la fonction | Lorenzo Alan | sessionActive (N) |
| profil | L15 | tous (entrée IV) | identité et déconnexion | Lorenzo Alan | modifierMotDePasse, changement d'adresse (N), definirPin (N) |
| assistant | L14 | tous (entrée III, « Conciergerie ») | **écran réel** | Ryan | assistantEtat (N), assistantMessage (N) |

« Accueil de la fonction » désigne la fiche générique `FeatureScreen`. Il affiche le statut du contrat (« Disponible », « Contrat partiel » ou « En attente de contrat »), les routes attendues et le responsable. Il n'appelle aucune route non publiée et n'affiche aucun texte d'excuse.

## 4. Parcours

- **SG** : Synthèse → entrées du registre (sessions, épargne, renflouement, bilans, historique, membres), ou Registre des opérations → n'importe quelle fonction → « ← Retour ».
- **Président, Trésorier, Commissaire** : Synthèse, ou Consultation → fonction en lecture seule (étiquette) → « ← Retour ».
- **Membre** : Mon relevé → mon épargne, mes dettes, mon historique, session en cours ; Mon historique ; Mon compte.
- **Tous** : Conciergerie ; Mon compte → « Se déconnecter » (confirmation) → page de connexion.

## 5. Quand une route est publiée
1. La route est fusionnée dans le backend canonique (`main`).
2. Ajouter sa clé dans `PUBLISHED_NEW_ROUTES` (`src/api/contract.ts`).
3. Les badges disparaissent d'eux-mêmes. Le responsable branche alors son écran (voir `INTEGRATION.md`).
