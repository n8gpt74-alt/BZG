'use client';

import { FoodProduct } from '../types';
import ProductCard from './ProductCard';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductListProps {
  products: FoodProduct[];
  onProductClick: (product: FoodProduct) => void;
  searchQuery: string;
}

export default function ProductList({ products, onProductClick, searchQuery }: ProductListProps) {
  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Ничего не найдено
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          Попробуйте изменить запрос или фильтр
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <AnimatePresence>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={() => onProductClick(product)}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}