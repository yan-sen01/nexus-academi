'use client';

import { Plus, Trash2, Coffee, Sun, Moon, Cookie } from 'lucide-react';
import { FoodEntry } from '@/lib/types';
import { formatNumber } from '@/lib/utils';

interface MealSectionProps {
  title: string;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'snacks';
  entries: FoodEntry[];
  onRemoveEntry: (entryId: string) => void;
  onAddFood: () => void;
}

const mealIcons = {
  breakfast: Coffee,
  lunch: Sun,
  dinner: Moon,
  snacks: Cookie
};

const mealColors = {
  breakfast: 'text-orange-600 bg-orange-50',
  lunch: 'text-yellow-600 bg-yellow-50',
  dinner: 'text-indigo-600 bg-indigo-50',
  snacks: 'text-pink-600 bg-pink-50'
};

export function MealSection({ title, meal, entries, onRemoveEntry, onAddFood }: MealSectionProps) {
  const Icon = mealIcons[meal];
  const colorClass = mealColors[meal];
  
  const totalCalories = entries.reduce((sum, entry) => sum + entry.calories, 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colorClass}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-600">
                {formatNumber(totalCalories, 0)} kcal • {entries.length} {entries.length === 1 ? 'item' : 'itens'}
              </p>
            </div>
          </div>
          
          <button
            onClick={onAddFood}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Adicionar
          </button>
        </div>
      </div>

      {/* Entries */}
      <div className="divide-y">
        {entries.length === 0 ? (
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 mb-2">Nenhum alimento adicionado</p>
            <p className="text-sm text-gray-400">Clique em "Adicionar" para começar</p>
          </div>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <div>
                      <h4 className="font-medium text-gray-900">{entry.foodName}</h4>
                      <p className="text-sm text-gray-600">
                        {entry.quantity}x {entry.serving}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                    <span>{formatNumber(entry.calories, 0)} kcal</span>
                    <span>{formatNumber(entry.protein)}g proteína</span>
                    <span>{formatNumber(entry.carbs)}g carbs</span>
                    <span>{formatNumber(entry.fat)}g gordura</span>
                  </div>
                </div>
                
                <button
                  onClick={() => onRemoveEntry(entry.id)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}