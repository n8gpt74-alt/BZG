'use client';

import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { format, addDays, subDays, isToday } from 'date-fns';
import { ru } from 'date-fns/locale';

interface DateSwitcherProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

export default function DateSwitcher({ selectedDate, onDateChange }: DateSwitcherProps) {
  const [showPicker, setShowPicker] = useState(false);

  const date = selectedDate ? new Date(selectedDate) : new Date();

  const handlePrevDay = () => {
    const newDate = subDays(date, 1);
    onDateChange(newDate.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const newDate = addDays(date, 1);
    onDateChange(newDate.toISOString().split('T')[0]);
  };

  const handleToday = () => {
    const today = new Date();
    onDateChange(today.toISOString().split('T')[0]);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-purple-500" />
          <div className="flex items-center gap-2">
            {isToday(date) ? (
              <span className="text-lg font-bold text-purple-600 dark:text-purple-400">
                Сегодня
              </span>
            ) : (
              <>
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  {format(date, 'd', { locale: ru })}
                </span>
                <span className="text-lg font-medium text-gray-600 dark:text-gray-400">
                  {format(date, 'MMMM', { locale: ru })}
                </span>
                <span className="text-lg font-medium text-gray-600 dark:text-gray-400">
                  {format(date, 'yyyy', { locale: ru })}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleToday}
            className="px-3 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg text-sm font-medium hover:bg-purple-200 dark:hover:bg-purple-900/50 transition-colors"
          >
            Сегодня
          </motion.button>
          
          <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <motion.button
              whileHover={{ backgroundColor: 'rgba(168, 85, 247, 0.1)' }}
              whileTap={{ scale: 0.9 }}
              onClick={handlePrevDay}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            
            <motion.button
              whileHover={{ backgroundColor: 'rgba(168, 85, 247, 0.1)' }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowPicker(!showPicker)}
              className="px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              <Calendar className="w-5 h-5" />
            </motion.button>
            
            <motion.button
              whileHover={{ backgroundColor: 'rgba(168, 85, 247, 0.1)' }}
              whileTap={{ scale: 0.9 }}
              onClick={handleNextDay}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {showPicker && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4"
        >
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => {
              onDateChange(e.target.value);
              setShowPicker(false);
            }}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </motion.div>
      )}
    </div>
  );
}