'use client';

import { DailySummary, ProgressData } from '../types';
import { motion } from 'framer-motion';
import { Flame, Beef, Droplets, Wheat } from 'lucide-react';

interface SummaryPanelProps {
  summary: DailySummary;
  progress: ProgressData;
  goals: { kcal: number; protein: number; fat: number; carbs: number };
}

interface NutrientBarProps {
  label: string;
  current: number;
  goal: number;
  progress: number;
  color: string;
  icon: React.ReactNode;
  unit: string;
}

function NutrientBar({ label, current, goal, progress, color, icon, unit }: NutrientBarProps) {
  const isOver = progress > 100;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </span>
        </div>
        <span className={`text-sm font-bold ${isOver ? 'text-orange-500' : 'text-gray-900 dark:text-white'}`}>
          {current} / {goal} {unit}
        </span>
      </div>
      <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: Math.min(progress, 100) }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className={`absolute top-0 left-0 h-full rounded-full ${isOver ? 'bg-orange-500' : 'bg-gradient-to-r ' + color}`}
        />
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-right">
        {progress.toFixed(0)}%
      </div>
    </motion.div>
  );
}

export default function SummaryPanel({ summary, progress, goals }: SummaryPanelProps) {
  return (
    <div className="space-y-3">
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-lg font-bold text-gray-900 dark:text-white"
      >
        Сводка за день
      </motion.h2>
      
      <NutrientBar
        label="Калории"
        current={summary.kcal}
        goal={goals.kcal}
        progress={progress.kcal}
        color="bg-orange-500"
        icon={<Flame className="w-4 h-4 text-white" />}
        unit="ккал"
      />
      
      <NutrientBar
        label="Белки"
        current={summary.protein}
        goal={goals.protein}
        progress={progress.protein}
        color="bg-blue-500"
        icon={<Beef className="w-4 h-4 text-white" />}
        unit="г"
      />
      
      <NutrientBar
        label="Жиры"
        current={summary.fat}
        goal={goals.fat}
        progress={progress.fat}
        color="bg-red-500"
        icon={<Droplets className="w-4 h-4 text-white" />}
        unit="г"
      />
      
      <NutrientBar
        label="Углеводы"
        current={summary.carbs}
        goal={goals.carbs}
        progress={progress.carbs}
        color="bg-green-500"
        icon={<Wheat className="w-4 h-4 text-white" />}
        unit="г"
      />
    </div>
  );
}