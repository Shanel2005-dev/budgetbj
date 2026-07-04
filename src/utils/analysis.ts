import type {
  Revenue,
  Expense,
  SavingsGoal,
  BudgetAnalysis,
  DayBalance,
  CategoryBreakdown,
  Suggestion,
  Rule503020,
} from '../types';
import {
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  NEEDS_CATEGORIES,
  WANTS_CATEGORIES,
  SAVINGS_CATEGORIES,
} from '../types';

function daysInMonth(month: string): number {
  const [y, m] = month.split('-').map(Number);
  return new Date(y, m, 0).getDate();
}

function dayOfMonth(dateStr: string): number {
  return new Date(dateStr).getDate();
}

export function analyzeBudget(
  revenues: Revenue[],
  expenses: Expense[],
  savingsGoals: SavingsGoal[],
  month: string,
): BudgetAnalysis {
  const totalRevenues = revenues.reduce((s, r) => s + r.amount, 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const totalSavingsTarget = savingsGoals.reduce((s, g) => s + g.targetAmount, 0);

  const balance = totalRevenues - totalExpenses - totalSavingsTarget;
  const status =
    balance > 0 ? 'excedentaire' : balance < 0 ? 'deficitaire' : 'equilibre';

  // Build day-by-day cash flow
  const days = daysInMonth(month);
  const cashFlow: DayBalance[] = [];
  let running = totalRevenues - totalSavingsTarget;
  let cumExp = 0;
  let deficitDay: number | null = null;

  for (let d = 1; d <= days; d++) {
    const dayExpenses = expenses.filter(
      e => dayOfMonth(e.plannedDate) === d,
    );
    const dayTotal = dayExpenses.reduce((s, e) => s + e.amount, 0);
    running -= dayTotal;
    cumExp += dayTotal;
    if (deficitDay === null && running < 0) deficitDay = d;
    cashFlow.push({
      day: d,
      label: `J${d}`,
      balance: running,
      cumExpenses: cumExp,
    });
  }

  // Category breakdown
  const categoryMap = new Map<string, number>();
  for (const e of expenses) {
    categoryMap.set(e.category, (categoryMap.get(e.category) ?? 0) + e.amount);
  }
  const categoryBreakdown: CategoryBreakdown[] = Array.from(categoryMap.entries())
    .map(([cat, total]) => ({
      category: cat as never,
      label: CATEGORY_LABELS[cat as never],
      total,
      color: CATEGORY_COLORS[cat as never],
    }))
    .sort((a, b) => b.total - a.total);

  // 50/30/20 rule
  const needs = expenses
    .filter(e => NEEDS_CATEGORIES.includes(e.category))
    .reduce((s, e) => s + e.amount, 0);
  const wants = expenses
    .filter(e => WANTS_CATEGORIES.includes(e.category))
    .reduce((s, e) => s + e.amount, 0);
  const savingsExp = expenses
    .filter(e => SAVINGS_CATEGORIES.includes(e.category))
    .reduce((s, e) => s + e.amount, 0) + totalSavingsTarget;

  const rule503020: Rule503020 = {
    needs,
    wants,
    savings: savingsExp,
    needsPct: totalRevenues > 0 ? Math.round((needs / totalRevenues) * 100) : 0,
    wantsPct: totalRevenues > 0 ? Math.round((wants / totalRevenues) * 100) : 0,
    savingsPct: totalRevenues > 0 ? Math.round((savingsExp / totalRevenues) * 100) : 0,
  };

  // Financial score
  let score = 50;
  if (balance > 0) score += 15;
  if (balance < 0) score -= 20;
  if (savingsGoals.length > 0) score += 10;
  if (rule503020.needsPct <= 50) score += 10;
  if (rule503020.savingsPct >= 20) score += 15;
  if (rule503020.needsPct > 70) score -= 10;
  if (totalExpenses === 0) score = 30;
  score = Math.max(0, Math.min(100, score));

  // Suggestions
  const suggestions: Suggestion[] = [];

  if (totalRevenues === 0) {
    suggestions.push({
      id: 's0',
      type: 'warning',
      message: 'Aucun revenu renseigné. Ajoutez vos revenus pour obtenir une analyse complète.',
    });
  }

  if (status === 'deficitaire') {
    suggestions.push({
      id: 's1',
      type: 'danger',
      message: `Déficit de ${Math.abs(balance).toLocaleString()} FCFA ce mois — vos dépenses dépassent vos revenus.`,
    });
  }

  if (deficitDay !== null) {
    suggestions.push({
      id: 's2',
      type: 'danger',
      message: `Votre solde devient négatif à partir du jour ${deficitDay}. Réduisez ou reportez certaines dépenses.`,
    });
  }

  if (savingsGoals.length === 0 && totalRevenues > 0) {
    suggestions.push({
      id: 's3',
      type: 'info',
      message: "Vous n'avez aucun objectif d'épargne. Définissez-en un pour mieux planifier votre avenir.",
    });
  }

  if (rule503020.needsPct > 50) {
    suggestions.push({
      id: 's4',
      type: 'warning',
      message: `Vos dépenses essentielles représentent ${rule503020.needsPct}% de vos revenus (recommandé : 50%).`,
    });
  }

  if (rule503020.savingsPct < 20 && totalRevenues > 0) {
    suggestions.push({
      id: 's5',
      type: 'warning',
      message: `Votre épargne est de ${rule503020.savingsPct}% (recommandé : 20%). Pensez à augmenter vos mises de côté.`,
    });
  }

  if (status === 'excedentaire' && balance > totalRevenues * 0.2) {
    suggestions.push({
      id: 's6',
      type: 'success',
      message: `Excellent ! Vous avez un excédent de ${balance.toLocaleString()} FCFA. Pensez à l'épargner ou investir.`,
    });
  }

  if (status === 'equilibre') {
    suggestions.push({
      id: 's7',
      type: 'info',
      message: 'Budget équilibré. Attention au moindre imprévu — gardez une marge de sécurité.',
    });
  }

  // Check for high single expenses
  const maxExpense = expenses.reduce(
    (max, e) => (e.amount > max.amount ? e : max),
    { amount: 0, label: '' } as Partial<Expense>,
  );
  if (maxExpense.amount && totalExpenses > 0 && maxExpense.amount > totalRevenues * 0.3) {
    suggestions.push({
      id: 's8',
      type: 'warning',
      message: `"${maxExpense.label}" représente plus de 30% de vos revenus. C'est une dépense importante à surveiller.`,
    });
  }

  return {
    totalRevenues,
    totalExpenses,
    totalSavingsTarget,
    balance,
    status,
    deficitDay,
    score,
    suggestions,
    cashFlow,
    categoryBreakdown,
    rule503020,
  };
}

export function formatFCFA(amount: number): string {
  return `${amount.toLocaleString('fr-FR')} FCFA`;
}

export function getCurrentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

export function monthLabel(month: string): string {
  const [y, m] = month.split('-').map(Number);
  const months = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
  ];
  return `${months[m - 1]} ${y}`;
}
