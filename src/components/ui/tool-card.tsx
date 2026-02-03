'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, ExternalLink, Sparkles } from 'lucide-react';
import { AITool } from '@/types';
import { cn } from '@/lib/utils';
import { getCategoryById } from '@/lib/data';

interface ToolCardProps {
    tool: AITool;
    index?: number;
}

const pricingColors = {
    free: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    freemium: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    paid: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
};

export function ToolCard({ tool, index = 0 }: ToolCardProps) {
    const category = getCategoryById(tool.category);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            whileHover={{ y: -4 }}
            className="group relative"
        >
            <Link href={`/tools/${tool.slug}`}>
                <div className="relative h-full p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-violet-500/50 dark:hover:border-violet-500/50 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-violet-500/10">
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* New badge */}
                    {tool.isNew && (
                        <div className="absolute -top-2 -right-2 flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full text-xs font-medium text-white shadow-lg">
                            <Sparkles className="h-3 w-3" />
                            New
                        </div>
                    )}

                    <div className="relative space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                {/* Logo placeholder */}
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                                    style={{ backgroundColor: category?.color || '#8B5CF6' }}
                                >
                                    {tool.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                                        {tool.name}
                                    </h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{category?.name}</p>
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 dark:bg-amber-900/20">
                                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                <span className="text-sm font-medium text-amber-700 dark:text-amber-400">
                                    {tool.rating}
                                </span>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{tool.description}</p>

                        {/* Tags */}
                        <div className="flex items-center gap-2 flex-wrap">
                            <span
                                className={cn(
                                    'px-2.5 py-1 text-xs font-medium rounded-full capitalize',
                                    pricingColors[tool.pricing]
                                )}
                            >
                                {tool.pricing}
                            </span>
                            {tool.features.slice(0, 2).map((feature) => (
                                <span
                                    key={feature}
                                    className="px-2.5 py-1 text-xs text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-full"
                                >
                                    {feature}
                                </span>
                            ))}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                            <span className="text-xs text-gray-500 dark:text-gray-500">
                                {tool.reviewsCount.toLocaleString()} reviews
                            </span>
                            <span className="flex items-center gap-1 text-xs text-violet-600 dark:text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                View Details <ExternalLink className="h-3 w-3" />
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
