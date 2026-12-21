# Architecture front-end — TéléSport

Dashboard des Jeux Olympiques (React 19, TypeScript, Vite, Tailwind, React Router, Chart.js).
Ce document décrit comment le code est organisé et pourquoi, pour qu'un nouveau développeur s'y retrouve rapidement.

## 1. Pourquoi cette architecture ?

À l'origine, `App.tsx` contenait tout : données, chargement, calculs, affichage et routing.
Chaque fichier a maintenant **une seule responsabilité**, ce qui rend le code plus lisible, plus facile à tester et à faire évoluer.

## 2. Arborescence

```
src/
├── main.tsx                  Point d'entrée : affiche <App />
├── index.css                 Styles globaux (Tailwind, police)
├── App.tsx                   Routing uniquement
├── types.ts                  Interfaces TypeScript (Country, Participation, IndicatorData)
├── data/
│   └── olympics.json         Données mockées (réponse simulée du back-end)
├── hooks/
│   └── useData.ts            Seul point d'accès aux données
├── utils/
│   └── stats.ts              Fonctions de calcul (totaux, nombre d'éditions)
├── components/
│   ├── Indicators.tsx        Liste de cartes « titre + chiffre »
│   ├── Loading.tsx           Écran de chargement
│   ├── MedalsPieChart.tsx    Graphique en camembert
│   └── MedalsLineChart.tsx   Graphique en courbe
└── pages/
    ├── Home.tsx              Dashboard (route `/`)
    └── CountryPage.tsx       Détail d'un pays (route `/country/:id`)
```

## 3. Routes

| URL | Page | Contenu |
|---|---|---|
| `/` | `Home` | Indicateurs globaux et camembert des médailles par pays |
| `/country/:id` | `CountryPage` | Indicateurs du pays et courbe des médailles par édition |

Si l'`id` ne correspond à aucun pays, la page affiche « Pays introuvable ».

## 4. Composants : « smart » et « dumb »

**Smart (pages)** : elles appellent le hook, gèrent le chargement, préparent les données et assemblent les composants.

| Fichier | Rôle |
|---|---|
| `Home` | Récupère les pays, calcule les indicateurs, affiche `Indicators` et `MedalsPieChart` |
| `CountryPage` | Lit l'`id` dans l'URL, trouve le pays, affiche `Indicators` et `MedalsLineChart` |

**Dumb (composants)** : ils reçoivent des props et affichent. Ils ne connaissent ni le hook ni les données du projet.

| Fichier | Props | Rôle |
|---|---|---|
| `Indicators` | `indicators`, `centered?` | Affiche une carte par indicateur avec `.map()` |
| `MedalsPieChart` | `labels`, `values` | Dessine le camembert |
| `MedalsLineChart` | `labels`, `values` | Dessine la courbe |
| `Loading` | aucune | Écran affiché pendant le chargement |

## 5. Le hook `useData`

```ts
const { data, loading } = useData()
```

- `data` : liste des pays (`Country[]`), vide tant que le chargement n'est pas terminé.
- `loading` : `true` pendant le chargement, puis `false`.

Aujourd'hui, il lit `data/olympics.json` après un délai de 500 ms qui simule un appel réseau.
**Les pages et composants n'importent jamais le JSON directement : tout passe par ce hook.**

## 6. Calculs : `utils/stats.ts`

Fonctions pures, sans React : `getTotalMedals`, `getTotalAthletes`, `getTotalEditions`.

## 7. Flux de données

```
olympics.json → useData → pages (Home, CountryPage) → Indicators / graphiques
```

1. La page appelle `useData()` et affiche `Loading` tant que `loading` vaut `true`.
2. Les données arrivent, la page se réaffiche.
3. Elle calcule ce dont elle a besoin avec `utils/stats.ts`.
4. Elle transmet le résultat aux composants par les props.

## 8. Préparation à une future API REST

Seul `useData.ts` devra changer :

- le `setTimeout` et l'import du JSON seront remplacés par un `fetch` vers l'API ;
- on ajoutera un état `error` à côté de `data` et `loading` ;
- les pages continueront de recevoir `data` et `loading`, et les composants ne changeront pas.

## 9. Règles à respecter

- Pas de `any` : les données sont typées avec `types.ts`.
- Pas de données écrites en dur dans les composants.
- Pas d'accès aux données en dehors de `hooks/`.
- Un composant par fichier.
- Pas de `console.log` dans le code livré.

## 10. Limites actuelles

- `useData` ne gère pas encore les erreurs.
- Chaque page qui appelle `useData` recharge les données.
- Le clic sur un pays du camembert n'ouvre pas encore sa page.
