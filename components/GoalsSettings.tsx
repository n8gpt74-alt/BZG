'use client';

import { useState } from 'react';
import { UserGoals } from '../types';
import { Settings, Save, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface GoalsSettingsProps {
  goals: UserGoals;
  onSave: (goals: UserGoals) => void;
}

export default function GoalsSettings({ goals, onSave }: GoalsSettingsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tempGoals, setTempGoals] = useState<UserGoals>(goals);
  const [showToast, setShowToast] = useState(false);
  const [errors, setErrors] = useState<{ kcal?: string; protein?: string; fat?: string; carbs?: string }>({});

  const handleOpen = () => {
    setTempGoals(goals);
    setErrors({});
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const validate = (field: keyof UserGoals, value: number): boolean => {
    if (isNaN(value) || value < 0 || value > 10000) {
      setErrors(prev => ({ ...prev, [field]: 'Значение должно быть от 0 до 10000' }));
      return false;
    }
    setErrors(prev => ({ ...prev, [field]: undefined }));
    return true;
  };

  const handleSave = () => {
    const isValid = 
      validate('kcal', tempGoals.kcal) &&
      validate('protein', tempGoals.protein) &&
      validate('fat', tempGoals.fat) &&
      validate('carbs', tempGoals.carbs);

    if (isValid) {
      onSave(tempGoals);
      setIsOpen(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleOpen}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
      >
        <Settings className="w-5 h-5" />
        Настроить цели
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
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
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Дневные цели
                </h2>
                <button
                  onClick={handleClose}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Калории (ккал)
                  </label>
                  <input
                    type="number"
                    value={tempGoals.kcal}
                    onChange={(e) => {
                      const value = parseFloat(e.target.value) || 0;
                      setTempGoals({ ...tempGoals, kcal: value });
                      validate('kcal', value);
                    }}
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  {errors.kcal && (
                    <p className="text-red-500 text-sm mt-1">{errors.kcal}</p>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Белки (г)
                    </label>
                    <input
                      type="number"
                      value={tempGoals.protein}
                      onChange={(e) => {
                        const value = parseFloat(e.target.value) || 0;
                        setTempGoals({ ...tempGoals, protein: value });
                        validate('protein', value);
                      }}
                      className="w-full px-3 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-center"
                    />
                    {errors.protein && (
                      <p className="text-red-500 text-xs mt-1">{errors.protein}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Жиры (г)
                    </label>
                    <input
                      type="number"
                      value={tempGoals.fat}
                      onChange={(e) => {
                        const value = parseFloat(e.target.value) || 0;
                        setTempGoals({ ...tempGoals, fat: value });
                        validate('fat', value);
                      }}
                      className="w-full px-3 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-center"
                    />
                    {errors.fat && (
                      <p className="text-red-500 text-xs mt-1">{errors.fat}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Углеводы (г)
                    </label>
                    <input
                      type="number"
                      value={tempGoals.carbs}
                      onChange={(e) => {
                        const value = parseFloat(e.target.value) || 0;
                        setTempGoals({ ...tempGoals, carbs: value });
                        validate('carbs', value);
                      }}
                      className="w-full px-3 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 text-center"
                    />
                    {errors.carbs && (
                      <p className="text-red-500 text-xs mt-1">{errors.carbs}</p>
                    )}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSave}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
                >
                  <Save className="w-5 h-5" />
                  Сохранить
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 z-50"
          >
            <Check className="w-5 h-5" />
            Цели сохранены!
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}