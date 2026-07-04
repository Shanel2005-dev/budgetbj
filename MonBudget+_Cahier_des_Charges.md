# MonBudget+ — Cahier des Charges

**Version :** 1.0  
**Date :** 30 juin 2026  
**Statut :** Draft  

---

## 1. Présentation du projet

### 1.1 Contexte

La gestion des finances personnelles est un défi quotidien pour une grande partie de la population béninoise. En l'absence d'outils adaptés au contexte local (FCFA, Mobile Money, tontines), les individus gèrent leur budget mentalement ou sur papier, sans visibilité sur leur situation réelle.

### 1.2 Problème résolu

La plupart des gens découvrent qu'ils sont à court d'argent **après** avoir dépensé, et non **avant**. Il n'existe pas de plateforme qui :
- anticipe les difficultés financières en fonction des dépenses planifiées,
- signale les risques de déficit avant qu'ils ne se produisent,
- propose des ajustements concrets et compréhensibles.

### 1.3 Solution

**MonBudget+** est une plateforme web de gestion financière personnelle intelligente. L'utilisateur renseigne ses revenus et ses dépenses prévues (avec dates), et la plateforme analyse automatiquement sa situation pour produire un bilan, des prévisions et des recommandations.

---

## 2. Objectifs

| Objectif | Description |
|----------|-------------|
| **Anticipation** | Permettre à l'utilisateur de voir, avant la fin du mois, à quel moment son budget sera épuisé |
| **Planification** | Aider à répartir intelligemment les dépenses sur le mois |
| **Épargne** | Encourager la constitution d'une épargne structurée |
| **Simplicité** | Interface claire, rapide à prendre en main, sans formation préalable |
| **Localisation** | Adapté au contexte béninois : FCFA, Mobile Money, tontine, marchés |

---

## 3. Périmètre fonctionnel

### 3.1 Module Tableau de bord

- Affichage du **solde restant** du mois en temps réel
- **Jauge budgétaire** : dépenses effectuées vs budget total
- **Badge statut** : Excédentaire / Équilibré / Déficitaire
- **Score financier** (0 à 100) basé sur les bonnes pratiques budgétaires
- **Alertes actives** : liste des avertissements importants
- **Dépenses à venir** : prochaines échéances dans les 7 jours
- **Aperçu rapide** : total revenus, total dépenses, épargne prévue

### 3.2 Module Revenus

- Ajout de revenus avec : libellé, montant, type, date de perception
- Types de revenus supportés :
  - Salaire
  - Freelance / Mission ponctuelle
  - Business / Commerce
  - Autre
- Modification et suppression d'un revenu
- Total des revenus du mois affiché en temps réel

### 3.3 Module Dépenses

- Ajout de dépenses avec : libellé, montant, catégorie, date prévue
- Marquage **payé / non payé**
- Indicateur **récurrent** (loyer, eau, transport...)
- Catégories disponibles :
  - Logement (loyer, eau, électricité)
  - Nourriture / Marché
  - Transport (zémidjan, essence)
  - Santé
  - Éducation
  - Tontine
  - Mobile Money
  - Loisirs
  - Vêtements
  - Autre
- Filtrage par catégorie et par statut (payé / à venir)
- Modification et suppression

### 3.4 Module Analyse

- **Graphe de trésorerie** jour par jour sur le mois en cours
  - Courbe du solde (vert = positif, rouge = négatif)
  - Visualisation du jour où le solde passe en négatif
- **Camembert par catégorie** : répartition visuelle des dépenses
- **Règle 50/30/20** : analyse de la répartition Besoins / Envies / Épargne
- **Mode simulation "Et si…"** : tester l'ajout d'une dépense hypothétique sans la valider, et voir son impact sur la courbe
- **Liste de suggestions intelligentes** détaillées

### 3.5 Module Épargne

- Création d'objectifs d'épargne : libellé, montant cible, montant déjà épargné, date limite
- Barre de progression par objectif
- Le montant cible est automatiquement déduit du budget disponible
- Modification et suppression d'un objectif

### 3.6 Module Historique

- Navigation entre les mois précédents
- Fiche récapitulative par mois : revenus, dépenses, bilan, score
- Comparaison visuelle mois par mois (graphique d'évolution)
- Données persistées localement

---

## 4. Logique d'analyse automatique

### 4.1 Calcul du bilan

```
Bilan = Total Revenus − Total Dépenses − Total Objectifs Épargne
```

| Résultat | Statut |
|----------|--------|
| Bilan > 0 | Excédentaire |
| Bilan = 0 | Équilibré |
| Bilan < 0 | Déficitaire |

### 4.2 Courbe de trésorerie

- Revenus crédités au jour 1 du mois
- Chaque dépense est débitée au jour prévu
- La courbe montre le solde cumulé jour par jour
- Le premier jour où le solde passe en dessous de 0 est signalé comme **Jour de déficit**

### 4.3 Score financier (0–100)

| Condition | Points |
|-----------|--------|
| Bilan positif | +15 |
| Objectif d'épargne défini | +10 |
| Dépenses essentielles ≤ 50% revenus | +10 |
| Épargne ≥ 20% revenus | +15 |
| Bilan négatif | −20 |
| Dépenses essentielles > 70% revenus | −10 |

### 4.4 Suggestions automatiques

La plateforme génère des suggestions contextuelles :

| Déclencheur | Message |
|-------------|---------|
| Déficit prévu | "Déficit de X FCFA — vos dépenses dépassent vos revenus" |
| Jour de déficit détecté | "Votre solde devient négatif à partir du jour J" |
| Pas d'épargne | "Vous n'avez aucun objectif d'épargne ce mois" |
| Besoins > 50% | "Vos dépenses essentielles représentent X% de vos revenus" |
| Épargne < 20% | "Votre épargne est insuffisante (X%)" |
| Grande dépense unique > 30% revenus | "Cette dépense représente plus de 30% de vos revenus" |
| Excédent > 20% revenus | "Excellent ! Vous pouvez épargner davantage" |

---

## 5. Architecture technique

### 5.1 Stack technologique

| Composant | Technologie |
|-----------|-------------|
| Framework UI | React 19 + TypeScript |
| Build tool | Vite 6 |
| CSS | TailwindCSS v4 |
| Graphiques | Recharts |
| État global | Zustand v5 (avec persistance localStorage) |
| Navigation | React Router v7 |
| Formulaires | React Hook Form + Zod |
| Icônes | Lucide React |

### 5.2 Architecture des données

```
Store Zustand (persisté en localStorage)
│
├── currentMonth       "2026-06"
└── months
    └── "2026-06"
        ├── revenues[]        → Revenue[]
        ├── expenses[]        → Expense[]
        └── savingsGoals[]    → SavingsGoal[]
```

### 5.3 Structure du projet

```
src/
├── types/index.ts          — Interfaces TypeScript + constantes
├── store/budgetStore.ts    — Store Zustand global
├── utils/analysis.ts       — Logique d'analyse budgétaire
├── components/
│   ├── Layout.tsx          — Navigation + mise en page
│   └── ...                 — Composants réutilisables
└── pages/
    ├── DashboardPage.tsx
    ├── RevenuesPage.tsx
    ├── ExpensesPage.tsx
    ├── AnalysisPage.tsx
    ├── SavingsPage.tsx
    └── HistoryPage.tsx
```

### 5.4 Modèles de données

```typescript
interface Revenue {
  id: string;
  label: string;
  amount: number;           // en FCFA
  type: 'salaire' | 'freelance' | 'business' | 'autre';
  date: string;             // ISO 8601
}

interface Expense {
  id: string;
  label: string;
  amount: number;           // en FCFA
  category: ExpenseCategory;
  plannedDate: string;      // ISO 8601
  isPaid: boolean;
  isRecurring: boolean;
}

interface SavingsGoal {
  id: string;
  label: string;
  targetAmount: number;     // objectif mensuel en FCFA
  savedAmount: number;      // déjà mis de côté
  deadline: string;         // ISO 8601
  color: string;            // couleur de la barre
}
```

---

## 6. Maquettes fonctionnelles

### 6.1 Tableau de bord

```
┌─────────────────────────────────────────────┐
│  MonBudget+          Juin 2026    [Score 72] │
├─────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────┐  ┌────────┐ │
│  │ Solde restant│  │ Revenus  │  │Dépenses│ │
│  │  38 000 FCFA │  │ 243 000  │  │205 000 │ │
│  │  [Excédent]  │  │          │  │        │ │
│  └──────────────┘  └──────────┘  └────────┘ │
│                                             │
│  Jauge budget [████████░░░░] 84% utilisé    │
│                                             │
│  ⚠ Alertes                                  │
│  · Épargne insuffisante (18%)               │
│  · Dépenses essentielles à 52%             │
│                                             │
│  📅 À venir cette semaine                   │
│  · Tontine — 20 000 FCFA — J15             │
│  · Consultation — 8 000 FCFA — J20         │
└─────────────────────────────────────────────┘
```

### 6.2 Page Analyse

```
┌─────────────────────────────────────────────┐
│  Analyse — Juin 2026                        │
├─────────────────────────────────────────────┤
│  Courbe de trésorerie                       │
│  ┌─────────────────────────────────────┐    │
│  │ ↑ 243k ─────────────╮              │    │
│  │                      ╰──────       │    │
│  │                              ╲     │    │
│  │  J1         J15         J30   ╲    │    │
│  └─────────────────────────────────────┘    │
│                                             │
│  Répartition par catégorie  [camembert]     │
│  Logement 24% │ Nourriture 17% │ Éduc 12%  │
│                                             │
│  Règle 50/30/20                             │
│  Besoins   [████████████] 52% (cible 50%)  │
│  Envies    [████] 17% (cible 30%)          │
│  Épargne   [████] 18% (cible 20%)          │
│                                             │
│  [🔮 Simuler une dépense]                   │
└─────────────────────────────────────────────┘
```

---

## 7. Données de démonstration

Pour illustrer l'application, les données initiales simulent un profil type :

| Poste | Montant |
|-------|---------|
| **Salaire** | 180 000 FCFA |
| **Mission freelance** | 45 000 FCFA |
| **Vente marché** | 18 000 FCFA |
| **Total revenus** | **243 000 FCFA** |
| Loyer | 50 000 FCFA |
| Eau & Électricité (SBEE) | 12 000 FCFA |
| Marché alimentaire | 35 000 FCFA |
| Transport zémidjan | 15 000 FCFA |
| Frais scolaires | 25 000 FCFA |
| Tontine mensuelle | 20 000 FCFA |
| Consultation médicale | 8 000 FCFA |
| Crédit MTN MoMo | 5 000 FCFA |
| Sortie restaurant | 12 000 FCFA |
| Habits enfants | 10 000 FCFA |
| **Total dépenses** | **192 000 FCFA** |
| Objectif épargne (téléphone) | 30 000 FCFA |
| Objectif épargne (voyage) | 15 000 FCFA |
| **Bilan** | **+6 000 FCFA** |

---

## 8. Contraintes et exigences

### 8.1 Fonctionnelles
- Toutes les données sont **persistées localement** (localStorage) — aucun backend requis
- L'application fonctionne **hors ligne** (PWA future)
- La devise est exclusivement en **FCFA**
- Les dates utilisent le **calendrier grégorien**, mois par mois

### 8.2 Non-fonctionnelles
- Temps de chargement initial < 2 secondes
- Interface **responsive** : mobile first (320px → desktop)
- **0 erreur TypeScript** à la compilation
- Accessibilité : contrastes suffisants, labels sur tous les champs

### 8.3 Hors périmètre (v1)
- Authentification / comptes utilisateurs
- Synchronisation cloud
- Notifications push
- Import de relevés bancaires
- Multi-devises

---

## 9. Roadmap

| Phase | Contenu | Statut |
|-------|---------|--------|
| **Phase 1** | Types, Store, Logique d'analyse | À faire |
| **Phase 2** | Tableau de bord + Navigation | À faire |
| **Phase 3** | Pages Revenus + Dépenses | À faire |
| **Phase 4** | Page Analyse + Graphiques | À faire |
| **Phase 5** | Page Épargne + Historique | À faire |
| **Phase 6** | Tests, polish UI, build final | À faire |

---

## 10. Glossaire

| Terme | Définition |
|-------|------------|
| **Bilan** | Différence entre revenus et dépenses + épargne prévue |
| **Jour de déficit** | Premier jour du mois où le solde cumulé devient négatif |
| **Score financier** | Note de 0 à 100 évaluant la santé budgétaire |
| **Règle 50/30/20** | Répartition idéale : 50% besoins, 30% envies, 20% épargne |
| **Simulation** | Test d'une dépense hypothétique sans impact sur le budget réel |
| **Tontine** | Cotisation collective mensuelle courante au Bénin |
| **SBEE** | Société Béninoise d'Énergie Électrique |
| **Zémidjan** | Taxi-moto, moyen de transport principal à Cotonou et Parakou |

---

*Document rédigé dans le cadre du développement de MonBudget+ — plateforme de gestion financière personnelle adaptée au contexte béninois.*
