'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    size?: 'sm' | 'md' | 'lg';
}

export function SearchBar({
    value,
    onChange,
    placeholder = 'Search AI tools...',
    className,
    size = 'md',
}: SearchBarProps) {
    const [isFocused, setIsFocused] = useState(false);

    const sizeClasses = {
        sm: 'h-10 text-sm pl-10 pr-10',
        md: 'h-12 text-base pl-12 pr-12',
        lg: 'h-14 text-lg pl-14 pr-14',
    };

    const iconSizes = {
        sm: 'h-4 w-4 left-3',
        md: 'h-5 w-5 left-4',
        lg: 'h-6 w-6 left-5',
    };

    return (
        <div className={cn('relative', className)}>
            <div
                className={cn(
                    'absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 opacity-0 blur transition-opacity',
                    isFocused && 'opacity-50'
                )}
            />
            <div className="relative">
                <Search
                    className={cn(
                        'absolute top-1/2 -translate-y-1/2 text-gray-400',
                        iconSizes[size]
                    )}
                />
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder={placeholder}
                    className={cn(
                        'w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all',
                        sizeClasses[size]
                    )}
                />
                {value && (
                    <button
                        onClick={() => onChange('')}
                        className={cn(
                            'absolute top-1/2 -translate-y-1/2 right-4 p-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors'
                        )}
                    >
                        <X className="h-4 w-4" />
                    </button>
                )}
            </div>
        </div>
    );
}
