import { DiaryEntry, UserGoals, UIState } from '../types';

const STORAGE_KEYS = {
  ENTRIES: 'calorieapp:v1:entries',
  GOALS: 'calorieapp:v1:goals',
  UI: 'calorieapp:v1:ui',
};

const DEFAULT_GOALS: UserGoals = {
  kcal: 2000,
  protein: 150,
  fat: 70,
  carbs: 200,
};

const DEFAULT_UI: UIState = {
  selectedDate: new Date().toISOString().split('T')[0],
  searchQuery: '',
  selectedCategory: null,
};

function safeGet<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') {
    return defaultValue;
  }

  try {
    const item = window.localStorage.getItem(key);
    if (item === null) {
      return defaultValue;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return defaultValue;
  }
}

function safeSet<T>(key: string, value: T): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
    return false;
  }
}

export function getEntries(): DiaryEntry[] {
  return safeGet<DiaryEntry[]>(STORAGE_KEYS.ENTRIES, []);
}

export function setEntries(entries: DiaryEntry[]): boolean {
  return safeSet(STORAGE_KEYS.ENTRIES, entries);
}

export function addEntry(entry: DiaryEntry): boolean {
  const entries = getEntries();
  entries.push(entry);
  return setEntries(entries);
}

export function updateEntry(entryId: string, updatedEntry: DiaryEntry): boolean {
  const entries = getEntries();
  const index = entries.findIndex((e) => e.id === entryId);
  if (index === -1) {
    return false;
  }
  entries[index] = updatedEntry;
  return setEntries(entries);
}

export function deleteEntry(entryId: string): boolean {
  const entries = getEntries();
  const filtered = entries.filter((e) => e.id !== entryId);
  if (filtered.length === entries.length) {
    return false;
  }
  return setEntries(filtered);
}

export function getGoals(): UserGoals {
  return safeGet<UserGoals>(STORAGE_KEYS.GOALS, DEFAULT_GOALS);
}

export function setGoals(goals: UserGoals): boolean {
  return safeSet(STORAGE_KEYS.GOALS, goals);
}

export function getUI(): UIState {
  return safeGet<UIState>(STORAGE_KEYS.UI, DEFAULT_UI);
}

export function setUI(ui: Partial<UIState>): boolean {
  const current = getUI();
  return safeSet(STORAGE_KEYS.UI, { ...current, ...ui });
}

export function exportData(): string {
  const data = {
    entries: getEntries(),
    goals: getGoals(),
    ui: getUI(),
    exportDate: new Date().toISOString(),
    version: '1.0',
  };
  return JSON.stringify(data, null, 2);
}

export function importData(jsonString: string): { success: boolean; error?: string } {
  try {
    const data = JSON.parse(jsonString);
    
    if (!data.entries || !data.goals || !data.ui) {
      return { success: false, error: 'Invalid data format' };
    }
    
    setEntries(data.entries);
    setGoals(data.goals);
    setUI(data.ui);
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export function clearAllData(): void {
  if (typeof window === 'undefined') {
    return;
  }
  
  try {
    window.localStorage.removeItem(STORAGE_KEYS.ENTRIES);
    window.localStorage.removeItem(STORAGE_KEYS.GOALS);
    window.localStorage.removeItem(STORAGE_KEYS.UI);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
}