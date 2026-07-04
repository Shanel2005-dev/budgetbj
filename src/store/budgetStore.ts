import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Revenue, Expense, SavingsGoal } from '../types';
import { getCurrentMonth } from '../utils/analysis';

interface MonthData {
  revenues: Revenue[];
  expenses: Expense[];
  savingsGoals: SavingsGoal[];
}

interface BudgetStore {
  currentMonth: string;
  months: Record<string, MonthData>;

  setCurrentMonth: (month: string) => void;

  // Revenues
  addRevenue: (r: Revenue) => void;
  updateRevenue: (id: string, r: Partial<Revenue>) => void;
  deleteRevenue: (id: string) => void;

  // Expenses
  addExpense: (e: Expense) => void;
  updateExpense: (id: string, e: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  togglePaid: (id: string) => void;

  // Savings
  addSavingsGoal: (g: SavingsGoal) => void;
  updateSavingsGoal: (id: string, g: Partial<SavingsGoal>) => void;
  deleteSavingsGoal: (id: string) => void;

  // Getters
  getCurrentData: () => MonthData;
}

const emptyMonth = (): MonthData => ({
  revenues: [],
  expenses: [],
  savingsGoals: [],
});

function uid(): string {
  return Math.random().toString(36).slice(2, 9);
}

// Seed realistic mock data for current month
function seedMonth(month: string): MonthData {
  const [y, m] = month.split('-').map(Number);
  const d = (day: number) => `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return {
    revenues: [
      { id: uid(), label: 'Salaire mensuel', amount: 180000, type: 'salaire', date: d(1) },
      { id: uid(), label: 'Mission freelance web', amount: 45000, type: 'freelance', date: d(5) },
      { id: uid(), label: 'Vente produits marché', amount: 18000, type: 'business', date: d(10) },
    ],
    expenses: [
      { id: uid(), label: 'Loyer appartement', amount: 50000, category: 'logement', plannedDate: d(1), isPaid: true, isRecurring: true },
      { id: uid(), label: 'Eau & Électricité SBEE', amount: 12000, category: 'logement', plannedDate: d(3), isPaid: true, isRecurring: true },
      { id: uid(), label: 'Marché alimentaire', amount: 35000, category: 'nourriture', plannedDate: d(5), isPaid: false, isRecurring: true },
      { id: uid(), label: 'Transport zémidjan', amount: 15000, category: 'transport', plannedDate: d(1), isPaid: false, isRecurring: true },
      { id: uid(), label: 'Frais scolaires enfants', amount: 25000, category: 'education', plannedDate: d(8), isPaid: false, isRecurring: false },
      { id: uid(), label: 'Tontine mensuelle', amount: 20000, category: 'tontine', plannedDate: d(15), isPaid: false, isRecurring: true },
      { id: uid(), label: 'Consultation médecin', amount: 8000, category: 'sante', plannedDate: d(20), isPaid: false, isRecurring: false },
      { id: uid(), label: 'Crédit MTN MoMo', amount: 5000, category: 'mobile_money', plannedDate: d(12), isPaid: false, isRecurring: false },
      { id: uid(), label: 'Sortie restaurant famille', amount: 12000, category: 'loisirs', plannedDate: d(25), isPaid: false, isRecurring: false },
      { id: uid(), label: 'Habits enfants', amount: 10000, category: 'vetements', plannedDate: d(18), isPaid: false, isRecurring: false },
    ],
    savingsGoals: [
      { id: uid(), label: 'Téléphone Samsung', targetAmount: 30000, savedAmount: 12000, deadline: d(28), color: '#2563EB' },
      { id: uid(), label: "Voyage fin d'année", targetAmount: 15000, savedAmount: 5000, deadline: d(28), color: '#16A34A' },
    ],
  };
}

export const useBudgetStore = create<BudgetStore>()(
  persist(
    (set, get) => ({
      currentMonth: getCurrentMonth(),
      months: { [getCurrentMonth()]: seedMonth(getCurrentMonth()) },

      setCurrentMonth: (month) => {
        set(s => ({
          currentMonth: month,
          months: s.months[month] ? s.months : { ...s.months, [month]: emptyMonth() },
        }));
      },

      getCurrentData: () => {
        const { months, currentMonth } = get();
        return months[currentMonth] ?? emptyMonth();
      },

      addRevenue: (r) =>
        set(s => ({
          months: {
            ...s.months,
            [s.currentMonth]: {
              ...s.months[s.currentMonth],
              revenues: [...(s.months[s.currentMonth]?.revenues ?? []), r],
            },
          },
        })),

      updateRevenue: (id, patch) =>
        set(s => ({
          months: {
            ...s.months,
            [s.currentMonth]: {
              ...s.months[s.currentMonth],
              revenues: s.months[s.currentMonth].revenues.map(r =>
                r.id === id ? { ...r, ...patch } : r,
              ),
            },
          },
        })),

      deleteRevenue: (id) =>
        set(s => ({
          months: {
            ...s.months,
            [s.currentMonth]: {
              ...s.months[s.currentMonth],
              revenues: s.months[s.currentMonth].revenues.filter(r => r.id !== id),
            },
          },
        })),

      addExpense: (e) =>
        set(s => ({
          months: {
            ...s.months,
            [s.currentMonth]: {
              ...s.months[s.currentMonth],
              expenses: [...(s.months[s.currentMonth]?.expenses ?? []), e],
            },
          },
        })),

      updateExpense: (id, patch) =>
        set(s => ({
          months: {
            ...s.months,
            [s.currentMonth]: {
              ...s.months[s.currentMonth],
              expenses: s.months[s.currentMonth].expenses.map(e =>
                e.id === id ? { ...e, ...patch } : e,
              ),
            },
          },
        })),

      deleteExpense: (id) =>
        set(s => ({
          months: {
            ...s.months,
            [s.currentMonth]: {
              ...s.months[s.currentMonth],
              expenses: s.months[s.currentMonth].expenses.filter(e => e.id !== id),
            },
          },
        })),

      togglePaid: (id) =>
        set(s => ({
          months: {
            ...s.months,
            [s.currentMonth]: {
              ...s.months[s.currentMonth],
              expenses: s.months[s.currentMonth].expenses.map(e =>
                e.id === id ? { ...e, isPaid: !e.isPaid } : e,
              ),
            },
          },
        })),

      addSavingsGoal: (g) =>
        set(s => ({
          months: {
            ...s.months,
            [s.currentMonth]: {
              ...s.months[s.currentMonth],
              savingsGoals: [...(s.months[s.currentMonth]?.savingsGoals ?? []), g],
            },
          },
        })),

      updateSavingsGoal: (id, patch) =>
        set(s => ({
          months: {
            ...s.months,
            [s.currentMonth]: {
              ...s.months[s.currentMonth],
              savingsGoals: s.months[s.currentMonth].savingsGoals.map(g =>
                g.id === id ? { ...g, ...patch } : g,
              ),
            },
          },
        })),

      deleteSavingsGoal: (id) =>
        set(s => ({
          months: {
            ...s.months,
            [s.currentMonth]: {
              ...s.months[s.currentMonth],
              savingsGoals: s.months[s.currentMonth].savingsGoals.filter(g => g.id !== id),
            },
          },
        })),
    }),
    { name: 'budgetbj-store' },
  ),
);

export function genId(): string {
  return Math.random().toString(36).slice(2, 9);
}
