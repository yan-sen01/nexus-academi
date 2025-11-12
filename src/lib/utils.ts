import { Food, FoodEntry, UserProfile, DailySummary, DailyGoals } from './types';

// Banco de dados de alimentos comum
export const COMMON_FOODS: Food[] = [
  {
    id: '1',
    name: 'Arroz Branco Cozido',
    calories: 130,
    protein: 2.7,
    carbs: 28,
    fat: 0.3,
    fiber: 0.4,
    serving: '100g'
  },
  {
    id: '2',
    name: 'Peito de Frango Grelhado',
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    fiber: 0,
    serving: '100g'
  },
  {
    id: '3',
    name: 'Feijão Preto Cozido',
    calories: 132,
    protein: 8.9,
    carbs: 23,
    fat: 0.5,
    fiber: 8.7,
    serving: '100g'
  },
  {
    id: '4',
    name: 'Banana',
    calories: 89,
    protein: 1.1,
    carbs: 23,
    fat: 0.3,
    fiber: 2.6,
    serving: '1 unidade média (118g)'
  },
  {
    id: '5',
    name: 'Aveia',
    calories: 389,
    protein: 16.9,
    carbs: 66,
    fat: 6.9,
    fiber: 10.6,
    serving: '100g'
  },
  {
    id: '6',
    name: 'Ovo Cozido',
    calories: 155,
    protein: 13,
    carbs: 1.1,
    fat: 11,
    fiber: 0,
    serving: '1 unidade grande (50g)'
  },
  {
    id: '7',
    name: 'Batata Doce Assada',
    calories: 86,
    protein: 1.6,
    carbs: 20,
    fat: 0.1,
    fiber: 3,
    serving: '100g'
  },
  {
    id: '8',
    name: 'Salmão Grelhado',
    calories: 208,
    protein: 25,
    carbs: 0,
    fat: 12,
    fiber: 0,
    serving: '100g'
  },
  {
    id: '9',
    name: 'Maçã',
    calories: 52,
    protein: 0.3,
    carbs: 14,
    fat: 0.2,
    fiber: 2.4,
    serving: '1 unidade média (182g)'
  },
  {
    id: '10',
    name: 'Iogurte Grego Natural',
    calories: 59,
    protein: 10,
    carbs: 3.6,
    fat: 0.4,
    fiber: 0,
    serving: '100g'
  }
];

// Utilitários para localStorage
export const STORAGE_KEYS = {
  FOOD_ENTRIES: 'fitnessPal_foodEntries',
  USER_PROFILE: 'fitnessPal_userProfile',
  CUSTOM_FOODS: 'fitnessPal_customFoods'
};

export function saveToStorage<T>(key: string, data: T): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data));
  }
}

export function loadFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return defaultValue;
      }
    }
  }
  return defaultValue;
}

// Perfil padrão do usuário
export const DEFAULT_USER_PROFILE: UserProfile = {
  name: 'Usuário',
  age: 30,
  weight: 70,
  height: 170,
  activityLevel: 'moderate',
  goal: 'maintain',
  dailyGoals: {
    calories: 2000,
    protein: 150,
    carbs: 250,
    fat: 67,
    fiber: 25
  }
};

// Utilitários de data
export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function getTodayString(): string {
  return formatDate(new Date());
}

export function isToday(dateString: string): boolean {
  return dateString === getTodayString();
}

// Cálculo de resumo diário
export function calculateDailySummary(
  entries: FoodEntry[],
  date: string,
  goals: DailyGoals
): DailySummary {
  const dayEntries = entries.filter(entry => entry.date === date);
  
  const consumed = dayEntries.reduce(
    (acc, entry) => ({
      calories: acc.calories + entry.calories,
      protein: acc.protein + entry.protein,
      carbs: acc.carbs + entry.carbs,
      fat: acc.fat + entry.fat,
      fiber: acc.fiber + entry.fiber
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  const remaining = {
    calories: Math.max(0, goals.calories - consumed.calories),
    protein: Math.max(0, goals.protein - consumed.protein),
    carbs: Math.max(0, goals.carbs - consumed.carbs),
    fat: Math.max(0, goals.fat - consumed.fat),
    fiber: Math.max(0, goals.fiber - consumed.fiber)
  };

  return {
    date,
    consumed,
    remaining,
    entries: dayEntries
  };
}

// Gerador de ID único
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Formatação de números
export function formatNumber(num: number, decimals: number = 1): string {
  return num.toFixed(decimals);
}

// Cálculo de porcentagem
export function calculatePercentage(consumed: number, goal: number): number {
  if (goal === 0) return 0;
  return Math.min(100, (consumed / goal) * 100);
}