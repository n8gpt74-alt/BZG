export interface FoodProduct {
  id: string;
  name: string;
  emoji: string;
  category: string;
  kcalPer100: number;
  proteinPer100: number;
  fatPer100: number;
  carbsPer100: number;
}

export interface DiaryEntry {
  id: string;
  date: string;
  productId: string;
  productName: string;
  productEmoji: string;
  grams: number;
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
  createdAt: string;
}

export interface UserGoals {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface UIState {
  selectedDate: string;
  searchQuery: string;
  selectedCategory: string | null;
}

export interface DailySummary {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
}

export interface ProgressData {
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
}