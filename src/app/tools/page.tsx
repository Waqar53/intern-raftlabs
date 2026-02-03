'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Metadata } from 'next';
import { ToolCard } from '@/components/ui/tool-card';
import { SearchBar } from '@/components/ui/search-bar';
import { FilterPanel } from '@/components/ui/filter-panel';
import { getAllTools, filterTools } from '@/lib/data';
import { AITool, SortOption, PricingFilter } from '@/types';

export default function ToolsPage() {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [pricing, setPricing] = useState<PricingFilter>('all');
    const [sort, setSort] = useState<SortOption>('rating');
    const [tools, setTools] = useState<AITool[]>([]);

    useEffect(() => {
        setTools(getAllTools());
    }, []);

    const filteredTools = useMemo(() => {
        return filterTools(tools, { search, category, pricing, sort });
    }, [tools, search, category, pricing, sort]);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            {/* Header */}
            <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
                            All AI Tools
                        </h1>
                        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Discover {tools.length}+ AI tools to supercharge your productivity
                        </p>
                    </motion.div>

                    {/* Search */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mt-8 max-w-2xl mx-auto"
                    >
                        <SearchBar
                            value={search}
                            onChange={setSearch}
                            placeholder="Search by name, category, or description..."
                            size="lg"
                        />
                    </motion.div>
                </div>
            </div>

            {/* Content */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <aside className="md:w-64 flex-shrink-0">
                        <div className="sticky top-24">
                            <FilterPanel
                                selectedCategory={category}
                                onCategoryChange={setCategory}
                                selectedPricing={pricing}
                                onPricingChange={(p) => setPricing(p as PricingFilter)}
                                selectedSort={sort}
                                onSortChange={(s) => setSort(s as SortOption)}
                            />
                        </div>
                    </aside>

                    {/* Tools Grid */}
                    <main className="flex-1">
                        {/* Results count */}
                        <div className="mb-6 flex items-center justify-between">
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Showing <span className="font-semibold text-gray-900 dark:text-white">{filteredTools.length}</span> tools
                            </p>
                        </div>

                        {filteredTools.length > 0 ? (
                            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredTools.map((tool, index) => (
                                    <ToolCard key={tool.id} tool={tool} index={index} />
                                ))}
                            </div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-16"
                            >
                                <div className="text-6xl mb-4">🔍</div>
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                    No tools found
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Try adjusting your search or filter criteria
                                </p>
                            </motion.div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}
