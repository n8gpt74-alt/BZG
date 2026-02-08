'use client';

import { useState, useEffect, useMemo } from 'react';
import { FoodProduct, DiaryEntry } from '../types';
import { products } from '../data/products';
import { 
  getEntries, setEntries, addEntry, updateEntry, deleteEntry, 
  getGoals, setGoals, getUI, setUI 
} from '../lib/storage';
import { calculateNutrition, calculateDailySummary, calculateProgress } from '../lib/nutrition';
import ProductSearch from '../components/ProductSearch';
import ProductList from '../components/ProductList';
import AddEntryModal from '../components/AddEntryModal';
import EditEntryModal from '../components/EditEntryModal';
import DiaryList from '../components/DiaryList';
import SummaryPanel from '../components/SummaryPanel';
import GoalsSettings from '../components/GoalsSettings';
import DateSwitcher from '../components/DateSwitcher';
import ImportExport from '../components/ImportExport';
import { Moon, Sun, Menu, X, Utensils } from 'lucide-react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  
  const [entries, setEntriesState] = useState<DiaryEntry[]>([]);
  const [goals, setGoalsState] = useState({ kcal: 2000, protein: 150, fat: 70, carbs: 200 });
  const [selectedDate, setSelectedDate] = useState('');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const [selectedProduct, setSelectedProduct] = useState<FoodProduct | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  const [editingEntry, setEditingEntry] = useState<DiaryEntry | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'diary' | 'products'>('diary');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setEntriesState(getEntries());
      setGoalsState(getGoals());
      const ui = getUI();
      setSelectedDate(ui.selectedDate);
      setSearchQuery(ui.searchQuery);
      setSelectedCategory(ui.selectedCategory);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && selectedDate) {
      setUI({ selectedDate, searchQuery, selectedCategory });
    }
  }, [selectedDate, searchQuery, selectedCategory]);

  const filteredEntries = useMemo(() => {
    return entries.filter(entry => entry.date === selectedDate).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [entries, selectedDate]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = (product.name || '').toLowerCase().includes((searchQuery || '').toLowerCase());
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const summary = useMemo(() => {
    return calculateDailySummary(filteredEntries);
  }, [filteredEntries]);

  const progress = useMemo(() => {
    return calculateProgress(summary, goals);
  }, [summary, goals]);

  const handleAddEntry = (productId: string, grams: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const nutrition = calculateNutrition(
      grams,
      product.kcalPer100,
      product.proteinPer100,
      product.fatPer100,
      product.carbsPer100
    );

    const newEntry: DiaryEntry = {
      id: `${Date.now()}-${Math.random()}`,
      date: selectedDate,
      productId,
      productName: product.name,
      productEmoji: product.emoji,
      grams,
      ...nutrition,
      createdAt: new Date().toISOString(),
    };

    addEntry(newEntry);
    setEntriesState(getEntries());
  };

  const handleEditEntry = (entryId: string, grams: number) => {
    const entry = entries.find(e => e.id === entryId);
    if (!entry) return;

    const product = products.find(p => p.id === entry.productId);
    if (!product) return;

    const nutrition = calculateNutrition(
      grams,
      product.kcalPer100,
      product.proteinPer100,
      product.fatPer100,
      product.carbsPer100
    );

    const updatedEntry: DiaryEntry = {
      ...entry,
      grams,
      ...nutrition,
    };

    updateEntry(entryId, updatedEntry);
    setEntriesState(getEntries());
  };

  const handleDeleteEntry = (entryId: string) => {
    if (confirm('Удалить эту запись?')) {
      deleteEntry(entryId);
      setEntriesState(getEntries());
    }
  };

  const handleProductClick = (product: FoodProduct) => {
    setSelectedProduct(product);
    setIsAddModalOpen(true);
  };

  const handleEditClick = (entry: DiaryEntry) => {
    setEditingEntry(entry);
    setIsEditModalOpen(true);
  };

  const handleSaveGoals = (newGoals: typeof goals) => {
    setGoalsState(newGoals);
    setGoals(newGoals);
  };

  const handleImport = () => {
    setEntriesState(getEntries());
    setGoalsState(getGoals());
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20">
      <nav className="sticky top-0 z-40 backdrop-blur-lg bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-2xl">🍽️</div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Калории и БЖУ
              </h1>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
              >
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-6">
        <DateSwitcher 
          selectedDate={selectedDate} 
          onDateChange={setSelectedDate} 
        />

        <div className="lg:grid lg:grid-cols-3 lg:gap-6">
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm"
            >
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setActiveTab('diary')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${
                    activeTab === 'diary'
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  <Utensils className="w-5 h-5" />
                  Дневник
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${
                    activeTab === 'products'
                      ? 'bg-purple-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                  }`}
                >
                  🍎 Продукты
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'diary' ? (
                  <motion.div
                    key="diary"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <DiaryList
                      entries={filteredEntries}
                      onEdit={handleEditClick}
                      onDelete={handleDeleteEntry}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="products"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <ProductSearch
                      searchQuery={searchQuery}
                      selectedCategory={selectedCategory}
                      onSearchChange={setSearchQuery}
                      onCategoryChange={setSelectedCategory}
                    />
                    <div className="mt-6">
                      <ProductList
                        products={filteredProducts}
                        onProductClick={handleProductClick}
                        searchQuery={searchQuery}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <SummaryPanel
                summary={summary}
                progress={progress}
                goals={goals}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <GoalsSettings
                goals={goals}
                onSave={handleSaveGoals}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <ImportExport onImport={handleImport} />
            </motion.div>
          </div>
        </div>
      </main>

      <AddEntryModal
        product={selectedProduct}
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddEntry}
      />

      <EditEntryModal
        entry={editingEntry}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleEditEntry}
      />

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              onClick={(e) => e.stopPropagation()}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-800 shadow-xl p-6 overflow-y-auto"
            >
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="mt-8 space-y-6">
                <SummaryPanel
                  summary={summary}
                  progress={progress}
                  goals={goals}
                />
                <GoalsSettings
                  goals={goals}
                  onSave={handleSaveGoals}
                />
                <ImportExport onImport={handleImport} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}