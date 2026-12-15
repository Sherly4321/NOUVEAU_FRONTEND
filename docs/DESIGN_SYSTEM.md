# Design system — Frontend A · identité « Registre »

Livrable de la fiche 1, tâches 3 et 4. Le frontend A adopte une identité de **banque privée / livre de comptes**, en **rupture complète** avec le frontend B. Jetons de style : `src/theme/tokens.ts`. Polices : `src/theme/fonts.ts` et `assets/fonts/`. Composants : `src/components/ui/`. Mise en page : `src/components/layout/`.

Captures de référence : `docs/captures/`.

## 1. Rupture avec le frontend B

| | Frontend B | Frontend A « Registre » |
|---|---|---|
| Palette | bleu vif, blanc, dégradés | émeraude profond, anthracite, papier crème, filets or et cuivre |
| Typographie | police système | **DM Serif Display** (titres, montants) + **Manrope** (texte) ; libellés en capitales espacées |
| Navigation | barre d'onglets en bas | **rail latéral** (≥ 820 px) ; **barre supérieure + menu plein écran** sur téléphone |
| En-têtes | bandeau coloré pleine largeur | en-tête éditorial : surtitre, grand titre serif, filet or |
| Fonctions | grille de tuiles à icônes | **sommaire numéroté** par sections, en lignes de registre |
| Surfaces | cartes arrondies, ombres | feuillets à angles vifs, filets fins, **aucune ombre** |
| Boutons | arrondis, pleins bleus | rectangles, capitales espacées, flèche « → » |
| Badges | pilules colorées | étiquettes carrées en contour, façon tampon |
| Connexion | carte centrée | écran partagé : panneau émeraude de marque et formulaire sur papier |

## 2. Jetons
| Famille | Valeurs |
|---|---|
| `PALETTE` | ink #15191C · emerald #0E3B2E · gold #B08D4C · copper #A4643A · paper #F4EFE4 · sheet #FBF8F1 · line #D9CFBA · bordeaux #7A2631 · ochre #A8741A · slate #5B6670 · pine #1F6B4F |
| `COLORS` | rôles : primary (émeraude), accent (or), background (feuillet), surface (papier), text, textSecondary, success, error, warning, pending, outage, border… |
| `SECTION_COLORS` | opérations (émeraude), caisses (or), restitution (cuivre), paramétrage (ardoise), membre, transverse |
| `FONTS` | serif, serifItalic, sans, sansSemi, sansBold |
| `TYPOGRAPHY` | display 40 · title 30 · subtitle 21 (serif) · quote (serif italique) · body 15 · caption 13 · label 11 et eyebrow 11 (capitales espacées) · figure (serif, chiffres tabulaires) · index |
| `SPACING` | xs 4 · sm 8 · md 16 · lg 24 · xl 40 · xxl 64 |
| `RADIUS` | none 0 · sm 2 · md 3 · lg 4 |
| `RULE` | hair · thin 1 · gold 2 |
| `BREAKPOINTS` | compact < 360 · tablet ≥ 600 · rail ≥ 820 · desktop ≥ 1100 |

**Règles** :
- aucune valeur hexadécimale hors de `src/theme/` ;
- pour une transparence, utiliser `withAlpha(couleur, "1A")` ;
- les couleurs d'état ne servent jamais de décoration.

## 3. Polices
DM Serif Display (Regular et Italic) et Manrope (Regular, SemiBold et Bold, instances fixes tirées de la police variable), sous **licence SIL OFL** (fichiers `assets/fonts/OFL-*.txt`). Elles sont chargées au démarrage par `useAppFonts()`. En cas d'échec, l'application démarre avec les polices du système.

## 4. Composants
| Composant | Style |
|---|---|
| `Button` | rectangle, capitales espacées ; primary anthracite avec « → » or ; secondary contour or ; danger bordeaux ; ghost lien souligné or ; `loading` empêche le double clic |
| `TextField` | libellé en capitales, saisie **soulignée** (pas d'encadré) ; le filet passe à l'or au focus |
| `Card` | feuillet crème à filet fin ; `accentColor` ajoute un filet de tête |
| `StatusBadge` | étiquette carrée en contour (● ○ ◇ ◆ ✕) ; `inverse` pour fond sombre |
| `LedgerRow` | ligne de registre : numéro serif or, intitulé serif, description, `meta` (statut sous la description), `value` à droite, « → » |
| `Figure` | montant : libellé en capitales, valeur serif à chiffres tabulaires |
| `Loader` | filet or qui court sur une ligne |
| `EmptyState` | page vierge : tiret or, titre serif italique |
| `ConfirmDialog` / `ModalCard` | feuillet crème à filet or ; surtitre « Confirmation » ou « Action à confirmer » |
| `ServerErrorView` | **affichage d'erreur unique**, en avis à code (E1 Saisie, E2 Règle, E3 Droits, E4 Service) ; modes inline, block, modal |
| `AsyncContent` | enchaîne chargement → erreur → vide → succès |
| `ScreenHeader` | en-tête éditorial : lien « ← Retour », surtitre, titre display, filet de couleur, chapeau, étiquettes |
| `Screen` | page « document » : fond papier, marges, largeur de lecture limitée (920 px) |
| `AppShell` (layout) | rail latéral anthracite numéroté en chiffres romains, ou barre supérieure + menu plein écran émeraude |
| `useServerError()` | `showError`, `showInvalid`, `showBusiness`, `showReadOnly`, `{errorElement}` |

Les noms et les props des composants sont **inchangés** depuis la première fondation : les écrans de Lorenzo Alan et de Rosy n'ont rien à adapter.

## 5. Erreur unique (fiche 1, tâche 6)
| Code | Catégorie | Déclencheur | Réessayer |
|---|---|---|---|
| E1 · Saisie | invalid | 400 avec `details` ou erreurs de champ ; saisie refusée | non |
| E2 · Règle | business | 409, 422, 404, 400 métier, `success:false`, route non publiée | non |
| E3 · Droits | forbidden | 401, 403 ; écriture en lecture seule | non |
| E4 · Service | outage | pas de réponse, délai dépassé, 5xx | **oui** |

À la connexion, un 401 est affiché comme « Identifiants refusés » (E2), et non comme un manque de droits.

## 6. Règles d'usage
- Pas d'`Alert.alert`, qui ne fonctionne pas sur le web : utiliser `ConfirmDialog` et `useServerError`.
- Un succès ne s'affiche qu'après la réponse du serveur et la relecture.
- Aucun calcul financier dans un composant.
- Une fonction non publiée porte l'étiquette « En attente de contrat », jamais un texte d'excuse.
