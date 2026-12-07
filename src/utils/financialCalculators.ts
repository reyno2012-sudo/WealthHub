import { Holding, InvestmentGoal } from '../types';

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
  const total = calculatePortfolioTotal(holdings);
  if (total === 0) return 0;

  // Weighted historical stress-test drawdown by asset category
  const categoryDrawdownMap: Record<Holding['category'], number> = {
    股票: -28,
    加密资产: -42,
    基金: -16,
    债券: -5,
    '现金/货币基金': -0.5,
    其他: -15
  };

  let weightedDrawdown = 0;
  for (const h of holdings) {
    const weight = (h.quantity * h.currentUnitPrice) / total;
    const dd = categoryDrawdownMap[h.category] ?? -15;
    weightedDrawdown += weight * dd;
  }

  return Math.round(weightedDrawdown);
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
