import { DiaryEntry, DailySummary, ProgressData } from '../types';

export interface NutritionValues {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
}

export function calculateNutrition(
  grams: number,
  kcalPer100: number,
  proteinPer100: number,
  fatPer100: number,
  carbsPer100: number
): NutritionValues {
  const ratio = grams / 100;
  
  return {
    kcal: Math.round(kcalPer100 * ratio),
    protein: Number((proteinPer100 * ratio).toFixed(1)),
    fat: Number((fatPer100 * ratio).toFixed(1)),
    carbs: Number((carbsPer100 * ratio).toFixed(1)),
  };
}

export function calculateDailySummary(entries: DiaryEntry[]): DailySummary {
  return entries.reduce(
    (acc, entry) => ({
      kcal: acc.kcal + entry.kcal,
      protein: Number((acc.protein + entry.protein).toFixed(1)),
      fat: Number((acc.fat + entry.fat).toFixed(1)),
      carbs: Number((acc.carbs + entry.carbs).toFixed(1)),
    }),
    { kcal: 0, protein: 0, fat: 0, carbs: 0 }
  );
}

export function calculateProgress(
  summary: DailySummary,
  goals: { kcal: number; protein: number; fat: number; carbs: number }
): ProgressData {
  const calculatePercent = (current: number, goal: number): number => {
    if (!goal || isNaN(goal) || goal <= 0) return 0;
    if (isNaN(current) || current < 0) return 0;
    return Math.min((current / goal) * 100, 100);
  };

  return {
    kcal: calculatePercent(summary.kcal, goals.kcal),
    protein: calculatePercent(summary.protein, goals.protein),
    fat: calculatePercent(summary.fat, goals.fat),
    carbs: calculatePercent(summary.carbs, goals.carbs),
  };
}

export function validateGrams(grams: number): boolean {
  return !isNaN(grams) && grams >= 1 && grams <= 5000;
}

export function validateGoals(goals: {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
}): boolean {
  const isValidNumber = (value: number) => !isNaN(value) && value >= 0 && value <= 10000;
  return (
    isValidNumber(goals.kcal) &&
    isValidNumber(goals.protein) &&
    isValidNumber(goals.fat) &&
    isValidNumber(goals.carbs)
  );
}

export function formatNumber(value: number, decimals: number = 0): string {
  return value.toFixed(decimals);
}

export function formatGrams(grams: number): string {
  if (grams >= 1000) {
    return `${(grams / 1000).toFixed(1)} кг`;
  }
  return `${Math.round(grams)} г`;
}