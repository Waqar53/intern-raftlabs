import { Metadata } from 'next';
import { getTopRatedTools } from '@/lib/data';
import { ToolCard } from '@/components/ui/tool-card';
import { Trophy } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Top Rated AI Tools',
    description: 'The highest-rated AI tools based on user reviews and ratings.',
};

export default function TopRatedPage() {
    const tools = getTopRatedTools(20);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            {/* Header */}
            <div className="relative bg-gradient-to-br from-amber-500 to-orange-600 overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:32px_32px]" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur mb-6">
                        <Trophy className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white">
                        Top Rated AI Tools
                    </h1>
                    <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
                        The cream of the crop. These AI tools have earned the highest ratings from our community.
                    </p>
                </div>
            </div>

            {/* Tools */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tools.map((tool, index) => (
                        <ToolCard key={tool.id} tool={tool} index={index} />
                    ))}
                </div>
            </div>
        </div>
    );
}
