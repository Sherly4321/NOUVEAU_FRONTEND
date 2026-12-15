# Mutuelle Mobile 2 — Frontend A

Frontend A du projet Mutuelle Mobile 2, aussi appelé « interface refondue ». C'est le second client du **backend canonique commun** (`mutuelle_web/Backend_Mutuelle` du dépôt `Dyleur/MUTUELLE_MOBILE2_2026`). Il utilise le **contrat API commun**, sans route inventée et sans calcul financier côté client.

| Partie | Responsable | Lots |
|---|---|---|
| Fondation : navigation, composants communs, erreurs, client API, assistant | DEFO TAKOUKAM Ryan | L14, transverse |
| Connexion, code PIN, espace membre, profil | ESSIANE ESSA'A Lorenzo Alan | L1, L10, L15, L16 |
| Écrans d'administration (SG) et de consultation (Président, Trésorier) | DONANG DONGMO Rosy | L2 à L13 |

Technologie : Expo SDK 54, React Native 0.81, TypeScript (strict), React Navigation 7, TanStack Query, axios. C'est la même pile que le frontend B.

## Démarrer
```bash
npm install
cp .env.example .env          # puis ajuster l'adresse du backend si besoin
npm run web                   # navigateur : http://localhost:19006
npx expo start                # téléphone : scanner le QR code avec Expo Go
```
- **Navigateur, sur le même poste** : `EXPO_PUBLIC_API_BASE_URL=http://localhost:8080`.
- **Téléphone** : `EXPO_PUBLIC_API_BASE_URL=http://<IP_LAN_DU_PC>:8080`. Le téléphone et le PC doivent être sur le même Wi-Fi.
- Après une modification du `.env`, relancer avec `npx expo start --clear`.
- **Ne jamais placer de secret** derrière le préfixe `EXPO_PUBLIC_` (contrat §3). La clé de l'assistant reste sur le serveur.

Le backend se lance depuis `mutuelle_web/Backend_Mutuelle` (`./mvnw spring-boot:run`, avec Java 21), **sur une base de test isolée**.

## Vérifier
```bash
npm run typecheck                     # TypeScript strict
npx expo export --platform web        # le bundle se construit
```

## Documentation
- [docs/NAVIGATION_MAP.md](docs/NAVIGATION_MAP.md) : espaces, rail et menu, parcours, fonctions.
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) : identité « Registre », jetons, polices, composants, erreur unique.
- [docs/INTEGRATION.md](docs/INTEGRATION.md) : **comment Lorenzo Alan et Rosy branchent leurs écrans**.
- [docs/PREUVE_LIVRAISON.md](docs/PREUVE_LIVRAISON.md) : contrôles exécutés et recette.
