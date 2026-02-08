'use client';

import { DiaryEntry } from '../types';
import DiaryItem from './DiaryItem';
import { motion, AnimatePresence } from 'framer-motion';

interface DiaryListProps {
  entries: DiaryEntry[];
  onEdit: (entry: DiaryEntry) => void;
  onDelete: (entryId: string) => void;
}

export default function DiaryList({ entries, onEdit, onDelete }: DiaryListProps) {
  if (entries.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Нет записей на сегодня
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Добавьте продукты из каталога, чтобы начать отслеживание
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence mode="popLayout">
        {entries.map((entry) => (
          <DiaryItem
            key={entry.id}
            entry={entry}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}