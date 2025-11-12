'use client';

import { useState, useEffect } from 'react';
import { Plus, Target, TrendingUp, Calendar, User } from 'lucide-react';
import { FoodEntry, UserProfile, DailySummary } from '@/lib/types';
import { 
  loadFromStorage, 
  saveToStorage, 
  STORAGE_KEYS, 
  DEFAULT_USER_PROFILE,
  calculateDailySummary,
  getTodayString,
  formatNumber,
  calculatePercentage
} from '@/lib/utils';
import { AddFoodModal } from './AddFoodModal';
import { MacroCard } from './MacroCard';
import { MealSection } from './MealSection';
import { ProgressRing } from './ProgressRing';

export function FitnessApp() {
  const [entries, setEntries] = useState<FoodEntry[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [currentDate, setCurrentDate] = useState(getTodayString());
  const [isAddFoodOpen, setIsAddFoodOpen] = useState(false);
  const [dailySummary, setDailySummary] = useState<DailySummary | null>(null);

  // Carregar dados do localStorage
  useEffect(() => {
    const savedEntries = loadFromStorage<FoodEntry[]>(STORAGE_KEYS.FOOD_ENTRIES, []);
    const savedProfile = loadFromStorage<UserProfile>(STORAGE_KEYS.USER_PROFILE, DEFAULT_USER_PROFILE);
    
    setEntries(savedEntries);
    setUserProfile(savedProfile);
  }, []);

  // Calcular resumo diário quando dados mudarem
  useEffect(() => {
    const summary = calculateDailySummary(entries, currentDate, userProfile.dailyGoals);
    setDailySummary(summary);
  }, [entries, currentDate, userProfile.dailyGoals]);

  // Salvar entradas no localStorage
  const saveEntries = (newEntries: FoodEntry[]) => {
    setEntries(newEntries);
    saveToStorage(STORAGE_KEYS.FOOD_ENTRIES, newEntries);
  };

  // Adicionar nova entrada de alimento
  const addFoodEntry = (entry: FoodEntry) => {
    const newEntries = [...entries, entry];
    saveEntries(newEntries);
    setIsAddFoodOpen(false);
  };

  // Remover entrada de alimento
  const removeFoodEntry = (entryId: string) => {
    const newEntries = entries.filter(entry => entry.id !== entryId);
    saveEntries(newEntries);
  };

  if (!dailySummary) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando seu app de fitness...</p>
        </div>
      </div>
    );
  }

  const caloriesPercentage = calculatePercentage(dailySummary.consumed.calories, userProfile.dailyGoals.calories);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">FitnessPal Pro</h1>
                <p className="text-sm text-gray-600">Seu companheiro de saúde</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Calendar className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <User className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Resumo de Calorias */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <ProgressRing
                percentage={caloriesPercentage}
                size={120}
                strokeWidth={8}
                color="emerald"
              />
              <div className="text-center mt-2">
                <p className="text-2xl font-bold text-gray-900">
                  {formatNumber(dailySummary.consumed.calories, 0)}
                </p>
                <p className="text-sm text-gray-600">de {userProfile.dailyGoals.calories} kcal</p>
              </div>
            </div>
            
            <div className="flex-1 w-full">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <MacroCard
                  label="Restante"
                  value={formatNumber(dailySummary.remaining.calories, 0)}
                  unit="kcal"
                  color="emerald"
                  icon={Target}
                />
                <MacroCard
                  label="Proteína"
                  value={formatNumber(dailySummary.consumed.protein)}
                  unit="g"
                  color="blue"
                  progress={calculatePercentage(dailySummary.consumed.protein, userProfile.dailyGoals.protein)}
                />
                <MacroCard
                  label="Carboidratos"
                  value={formatNumber(dailySummary.consumed.carbs)}
                  unit="g"
                  color="orange"
                  progress={calculatePercentage(dailySummary.consumed.carbs, userProfile.dailyGoals.carbs)}
                />
                <MacroCard
                  label="Gordura"
                  value={formatNumber(dailySummary.consumed.fat)}
                  unit="g"
                  color="purple"
                  progress={calculatePercentage(dailySummary.consumed.fat, userProfile.dailyGoals.fat)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Seções de Refeições */}
        <div className="space-y-4">
          <MealSection
            title="Café da Manhã"
            meal="breakfast"
            entries={dailySummary.entries.filter(e => e.meal === 'breakfast')}
            onRemoveEntry={removeFoodEntry}
            onAddFood={() => setIsAddFoodOpen(true)}
          />
          
          <MealSection
            title="Almoço"
            meal="lunch"
            entries={dailySummary.entries.filter(e => e.meal === 'lunch')}
            onRemoveEntry={removeFoodEntry}
            onAddFood={() => setIsAddFoodOpen(true)}
          />
          
          <MealSection
            title="Jantar"
            meal="dinner"
            entries={dailySummary.entries.filter(e => e.meal === 'dinner')}
            onRemoveEntry={removeFoodEntry}
            onAddFood={() => setIsAddFoodOpen(true)}
          />
          
          <MealSection
            title="Lanches"
            meal="snacks"
            entries={dailySummary.entries.filter(e => e.meal === 'snacks')}
            onRemoveEntry={removeFoodEntry}
            onAddFood={() => setIsAddFoodOpen(true)}
          />
        </div>

        {/* Botão Flutuante */}
        <button
          onClick={() => setIsAddFoodOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 flex items-center justify-center z-50"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      {/* Modal de Adicionar Alimento */}
      <AddFoodModal
        isOpen={isAddFoodOpen}
        onClose={() => setIsAddFoodOpen(false)}
        onAddFood={addFoodEntry}
        currentDate={currentDate}
      />
    </div>
  );
}