'use client';

import { useState, useEffect } from 'react';
import { DiaryEntry } from '../types';
import { X, Save, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { validateGrams } from '../lib/nutrition';

interface EditEntryModalProps {
  entry: DiaryEntry | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (entryId: string, grams: number) => void;
}

export default function EditEntryModal({ entry, isOpen, onClose, onSave }: EditEntryModalProps) {
  const [grams, setGrams] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (entry && isOpen) {
      setGrams(entry.grams.toString());
      setError('');
    }
  }, [entry, isOpen]);

  const handleSave = () => {
    const g = parseInt(grams);
    
    if (!validateGrams(g)) {
      setError('Введите количество от 1 до 5000 г');
      return;
    }
    
    if (!entry) {
      setError('Запись не выбрана');
      return;
    }
    
    onSave(entry.id, g);
    onClose();
  };

  if (!isOpen || !entry) return null;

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
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Редактировать запись
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {entry.productName} {entry.productEmoji}
              </p>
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
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Было:</span>
                  <span className="ml-2 font-semibold text-gray-900 dark:text-white">
                    {entry.grams} г
                  </span>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Станет:</span>
                  <span className="ml-2 font-semibold text-purple-600 dark:text-purple-400">
                    {grams} г
                  </span>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
            >
              <Save className="w-5 h-5" />
              Сохранить изменения
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}