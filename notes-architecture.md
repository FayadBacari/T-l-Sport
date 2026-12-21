# Liste des problèmes identifiés


### Données dans le composant
- Les données doivent être dans un dossier à part (Data).

### Différents composants codés entièrement dans le fichier App
- Un composant écrit entièrement n'a rien à faire dans le fichier App.

### Utilisation de `any` à supprimer
- Par bonne pratique, il faut exclure les `any` du typage des éléments.

### useEffect lourd dans la page App.tsx
- La logique doit être séparée.

### console.log à retirer
- Les `console.log` doivent être enlevés.

### Les calculs et autres opérations
- Les opérations doivent être faites dans un fichier à part.

### Code répétitif
- Des parties de code peuvent être écrites sous forme de composants.

### Séparation de l'UI
- Le code UI doit être dans une page séparée.

### Le routing
- Le code de routing doit être dans un fichier dédié.



## Nouvelle structure projet envisagé.


### Schéma projet
src/
├── main.tsx
├── index.css
├── App.tsx                        → uniquement pour le routing
├── types.ts
├── data/
│   └── olympics.json              → les données
├── hooks/
│   └── useOlympics.ts             → chargement des données
├── utils/
│   └── stats.ts                   → calcul des totaux
├── components/
│   ├── Indicator.tsx              → la carte « titre + chiffre »
│   ├── Loading.tsx                → Écran de chargement
│   ├── MedalsPieChart.tsx         → graphique de l'accueil
│   └── MedalsLineChart.tsx        → graphique d'un pays
└── pages/
    ├── Home.tsx
    └── CountryPage.tsx
