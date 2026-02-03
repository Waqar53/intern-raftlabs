import { Metadata } from 'next';
import Link from 'next/link';
import { getAllCategories } from '@/lib/data';
import { CategoryCard } from '@/components/ui/category-card';

export const metadata: Metadata = {
    title: 'Browse AI Tool Categories',
    description: 'Explore AI tools organized by category - writing, coding, image generation, video, audio, and more.',
};

export default function CategoriesPage() {
    const categories = getAllCategories();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            {/* Header */}
            <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
                        Browse by Category
                    </h1>
                    <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Find the perfect AI tool for your specific needs across {categories.length} categories
                    </p>
                </div>
            </div>

            {/* Grid */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {categories.map((category, index) => (
                        <CategoryCard key={category.id} category={category} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
}
