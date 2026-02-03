import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { getAllCategories, getCategoryBySlug, getToolsByCategory } from '@/lib/data';
import { ToolCard } from '@/components/ui/tool-card';

interface CategoryPageProps {
    params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
    const categories = getAllCategories();
    return categories.map((cat) => ({
        category: cat.slug,
    }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { category: slug } = await params;
    const category = getCategoryBySlug(slug);

    if (!category) {
        return { title: 'Category Not Found' };
    }

    return {
        title: `${category.name} AI Tools`,
        description: category.description,
    };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
    const { category: slug } = await params;
    const category = getCategoryBySlug(slug);

    if (!category) {
        notFound();
    }

    const tools = getToolsByCategory(category.id);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            {/* Header */}
            <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                    <Link
                        href="/categories"
                        className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 mb-6"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        All Categories
                    </Link>

                    <div className="flex items-center gap-4">
                        <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center"
                            style={{ backgroundColor: `${category.color}20` }}
                        >
                            <span className="text-3xl" style={{ color: category.color }}>
                                {category.name.charAt(0)}
                            </span>
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                                {category.name}
                            </h1>
                            <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
                                {category.description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tools */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <span className="font-semibold text-gray-900 dark:text-white">{tools.length}</span> tools in this category
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tools.map((tool, index) => (
                        <ToolCard key={tool.id} tool={tool} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
}
