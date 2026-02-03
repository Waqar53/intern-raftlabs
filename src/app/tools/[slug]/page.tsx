import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
    Star,
    ExternalLink,
    ArrowLeft,
    Check,
    X,
    Calendar,
    Users,
    Sparkles,
} from 'lucide-react';
import { getAllTools, getToolBySlug, getCategoryById, getToolsByCategory } from '@/lib/data';
import { ToolCard } from '@/components/ui/tool-card';
import { cn } from '@/lib/utils';

interface ToolPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const tools = getAllTools();
    return tools.map((tool) => ({
        slug: tool.slug,
    }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
    const { slug } = await params;
    const tool = getToolBySlug(slug);

    if (!tool) {
        return { title: 'Tool Not Found' };
    }

    return {
        title: `${tool.name} - AI Tool Review & Features`,
        description: tool.description,
        openGraph: {
            title: `${tool.name} - AI Hub`,
            description: tool.description,
            type: 'article',
        },
    };
}

const pricingColors = {
    free: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800',
    freemium: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800',
    paid: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800',
};

export default async function ToolPage({ params }: ToolPageProps) {
    const { slug } = await params;
    const tool = getToolBySlug(slug);

    if (!tool) {
        notFound();
    }

    const category = getCategoryById(tool.category);
    const relatedTools = getToolsByCategory(tool.category)
        .filter((t) => t.id !== tool.id)
        .slice(0, 3);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            {/* Header */}
            <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
                    {/* Back link */}
                    <Link
                        href="/tools"
                        className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 mb-8"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to all tools
                    </Link>

                    <div className="flex flex-col md:flex-row md:items-start gap-6">
                        {/* Logo */}
                        <div
                            className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-3xl flex-shrink-0"
                            style={{ backgroundColor: category?.color || '#8B5CF6' }}
                        >
                            {tool.name.charAt(0)}
                        </div>

                        {/* Info */}
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-3 mb-2">
                                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                                    {tool.name}
                                </h1>
                                {tool.isNew && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full text-xs font-medium text-white">
                                        <Sparkles className="h-3 w-3" />
                                        New
                                    </span>
                                )}
                            </div>

                            <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                                {tool.description}
                            </p>

                            <div className="flex flex-wrap items-center gap-4">
                                {/* Rating */}
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-900/20">
                                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                        <span className="font-semibold text-amber-700 dark:text-amber-400">
                                            {tool.rating}
                                        </span>
                                    </div>
                                    <span className="text-sm text-gray-500">
                                        ({tool.reviewsCount.toLocaleString()} reviews)
                                    </span>
                                </div>

                                {/* Pricing */}
                                <span
                                    className={cn(
                                        'px-3 py-1.5 text-sm font-medium rounded-lg capitalize border',
                                        pricingColors[tool.pricing]
                                    )}
                                >
                                    {tool.pricing}
                                </span>

                                {/* Category */}
                                <Link
                                    href={`/categories/${category?.slug}`}
                                    className="px-3 py-1.5 text-sm font-medium rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                >
                                    {category?.name}
                                </Link>

                                {/* Launch date */}
                                <div className="flex items-center gap-1 text-sm text-gray-500">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(tool.launchDate).toLocaleDateString('en-US', {
                                        month: 'short',
                                        year: 'numeric',
                                    })}
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="mt-6">
                                <a
                                    href={tool.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl hover:opacity-90 transition-all shadow-lg shadow-violet-500/25"
                                >
                                    Visit Website
                                    <ExternalLink className="h-4 w-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* About */}
                        <section className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                About {tool.name}
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {tool.longDescription}
                            </p>
                        </section>

                        {/* Features */}
                        <section className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                Key Features
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {tool.features.map((feature) => (
                                    <div
                                        key={feature}
                                        className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800"
                                    >
                                        <div className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
                                            <Check className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                                        </div>
                                        <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Pros and Cons */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {/* Pros */}
                            <section className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                        <Check className="h-3 w-3 text-green-600 dark:text-green-400" />
                                    </div>
                                    Pros
                                </h2>
                                <ul className="space-y-2">
                                    {tool.pros.map((pro) => (
                                        <li
                                            key={pro}
                                            className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                                        >
                                            <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            {pro}
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            {/* Cons */}
                            <section className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                        <X className="h-3 w-3 text-red-600 dark:text-red-400" />
                                    </div>
                                    Cons
                                </h2>
                                <ul className="space-y-2">
                                    {tool.cons.map((con) => (
                                        <li
                                            key={con}
                                            className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                                        >
                                            <X className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                                            {con}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-6">
                        {/* Quick Info */}
                        <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                                Quick Info
                            </h3>
                            <dl className="space-y-4">
                                <div>
                                    <dt className="text-sm text-gray-500 dark:text-gray-500">Category</dt>
                                    <dd className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                                        {category?.name}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-gray-500 dark:text-gray-500">Pricing</dt>
                                    <dd className="mt-1 text-sm font-medium text-gray-900 dark:text-white capitalize">
                                        {tool.pricing}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-gray-500 dark:text-gray-500">Rating</dt>
                                    <dd className="mt-1 flex items-center gap-1">
                                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                                            {tool.rating} / 5.0
                                        </span>
                                    </dd>
                                </div>
                                <div>
                                    <dt className="text-sm text-gray-500 dark:text-gray-500">Reviews</dt>
                                    <dd className="mt-1 flex items-center gap-1">
                                        <Users className="h-4 w-4 text-gray-400" />
                                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                                            {tool.reviewsCount.toLocaleString()}
                                        </span>
                                    </dd>
                                </div>
                            </dl>
                        </div>

                        {/* Website link */}
                        <a
                            href={tool.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block p-6 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white text-center hover:opacity-90 transition-opacity"
                        >
                            <span className="font-semibold">Try {tool.name}</span>
                            <p className="text-sm text-white/80 mt-1">Visit official website</p>
                        </a>
                    </aside>
                </div>

                {/* Related Tools */}
                {relatedTools.length > 0 && (
                    <section className="mt-16">
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                            Similar Tools in {category?.name}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedTools.map((relatedTool, index) => (
                                <ToolCard key={relatedTool.id} tool={relatedTool} index={index} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
