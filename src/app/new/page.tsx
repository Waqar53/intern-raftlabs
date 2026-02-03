import { Metadata } from 'next';
import { getNewTools } from '@/lib/data';
import { ToolCard } from '@/components/ui/tool-card';
import { Sparkles } from 'lucide-react';

export const metadata: Metadata = {
    title: 'New AI Tools',
    description: 'Discover the latest AI tools added to our directory. Stay ahead with cutting-edge AI technology.',
};

export default function NewToolsPage() {
    const tools = getNewTools();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            {/* Header */}
            <div className="relative bg-gradient-to-br from-violet-600 to-indigo-600 overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:32px_32px]" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur mb-6">
                        <Sparkles className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white">
                        New AI Tools
                    </h1>
                    <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
                        Fresh additions to our directory. Be among the first to try these cutting-edge AI tools.
                    </p>
                </div>
            </div>

            {/* Tools */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <span className="font-semibold text-gray-900 dark:text-white">{tools.length}</span> new tools
                </p>

                {tools.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {tools.map((tool, index) => (
                            <ToolCard key={tool.id} tool={tool} index={index} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-gray-600 dark:text-gray-400">
                            Check back soon for new additions!
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
