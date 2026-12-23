# Architecture front-end — TéléSport


## 1. Pourquoi cette architecture ?

Le but de ma mission c'est de rendre ce projet plus maintenable et moin chaotique voici maintenant ce que je pense être la meilleur architecture pour ce genre de projet.

## 2. Arborescence

src/
├── main.tsx                  Point d'entrée 
├── index.css                 Styles globaux 
├── App.tsx                   Routing uniquement
├── types.ts                  Fichier de typage
├── data/
│   └── olympics.json         Fichier Data
├── hooks/
│   └── useData.ts            Point d'accès aux données
├── utils/
│   └── stats.ts              Fichier de calcule.
├── components/
│   ├── Indicators.tsx        Liste de cartes 
│   ├── Loading.tsx           Écran de chargement
│   ├── MedalsPieChart.tsx    Graphique en camembert
│   └── MedalsLineChart.tsx   Graphique en courbe
└── pages/
    ├── Home.tsx              Dashboard 
    └── CountryPage.tsx       La page détail


## 3. Routes

| URL            | Page          | Contenu                                                 |
|----------------|---------------|---------------------------------------------------------|
| `/`            | `Home`        | Indicateurs globaux et camembert des médailles par pays |
| `/country/:id` | `CountryPage` | Indicateurs du pays et courbe des médailles par édition |


## 4. Les composants et leurs rôles

J'ai séparé les fichiers en deux types : les « smart » et les « dumb ».

- Les composants « smart » (les pages)

Ils vont chercher les données avec le hook `useData` et les envoient aux autres composants.

- `Home` : récupère les pays, calcule les chiffres et affiche les indicateurs et le camembert.
- `CountryPage` : lit l'id dans l'adresse, trouve le pays et affiche ses indicateurs et sa courbe.

### Les composants « dumb »

Ils reçoivent des informations (les props) et ils les affichent. Ils ne vont jamais chercher de données eux-mêmes.

- `Indicators` : affiche les cartes avec un titre et un chiffre.
- `MedalsPieChart` : affiche le camembert.
- `MedalsLineChart` : affiche la courbe.
- `Loading` : affiche l'écran de chargement.

## 5. Le hook `useData`

Le hook est dans `hooks/useData.ts`. C'est lui qui s'occupe de récupérer les données.

const { data, loading } = useData()

- `data` : liste des pays (`Country[]`), vide tant que le chargement n'est pas terminé.
- `loading` : `true` pendant le chargement, puis `false`.

Aujourd'hui, il lit `data/olympics.json` après un délai de 500 ms qui simule un appel réseau.

Toutes les pages passent par ce hook pour avoir les données. Aucune page ne lit le fichier JSON directement.

## 6. Lancer le projet

Il faut avoir Node.js 22 (ou plus) installé.

1. Installer les dépendances :

npm install

2. Lancer le serveur de développement :

npm run dev

3. Ouvrir [http://localhost:5173] dans le navigateur.

Autres commandes :

- `npm run build` : construit le projet pour la production.
- `npm run lint` : vérifie la qualité du code. 
