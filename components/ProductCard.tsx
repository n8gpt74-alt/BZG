'use client';

import { FoodProduct } from '../types';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: FoodProduct;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all cursor-pointer border border-transparent hover:border-purple-300 dark:hover:border-purple-700"
    >
      <div className="flex items-start gap-3">
        <div className="text-4xl flex-shrink-0">{product.emoji}</div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white truncate mb-1">
            {product.name}
          </h3>
          <p className="text-xs text-purple-500 dark:text-purple-400 font-medium mb-2">
            {product.category}
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-400">
            <div>
              <span className="text-gray-900 dark:text-white font-medium">
                {product.kcalPer100}
              </span>{' '}
              ккал
            </div>
            <div>
              <span className="text-gray-900 dark:text-white font-medium">
                {product.proteinPer100}г
              </span>{' '}
              белок
            </div>
            <div>
              <span className="text-gray-900 dark:text-white font-medium">
                {product.fatPer100}г
              </span>{' '}
              жир
            </div>
            <div>
              <span className="text-gray-900 dark:text-white font-medium">
                {product.carbsPer100}г
              </span>{' '}
              угл.
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}