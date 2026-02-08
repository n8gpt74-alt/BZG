'use client';

import { useState, useEffect } from 'react';
import { FoodProduct } from '../types';
import { X, Plus, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { calculateNutrition, validateGrams } from '../lib/nutrition';

interface AddEntryModalProps {
  product: FoodProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onAdd: (productId: string, grams: number) => void;
}

export default function AddEntryModal({ product, isOpen, onClose, onAdd }: AddEntryModalProps) {
  const [grams, setGrams] = useState<string>('100');
  const [error, setError] = useState<string>('');
  const [preview, setPreview] = useState(calculateNutrition(100, 0, 0, 0, 0));

  useEffect(() => {
    if (product) {
      const g = parseInt(grams) || 0;
      const nutrition = calculateNutrition(
        g,
        product.kcalPer100,
        product.proteinPer100,
        product.fatPer100,
        product.carbsPer100
      );
      setPreview(nutrition);
    }
  }, [grams, product]);

  useEffect(() => {
    if (isOpen) {
      setGrams('100');
      setError('');
    }
  }, [isOpen]);

  const handleAdd = () => {
    const g = parseInt(grams);
    
    if (!validateGrams(g)) {
      setError('Введите количество от 1 до 5000 г');
      return;
    }
    
    if (!product) {
      setError('Продукт не выбран');
      return;
    }
    
    onAdd(product.id, g);
    onClose();
  };

  if (!isOpen || !product) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 w-full max-w-md shadow-2xl"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="text-4xl">{product.emoji}</div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {product.name}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {product.category}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Количество (г)
              </label>
              <input
                type="number"
                value={grams}
                onChange={(e) => {
                  setGrams(e.target.value);
                  setError('');
                }}
                min="1"
                max="5000"
                className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-lg font-semibold text-center"
              />
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-500 text-sm mt-2"
                >
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </motion.div>
              )}
            </div>

            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
                Питательная ценность:
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    {preview.kcal}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">ккал</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {preview.protein}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">белок (г)</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                    {preview.fat}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">жир (г)</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {preview.carbs}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">угл. (г)</div>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleAdd}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
            >
              <Plus className="w-5 h-5" />
              Добавить в дневник
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}