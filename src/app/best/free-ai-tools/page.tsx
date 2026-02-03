import { Metadata } from 'next';
import { getFreeTools } from '@/lib/data';
import { ToolCard } from '@/components/ui/tool-card';
import { Gift } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Best Free AI Tools',
    description: 'Discover the best free AI tools to boost your productivity without spending a dime.',
};

export default function FreeToolsPage() {
    const tools = getFreeTools();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            {/* Header */}
            <div className="relative bg-gradient-to-br from-green-600 to-emerald-600 overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:32px_32px]" />

                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/20 backdrop-blur mb-6">
                        <Gift className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white">
                        Best Free AI Tools
                    </h1>
                    <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">
                        Powerful AI tools that won&apos;t cost you a thing. Start using these amazing free and freemium tools today.
                    </p>
                </div>
            </div>

            {/* Tools */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                    <span className="font-semibold text-gray-900 dark:text-white">{tools.length}</span> free tools available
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
