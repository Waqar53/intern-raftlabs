'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Pencil,
    Code,
    Image,
    Video,
    Music,
    Zap,
    TrendingUp,
    Palette,
    Search,
    MessageSquare,
    LucideIcon,
} from 'lucide-react';
import { Category } from '@/types';
import { getToolsByCategory } from '@/lib/data';

const iconMap: Record<string, LucideIcon> = {
    Pencil,
    Code,
    Image,
    Video,
    Music,
    Zap,
    TrendingUp,
    Palette,
    Search,
    MessageSquare,
};

interface CategoryCardProps {
    category: Category;
    index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
    const Icon = iconMap[category.icon] || Zap;
    const toolCount = getToolsByCategory(category.id).length;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            whileHover={{ scale: 1.02 }}
            className="group"
        >
            <Link href={`/categories/${category.slug}`}>
                <div className="relative h-full p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-transparent transition-all duration-300 overflow-hidden">
                    {/* Background gradient */}
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                        style={{ backgroundColor: category.color }}
                    />

                    {/* Glow effect */}
                    <div
                        className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"
                        style={{ backgroundColor: category.color }}
                    />

                    <div className="relative space-y-4">
                        {/* Icon */}
                        <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                            style={{ backgroundColor: `${category.color}20` }}
                        >
                            <Icon className="h-6 w-6" style={{ color: category.color }} />
                        </div>

                        {/* Content */}
                        <div>
                            <h3 className="font-semibold text-lg text-gray-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                                {category.name}
                            </h3>
                            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                                {category.description}
                            </p>
                        </div>

                        {/* Tool count */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                            <span className="text-sm text-gray-500 dark:text-gray-500">
                                {toolCount} tools
                            </span>
                            <span
                                className="text-sm font-medium transition-colors"
                                style={{ color: category.color }}
                            >
                                Explore →
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
