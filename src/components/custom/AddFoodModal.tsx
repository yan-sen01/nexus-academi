'use client';

import { useState } from 'react';
import { X, Search, Plus } from 'lucide-react';
import { FoodEntry, Food } from '@/lib/types';
import { COMMON_FOODS, generateId, getTodayString } from '@/lib/utils';

interface AddFoodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddFood: (entry: FoodEntry) => void;
  currentDate: string;
}

export function AddFoodModal({ isOpen, onClose, onAddFood, currentDate }: AddFoodModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedMeal, setSelectedMeal] = useState<'breakfast' | 'lunch' | 'dinner' | 'snacks'>('breakfast');

  if (!isOpen) return null;

  const filteredFoods = COMMON_FOODS.filter(food =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddFood = () => {
    if (!selectedFood) return;

    const entry: FoodEntry = {
      id: generateId(),
      foodId: selectedFood.id,
      foodName: selectedFood.name,
      calories: selectedFood.calories * quantity,
      protein: selectedFood.protein * quantity,
      carbs: selectedFood.carbs * quantity,
      fat: selectedFood.fat * quantity,
      fiber: selectedFood.fiber * quantity,
      serving: selectedFood.serving,
      quantity,
      meal: selectedMeal,
      date: currentDate,
      timestamp: Date.now()
    };

    onAddFood(entry);
    
    // Reset form
    setSelectedFood(null);
    setQuantity(1);
    setSearchTerm('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">Adicionar Alimento</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {!selectedFood ? (
            <>
              {/* Search */}
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar alimentos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                />
              </div>

              {/* Food List */}
              <div className="space-y-2">
                {filteredFoods.map((food) => (
                  <button
                    key={food.id}
                    onClick={() => setSelectedFood(food)}
                    className="w-full p-4 text-left border border-gray-200 rounded-xl hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">{food.name}</h3>
                        <p className="text-sm text-gray-600">{food.serving}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                          <span>{food.calories} kcal</span>
                          <span>{food.protein}g proteína</span>
                          <span>{food.carbs}g carbs</span>
                          <span>{food.fat}g gordura</span>
                        </div>
                      </div>
                      <Plus className="w-5 h-5 text-emerald-600" />
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Selected Food Details */}
              <div className="bg-emerald-50 rounded-xl p-4 mb-6">
                <h3 className="font-semibold text-emerald-900 mb-2">{selectedFood.name}</h3>
                <p className="text-sm text-emerald-700 mb-3">{selectedFood.serving}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div>
                    <span className="text-emerald-600 font-medium">Calorias</span>
                    <p className="text-emerald-900 font-semibold">{selectedFood.calories * quantity}</p>
                  </div>
                  <div>
                    <span className="text-emerald-600 font-medium">Proteína</span>
                    <p className="text-emerald-900 font-semibold">{(selectedFood.protein * quantity).toFixed(1)}g</p>
                  </div>
                  <div>
                    <span className="text-emerald-600 font-medium">Carboidratos</span>
                    <p className="text-emerald-900 font-semibold">{(selectedFood.carbs * quantity).toFixed(1)}g</p>
                  </div>
                  <div>
                    <span className="text-emerald-600 font-medium">Gordura</span>
                    <p className="text-emerald-900 font-semibold">{(selectedFood.fat * quantity).toFixed(1)}g</p>
                  </div>
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantidade
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(0.5, quantity - 0.5))}
                    className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(0.1, parseFloat(e.target.value) || 0.1))}
                    step="0.5"
                    min="0.1"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 0.5)}
                    className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Meal Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Refeição
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {[
                    { value: 'breakfast', label: 'Café da Manhã' },
                    { value: 'lunch', label: 'Almoço' },
                    { value: 'dinner', label: 'Jantar' },
                    { value: 'snacks', label: 'Lanches' }
                  ].map((meal) => (
                    <button
                      key={meal.value}
                      onClick={() => setSelectedMeal(meal.value as any)}
                      className={`p-3 text-sm font-medium rounded-lg transition-colors ${
                        selectedMeal === meal.value
                          ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300'
                          : 'bg-gray-50 text-gray-700 border-2 border-transparent hover:bg-gray-100'
                      }`}
                    >
                      {meal.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50">
          <div className="flex gap-3">
            {selectedFood ? (
              <>
                <button
                  onClick={() => setSelectedFood(null)}
                  className="flex-1 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Voltar
                </button>
                <button
                  onClick={handleAddFood}
                  className="flex-1 px-4 py-2 text-white bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all"
                >
                  Adicionar à {selectedMeal === 'breakfast' ? 'Café da Manhã' : 
                              selectedMeal === 'lunch' ? 'Almoço' : 
                              selectedMeal === 'dinner' ? 'Jantar' : 'Lanches'}
                </button>
              </>
            ) : (
              <button
                onClick={onClose}
                className="w-full px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}