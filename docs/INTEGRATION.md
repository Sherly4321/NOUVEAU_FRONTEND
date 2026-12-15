# Intégration des écrans de Lorenzo Alan et de Rosy

La fondation (Ryan) fournit la navigation, les composants, le client API et la gestion des erreurs. Chaque écran métier vient se brancher dessus **sans modifier la navigation**.

## 1. Brancher un écran sur une fonction
1. Créer l'écran, par exemple `src/screens/admin/SessionsScreen.tsx` (Rosy) ou `src/screens/member/MonEpargneScreen.tsx` (Lorenzo Alan). Il reçoit la prop `feature` :
   ```tsx
   import type { Feature } from "../../navigation/featureRegistry";
   export default function SessionsScreen({ feature }: { feature: Feature }) { … }
   ```
2. L'enregistrer dans `src/navigation/screenRegistry.ts` :
   ```ts
   import SessionsScreen from "../screens/admin/SessionsScreen";
   export const FEATURE_SCREENS = { parametres: ParametresPilotScreen, sessions: SessionsScreen };
   ```
3. C'est tout : le hub, l'accueil et les accès rapides ouvrent désormais l'écran réel.

Les clés disponibles sont listées dans `featureRegistry.ts` (`membres`, `inscriptions`, `solidarite`, `sessions`, `exercices`, `prets`, `remboursements`, `assistances`, `epargne`, `renflouement`, `bilans`, `historique`, `parametres`, `monEpargne`, `mesDettes`, `monHistorique`, `maSession`, `profil`). Une fonction manquante s'ajoute dans ce même fichier.

## 2. Appeler le serveur
```ts
import { callRoute } from "../../api/client";
const sessions = await callRoute<Session[]>("sessions", { query: { exerciceId } });
await callRoute("cloturerSession", { params: { id } });
```
- Seules les routes de `src/api/contract.ts` sont appelables. Une route « N » non publiée lève une erreur claire et n'émet **aucun appel réseau**.
- **Ne jamais écrire d'URL** dans un écran. Ne jamais renommer une route : l'évolution du contrat passe par le chef de groupe (contrat §10).

## 3. Modèle d'écran
Prendre `src/screens/pilot/ParametresPilotScreen.tsx` comme modèle :
```tsx
const query = useQuery({ queryKey: ["sessions"], queryFn: () => callRoute("sessions") });
const { showError, showReadOnly, errorElement } = useServerError();
const { isReadOnly, user } = useSession();

<Screen header={<ScreenHeader title={feature.label} color={feature.color} icon={feature.icon} />}>
  <AsyncContent isLoading={query.isLoading} error={query.error} onRetry={query.refetch} isEmpty={…}>
    …
  </AsyncContent>
  {errorElement}
</Screen>
```
Pour une écriture :
```ts
if (isReadOnly) return showReadOnly(ROLE_LABELS[user.role]);   // jamais d'écriture pour PR, TR, CAC
try {
  await callRoute("creerSession", { body });
  await query.refetch();                                         // relecture avant d'annoncer le succès
} catch (e) {
  showError(e, "Création impossible");
}
```
Pour une action irréversible : `ConfirmDialog destructive`, en affichant d'abord la simulation du serveur quand elle existe (clôture d'exercice, renflouement).

## 4. Pour Lorenzo Alan : session et connexion
- `src/session/SessionContext.tsx` est **provisoire**. Remplacer son implémentation par le mécanisme validé par Milene (jeton signé, stockage sécurisé, renouvellement, déconnexion serveur, PIN), en **gardant l'interface** `SessionValue` : `user`, `espace`, `token`, `isReadOnly`, `connecter`, `deconnecter`.
- Le client API envoie déjà `Authorization: Bearer <token>` dès que `token` est renseigné. Il déconnecte aussi l'utilisateur sur un 401.
- `src/screens/auth/LoginScreen.tsx` est provisoire et peut être remplacé librement.
- Le profil (`ProfileScreen`) contient l'identité et la déconnexion. Les formulaires mot de passe, adresse et PIN vont dans un écran enregistré sous la clé `profil`, ou directement dans `ProfileScreen`.

## 5. Règles à respecter (PA-02 §4)
- Aucun calcul financier dans l'écran : afficher les valeurs du serveur.
- Aucun texte d'indisponibilité : utiliser le badge « En attente de contrat ».
- Président, Trésorier et Commissaire : **aucune** action d'écriture proposée.
- Chaque livraison fournit la correspondance écran → service → route, et le résultat d'appel observé.
