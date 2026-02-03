import Link from 'next/link';
import { Github, Twitter, Linkedin, Mail, Cpu } from 'lucide-react';

const footerLinks = {
    explore: [
        { href: '/tools', label: 'All Tools' },
        { href: '/categories', label: 'Categories' },
        { href: '/best/free-ai-tools', label: 'Free Tools' },
        { href: '/new', label: 'New Releases' },
        { href: '/top-rated', label: 'Top Rated' },
    ],
    categories: [
        { href: '/categories/writing', label: 'Writing' },
        { href: '/categories/coding', label: 'Coding' },
        { href: '/categories/image-generation', label: 'Image' },
        { href: '/categories/video', label: 'Video' },
        { href: '/categories/productivity', label: 'Productivity' },
    ],
};

export function Footer() {
    return (
        <footer className="relative mt-24 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
            {/* Gradient Glow */}
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="relative">
                                <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-400 rounded-xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity" />
                                <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-400 rounded-xl">
                                    <Cpu className="h-5 w-5 text-white" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-black tracking-tight bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 bg-clip-text text-transparent">
                                    NEXUS
                                </span>
                                <span className="text-[10px] font-medium tracking-[0.2em] text-gray-500 dark:text-gray-400 uppercase -mt-1">
                                    AI Directory
                                </span>
                            </div>
                        </Link>
                        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 max-w-xs">
                            Discover the best AI tools to supercharge your productivity and creativity.
                        </p>

                        {/* Social Links */}
                        <div className="mt-6 flex items-center gap-4">
                            <a
                                href="#"
                                className="text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                            >
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                            >
                                <Github className="h-5 w-5" />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                            >
                                <Linkedin className="h-5 w-5" />
                            </a>
                            <a
                                href="#"
                                className="text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                            >
                                <Mail className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                            Explore
                        </h3>
                        <ul className="mt-4 space-y-3">
                            {footerLinks.explore.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                            Categories
                        </h3>
                        <ul className="mt-4 space-y-3">
                            {footerLinks.categories.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-gray-600 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
                            Stay Updated
                        </h3>
                        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                            Get the latest AI tools delivered to your inbox.
                        </p>
                        <form className="mt-4">
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-4 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500 dark:focus:ring-violet-400"
                                />
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-lg hover:opacity-90 transition-opacity"
                                >
                                    Subscribe
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
                    <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                        © {new Date().getFullYear()} NEXUS AI Directory. Built with ❤️ for the AI community.
                    </p>
                </div>
            </div>
        </footer>
    );
}
