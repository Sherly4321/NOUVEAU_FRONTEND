# Design system — Frontend A

Livrable de la fiche 1, tâches 3 et 4. Les jetons de style sont dans `src/theme/tokens.ts`, les composants dans `src/components/ui/` (importés depuis `src/components/ui`).

## 1. Jetons
| Famille | Contenu |
|---|---|
| `COLORS` | marque (primary #2563EB), fonds, textes, états (success, error, warning, pending, info, outage), fonds d'état (`successBg`…), bordures |
| `ACCENTS` | couleurs d'identité des modules (icônes, en-têtes) — **jamais** pour un état |
| `TYPOGRAPHY` | display 32, title 20, subtitle 18, body 16, bodyStrong 16, caption 14, label 12 |
| `SPACING` | xs 4 · sm 8 · md 16 · lg 24 · xl 32 · xxl 48 |
| `RADIUS` | sm 8 · md 12 · lg 16 · xl 20 · full |
| `SHADOWS` | card, raised |
| `TOUCH_MIN` | 44 : cible tactile minimale |
| `BREAKPOINTS` | compact < 360 · tablette ≥ 600 · bureau ≥ 900 |

**Règle** : aucune valeur hexadécimale en dehors de `tokens.ts`. Pour une couleur avec transparence, utiliser `withAlpha(couleur, "1A")`.

## 2. Responsive
`useResponsive()` renvoie `gridColumns` (2, 3 ou 4), `pagePadding` (8, 16 ou 32) et `contentMaxWidth` (1100 sur bureau). Le composant `Screen` les applique automatiquement.

## 3. Composants
| Composant | Rôle |
|---|---|
| `Button` | variantes primary, secondary, danger, ghost ; tailles md et sm ; `loading` empêche le double clic |
| `TextField` | libellé, aide, erreur, champ obligatoire |
| `Card` | surface, cliquable, liseré de couleur |
| `StatusBadge` | publiee, en_attente_contrat, lecture_seule, ecriture, succes, refus, en_attente, info |
| `Loader` / `EmptyState` | chargement / absence de données |
| `ConfirmDialog` | confirmation des actions critiques (fonctionne sur le web, contrairement à `Alert.alert`) |
| `ServerErrorView` | **affichage d'erreur unique** (voir §4), en modes inline, block et modal |
| `AsyncContent` | enchaîne les états chargement → erreur → vide → succès |
| `ScreenHeader` | en-tête ; `variant="stack"` affiche le retour, `"tab"` ne l'affiche pas |
| `Screen` | corps de page responsive |
| `useServerError()` | `showError`, `showInvalid`, `showBusiness`, `showReadOnly` et `{errorElement}` |

## 4. Erreur unique (fiche 1, tâche 6)
`src/errors/classifyServerError.ts` lit l'erreur renvoyée par le client API. Il comprend le format du contrat (§5 : `code`, `message`, `details`) et l'actuel `{success:false, message}`.

| Catégorie | Déclencheur | Titre | Réessayer |
|---|---|---|---|
| invalid | 400 avec `details` ou erreurs de champ ; saisie refusée | Entrée invalide | non |
| business | 409, 422, 404, 400 métier, `success:false`, route non publiée | Opération refusée | non |
| forbidden | 401, 403 ; écriture en lecture seule | Droit insuffisant | non |
| outage | pas de réponse, délai dépassé, 5xx, API non configurée | Service injoignable | **oui** |

Les messages techniques (exception, SQL, pile d'appels…) ne sont jamais montrés à l'utilisateur.

## 5. Règles d'usage
- Les données passent par `useQuery` et `AsyncContent`. Les opérations passent par `useServerError`. Jamais d'`Alert.alert`.
- Un succès ne s'affiche qu'**après** la réponse du serveur, suivie d'une relecture (contrat §2, règle 4).
- Aucune règle de calcul financier dans un composant : on n'affiche que ce que le serveur renvoie.
- Une fonction dont la route n'est pas publiée affiche `StatusBadge status="en_attente_contrat"`, jamais un texte d'excuse.
