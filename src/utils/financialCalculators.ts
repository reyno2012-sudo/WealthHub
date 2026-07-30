import { Holding, InvestmentGoal, FinancialProfile } from '../types';

export function calculatePortfolioTotal(holdings: Holding[]): number {
  return holdings.reduce((sum, h) => sum + h.quantity * h.currentUnitPrice, 0);
}

export function calculateCategoryBreakdown(holdings: Holding[]) {
  const total = calculatePortfolioTotal(holdings);
  if (total === 0) return [];

  const map: Record<string, number> = {};
  holdings.forEach(h => {
    map[h.category] = (map[h.category] || 0) + h.quantity * h.currentUnitPrice;
  });

  return Object.entries(map).map(([category, amount]) => ({
    category,
    amount,
    percentage: Math.round((amount / total) * 100)
  }));
}

export function calculateStockRatio(holdings: Holding[]): number {
  const total = calculatePortfolioTotal(holdings);
  if (total === 0) return 0;
  const stockValue = holdings
    .filter(h => h.category === '股票')
    .reduce((sum, h) => sum + h.quantity * h.currentUnitPrice, 0);
  return Math.round((stockValue / total) * 100);
}

export function calculateMaxDrawdownEstimate(holdings: Holding[]): number {
  // Simple heuristic max drawdown based on asset mix
  const stockRatio = calculateStockRatio(holdings) / 100;
  // Stock max drawdown baseline approx -30% to -45%, funds -15%, bonds -5%, cash 0%
  const estimate = stockRatio * -28 + (1 - stockRatio) * -8;
  return Math.round(estimate);
}

export function calculateGoalProgress(holdings: Holding[], goal: InvestmentGoal): number {
  const total = calculatePortfolioTotal(holdings);
  if (!goal.targetAmount || goal.targetAmount === 0) return 0;
  return Math.min(100, Math.round((total / goal.targetAmount) * 100));
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency: 'CNY',
    maximumFractionDigits: 0
  }).format(value);
}
