'use client';

import { DiaryEntry } from '../types';
import { Trash2, Edit2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface DiaryItemProps {
  entry: DiaryEntry;
  onEdit: (entry: DiaryEntry) => void;
  onDelete: (entryId: string) => void;
}

export default function DiaryItem({ entry, onEdit, onDelete }: DiaryItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all"
    >
      <div className="flex items-center gap-3">
        <div className="text-3xl flex-shrink-0">{entry.productEmoji}</div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white truncate">
            {entry.productName}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {entry.grams} г • {entry.kcal} ккал
          </p>
          <div className="flex gap-2 text-xs text-gray-500 dark:text-gray-500 mt-1">
            <span>Б: {entry.protein}г</span>
            <span>Ж: {entry.fat}г</span>
            <span>У: {entry.carbs}г</span>
          </div>
        </div>

        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onEdit(entry)}
            className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
            title="Редактировать"
          >
            <Edit2 className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onDelete(entry.id)}
            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
            title="Удалить"
          >
            <Trash2 className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}