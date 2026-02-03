import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-geist-sans' });

export const metadata: Metadata = {
  title: {
    default: 'AI Hub - Discover the Best AI Tools',
    template: '%s | AI Hub',
  },
  description:
    'Discover and explore 50+ curated AI tools across categories like writing, coding, design, and more. Find the perfect AI solution for your needs.',
  keywords: [
    'AI tools',
    'artificial intelligence',
    'machine learning',
    'ChatGPT',
    'Midjourney',
    'AI directory',
    'AI catalog',
  ],
  authors: [{ name: 'AI Hub' }],
  creator: 'AI Hub',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ai-hub.vercel.app',
    siteName: 'AI Hub',
    title: 'AI Hub - Discover the Best AI Tools',
    description:
      'Discover and explore 50+ curated AI tools across categories like writing, coding, design, and more.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AI Hub - AI Tools Directory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Hub - Discover the Best AI Tools',
    description: 'Discover and explore 50+ curated AI tools for every need.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors`}>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col bg-white dark:bg-gray-950">
            <Navbar />
            <main className="flex-1 pt-16">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
