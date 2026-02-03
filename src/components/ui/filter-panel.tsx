'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Filter, ArrowUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Category } from '@/types';
import { getAllCategories } from '@/lib/data';

interface FilterPanelProps {
    selectedCategory: string;
    onCategoryChange: (category: string) => void;
    selectedPricing: string;
    onPricingChange: (pricing: string) => void;
    selectedSort: string;
    onSortChange: (sort: string) => void;
}

const pricingOptions = [
    { value: 'all', label: 'All Pricing' },
    { value: 'free', label: 'Free Only' },
    { value: 'freemium', label: 'Freemium' },
    { value: 'paid', label: 'Paid' },
];

const sortOptions = [
    { value: 'rating', label: 'Highest Rated' },
    { value: 'reviews', label: 'Most Reviews' },
    { value: 'newest', label: 'Newest' },
    { value: 'name', label: 'Name A-Z' },
];

export function FilterPanel({
    selectedCategory,
    onCategoryChange,
    selectedPricing,
    onPricingChange,
    selectedSort,
    onSortChange,
}: FilterPanelProps) {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setCategories(getAllCategories());
    }, []);

    return (
        <div className="space-y-4">
            {/* Mobile toggle */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden w-full flex items-center justify-between p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
            >
                <span className="flex items-center gap-2 text-sm font-medium text-gray-900 dark:text-white">
                    <Filter className="h-4 w-4" />
                    Filters & Sort
                </span>
                <ChevronDown className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')} />
            </button>

            {/* Filter content */}
            <div className={cn('space-y-4', !isOpen && 'hidden md:block')}>
                {/* Category filter */}
                <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Category</h3>
                    <div className="space-y-1">
                        <button
                            onClick={() => onCategoryChange('all')}
                            className={cn(
                                'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                                selectedCategory === 'all'
                                    ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300'
                                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                            )}
                        >
                            All Categories
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => onCategoryChange(cat.id)}
                                className={cn(
                                    'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                                    selectedCategory === cat.id
                                        ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                                )}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Pricing filter */}
                <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Pricing</h3>
                    <div className="space-y-1">
                        {pricingOptions.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => onPricingChange(option.value)}
                                className={cn(
                                    'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                                    selectedPricing === option.value
                                        ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                                )}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sort */}
                <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <ArrowUpDown className="h-4 w-4" />
                        Sort By
                    </h3>
                    <div className="space-y-1">
                        {sortOptions.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => onSortChange(option.value)}
                                className={cn(
                                    'w-full text-left px-3 py-2 text-sm rounded-lg transition-colors',
                                    selectedSort === option.value
                                        ? 'bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                                )}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
