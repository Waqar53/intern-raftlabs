export interface AITool {
    id: string;
    name: string;
    slug: string;
    description: string;
    longDescription: string;
    category: string;
    pricing: 'free' | 'freemium' | 'paid';
    rating: number;
    reviewsCount: number;
    website: string;
    logo: string;
    features: string[];
    pros: string[];
    cons: string[];
    launchDate: string;
    isFeatured: boolean;
    isNew: boolean;
    useCases: string[];
}

export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    icon: string;
    color: string;
}

export interface UseCase {
    id: string;
    name: string;
    slug: string;
}

export interface CategoriesData {
    categories: Category[];
    useCases: UseCase[];
}

export type SortOption = 'name' | 'rating' | 'newest' | 'reviews';
export type PricingFilter = 'all' | 'free' | 'freemium' | 'paid';
