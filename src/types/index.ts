export type RevenueType = 'salaire' | 'freelance' | 'business' | 'autre';

export type ExpenseCategory =
  | 'logement'
  | 'nourriture'
  | 'transport'
  | 'sante'
  | 'education'
  | 'tontine'
  | 'mobile_money'
  | 'loisirs'
  | 'vetements'
  | 'autre';

export interface Revenue {
  id: string;
  label: string;
  amount: number;
  type: RevenueType;
  date: string;
}

export interface Expense {
  id: string;
  label: string;
  amount: number;
  category: ExpenseCategory;
  plannedDate: string;
  isPaid: boolean;
  isRecurring: boolean;
}

export interface SavingsGoal {
  id: string;
  label: string;
  targetAmount: number;
  savedAmount: number;
  deadline: string;
  color: string;
}

export interface DayBalance {
  day: number;
  label: string;
  balance: number;
  cumExpenses: number;
}

export interface Suggestion {
  id: string;
  type: 'danger' | 'warning' | 'info' | 'success';
  message: string;
}

export interface CategoryBreakdown {
  category: ExpenseCategory;
  label: string;
  total: number;
  color: string;
}

export interface Rule503020 {
  needs: number;
  wants: number;
  savings: number;
  needsPct: number;
  wantsPct: number;
  savingsPct: number;
}

export interface BudgetAnalysis {
  totalRevenues: number;
  totalExpenses: number;
  totalSavingsTarget: number;
  balance: number;
  status: 'equilibre' | 'excedentaire' | 'deficitaire';
  deficitDay: number | null;
  score: number;
  suggestions: Suggestion[];
  cashFlow: DayBalance[];
  categoryBreakdown: CategoryBreakdown[];
  rule503020: Rule503020;
}

export const REVENUE_TYPE_LABELS: Record<RevenueType, string> = {
  salaire: 'Salaire',
  freelance: 'Freelance',
  business: 'Business / Commerce',
  autre: 'Autre',
};

export const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  logement: 'Logement',
  nourriture: 'Nourriture / Marché',
  transport: 'Transport',
  sante: 'Santé',
  education: 'Éducation',
  tontine: 'Tontine',
  mobile_money: 'Mobile Money',
  loisirs: 'Loisirs',
  vetements: 'Vêtements',
  autre: 'Autre',
};

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  logement: '#2563EB',
  nourriture: '#16A34A',
  transport: '#D97706',
  sante: '#DC2626',
  education: '#7C3AED',
  tontine: '#0891B2',
  mobile_money: '#F59E0B',
  loisirs: '#EC4899',
  vetements: '#6366F1',
  autre: '#9CA3AF',
};

// Needs (besoins essentiels)
export const NEEDS_CATEGORIES: ExpenseCategory[] = [
  'logement', 'nourriture', 'transport', 'sante', 'education', 'mobile_money',
];
// Wants (envies)
export const WANTS_CATEGORIES: ExpenseCategory[] = [
  'loisirs', 'vetements', 'autre',
];
// Savings-like
export const SAVINGS_CATEGORIES: ExpenseCategory[] = ['tontine'];
