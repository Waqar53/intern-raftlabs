# AI Hub - AI Tools Directory 🚀

A stunning, production-ready AI tools catalog website built with Next.js 15, TypeScript, and Tailwind CSS 4.

![AI Hub Preview](./public/og-image.png)

## 🌟 Live Demo

**[View Live Site](https://ai-hub.vercel.app)** ← Replace with your Vercel URL

## 📊 Dataset

**Source:** Curated dataset inspired by [There's an AI for That](https://theresanaiforthat.com) and [Product Hunt AI](https://producthunt.com)

### Data Generation Process

1. Researched popular AI tools across 10 categories
2. Created a structured JSON dataset with 50+ tools
3. Each tool includes: name, description, category, pricing, rating, features, pros/cons, and more
4. Data is stored in `src/data/ai-tools.json` and `src/data/categories.json`

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 15** | React framework with App Router |
| **TypeScript** | Type safety |
| **Tailwind CSS 4** | Styling |
| **Framer Motion** | Animations |
| **next-themes** | Dark mode |
| **Lucide React** | Icons |

## 🎨 Design Inspiration

- [theresanaiforthat.com](https://theresanaiforthat.com) - Smart search, categorization
- [Awwwards](https://awwwards.com) - Glassmorphism, animations
- [Dribbble AI Directors](https://dribbble.com) - Card UI, gradients

## ✨ Features

- 🔍 **Real-time Search** - Filter tools instantly
- 🏷️ **Smart Filtering** - By category, pricing, rating
- 🌙 **Dark Mode** - Beautiful dark theme
- 📱 **Responsive** - Mobile-first design
- ⚡ **Fast** - Static generation with ISR
- 🎯 **SEO Ready** - Metadata, sitemap, Open Graph

## 📄 Pages

1. **Home** - Hero, featured tools, categories
2. **All Tools** - Searchable listing with filters
3. **Tool Detail** - Rich content, pros/cons, related
4. **Categories** - Browse by category
5. **Free Tools** - Free AI tools collection
6. **New Tools** - Latest additions
7. **Top Rated** - Highest rated tools

## 🤖 AI Prompts Used

### 1. Dataset Generation
```
Generate a comprehensive JSON dataset of 50 popular AI tools with fields:
name, slug, description, longDescription, category, pricing (free/freemium/paid),
rating (1-5), reviewsCount, website, features array, pros array, cons array,
launchDate, isFeatured, isNew, useCases array
```

### 2. Component Styling
```
Create a modern glassmorphism card component for an AI tools directory
using Tailwind CSS with dark mode support, hover animations, and gradient accents
```

### 3. Layout Design
```
Design a responsive navbar with search, dark mode toggle, and mobile menu
using Next.js App Router, Framer Motion for animations, and Tailwind CSS
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── tools/              # Tools listing and detail
│   ├── categories/         # Category pages
│   ├── best/               # Collection pages
│   ├── new/                # New tools page
│   └── top-rated/          # Top rated page
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── ui/                 # Reusable components
│   └── providers/          # Theme provider
├── data/                   # JSON datasets
├── lib/                    # Utilities and data functions
└── types/                  # TypeScript definitions
```

## 🔮 Future Improvements (with 2 more days)

1. **User Authentication** - Save favorites, submit reviews
2. **Tool Comparison** - Compare multiple tools side-by-side
3. **Advanced Filtering** - More filter options, saved searches
4. **Tool Submission** - Let users submit new tools
5. **Analytics Dashboard** - Track popular tools, searches
6. **API Integration** - Fetch real-time data from AI APIs
7. **Performance Optimization** - Image optimization, caching

## 📝 License

MIT License - feel free to use this project!

---

Built with ❤️ by Mohd Waqar Azim
