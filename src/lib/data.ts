import aiToolsData from '@/data/ai-tools.json';
import categoriesData from '@/data/categories.json';
import { AITool, Category, CategoriesData, SortOption, PricingFilter } from '@/types';

export function getAllTools(): AITool[] {
    return aiToolsData as AITool[];
}

export function getToolBySlug(slug: string): AITool | undefined {
    return getAllTools().find((tool) => tool.slug === slug);
}

export function getFeaturedTools(): AITool[] {
    return getAllTools().filter((tool) => tool.isFeatured);
}

export function getNewTools(): AITool[] {
    return getAllTools().filter((tool) => tool.isNew);
}

export function getTopRatedTools(limit = 10): AITool[] {
    return getAllTools()
        .sort((a, b) => b.rating - a.rating)
        .slice(0, limit);
}

export function getToolsByCategory(categoryId: string): AITool[] {
    return getAllTools().filter((tool) => tool.category === categoryId);
}

export function getToolsByUseCase(useCaseId: string): AITool[] {
    return getAllTools().filter((tool) => tool.useCases.includes(useCaseId));
}

export function getFreeTools(): AITool[] {
    return getAllTools().filter((tool) => tool.pricing === 'free' || tool.pricing === 'freemium');
}

export function getAllCategories(): Category[] {
    return (categoriesData as CategoriesData).categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
    return getAllCategories().find((cat) => cat.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
    return getAllCategories().find((cat) => cat.id === id);
}

export function getAllUseCases() {
    return (categoriesData as CategoriesData).useCases;
}

export function filterTools(
    tools: AITool[],
    {
        search = '',
        category = 'all',
        pricing = 'all' as PricingFilter,
        sort = 'rating' as SortOption,
    }
): AITool[] {
    let filtered = [...tools];

    // Search filter
    if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(
            (tool) =>
                tool.name.toLowerCase().includes(searchLower) ||
                tool.description.toLowerCase().includes(searchLower) ||
                tool.category.toLowerCase().includes(searchLower)
        );
    }

    // Category filter
    if (category !== 'all') {
        filtered = filtered.filter((tool) => tool.category === category);
    }

    // Pricing filter
    if (pricing !== 'all') {
        if (pricing === 'free') {
            filtered = filtered.filter((tool) => tool.pricing === 'free');
        } else {
            filtered = filtered.filter((tool) => tool.pricing === pricing);
        }
    }

    // Sort
    switch (sort) {
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            filtered.sort((a, b) => new Date(b.launchDate).getTime() - new Date(a.launchDate).getTime());
            break;
        case 'reviews':
            filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
            break;
    }

    return filtered;
}

export function getToolStats() {
    const tools = getAllTools();
    const categories = getAllCategories();

    return {
        totalTools: tools.length,
        totalCategories: categories.length,
        freeTools: tools.filter((t) => t.pricing === 'free' || t.pricing === 'freemium').length,
        avgRating: (tools.reduce((acc, t) => acc + t.rating, 0) / tools.length).toFixed(1),
    };
}
