# Personal Portfolio Website

A modern, sophisticated personal portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion, following the Linear/Vercel design aesthetic.

## 🎨 Design System

This project implements a **Linear/Vercel-inspired dark theme** with:

- **Deep space aesthetic** with ambient lighting
- **Near-black backgrounds** (#050506) with layered gradients
- **Indigo accent color** (#5E6AD2) for interactive elements
- **Glass morphism effects** with subtle borders and glows
- **Multi-layer shadow system** for depth
- **Precision micro-interactions** (200-300ms, expo-out easing)
- **Animated gradient blobs** for cinematic atmosphere
- **Responsive design** optimized for all devices

## 🚀 Features

- ✨ **Animated Background** - Floating gradient blobs with noise and grid overlays
- 🎯 **Sticky Navigation** - Semi-transparent navbar with smooth scroll
- 💫 **Hero Section** - Eye-catching introduction with gradient text and CTAs
- 🛠️ **Tech Stack Showcase** - Asymmetric Bento grid layout displaying expertise
- 📱 **Featured Projects** - Interactive project cards with hover effects
- 📊 **Skills Display** - Animated progress bars showing proficiency levels
- 👤 **About Section** - Terminal-style mockup with animated code snippets
- 📧 **Contact Form** - Fully styled form with social media links
- 🔗 **Footer** - Three-column layout with quick links and social icons

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion for smooth interactions
- **Icons**: Lucide React
- **Build Tool**: Vite for fast development
- **Code Quality**: ESLint for code linting

## 📦 Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Start development server**:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

3. **Build for production**:
```bash
npm run build
```

4. **Preview production build**:
```bash
npm run preview
```

## 📁 Project Structure

```
personal_web/
├── src/
│   ├── components/
│   │   ├── AnimatedBackground.tsx    # Floating gradient blobs
│   │   ├── Navigation.tsx            # Sticky header with mobile menu
│   │   ├── Hero.tsx                  # Hero section with CTAs
│   │   ├── TechStack.tsx             # Bento grid tech showcase
│   │   ├── Projects.tsx              # Featured projects grid
│   │   ├── Skills.tsx                # Animated skill progress bars
│   │   ├── About.tsx                 # About section with terminal
│   │   ├── Contact.tsx               # Contact form and social links
│   │   └── Footer.tsx                # Footer with links
│   ├── hooks/
│   │   └── useMousePosition.ts       # Custom hooks for interactions
│   ├── styles/
│   │   └── index.css                 # Global styles and utilities
│   ├── App.tsx                       # Main app component
│   └── main.tsx                      # App entry point
├── public/
│   └── vite.svg                      # Favicon
├── tailwind.config.js                # Tailwind configuration
├── tsconfig.json                     # TypeScript configuration
├── vite.config.ts                    # Vite configuration
└── package.json                      # Dependencies and scripts
```

## 🎯 Key Design Principles

1. **Layered Depth** - Multiple background layers create atmospheric presence
2. **Precision Micro-interactions** - Every animation is carefully timed and eased
3. **Glass Morphism** - Semi-transparent cards with backdrop blur
4. **Asymmetric Layouts** - Bento grids with varying card sizes
5. **Generous Spacing** - Ample white space for clean, breathable design
6. **Accessibility** - WCAG AA contrast ratios and keyboard navigation

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

```js
colors: {
  'background-base': '#050506',
  'accent': '#5E6AD2',
  // ... more colors
}
```

### Content

Update component files in `src/components/` to customize:
- Personal information in `Hero.tsx`
- Skills and technologies in `TechStack.tsx`
- Project showcase in `Projects.tsx`
- About me content in `About.tsx`
- Contact information in `Contact.tsx`

### Animations

Adjust animation timings in component files using Framer Motion:
- `duration`: Animation length
- `delay`: Stagger delays
- `ease`: Easing functions

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px (single column, hamburger menu)
- **Tablet**: 768px - 1023px (adjusted grids)
- **Desktop**: 1024px+ (full layout with all effects)

## ⚡ Performance

- **Code splitting** via Vite
- **Optimized animations** with `will-change` and GPU acceleration
- **Lazy loading** for images and components
- **Minimal JavaScript bundle** size

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- **TypeScript** for type safety
- **Functional components** with hooks
- **Tailwind CSS** for styling
- **Component-based architecture**

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 🙏 Credits

Design inspired by:
- [Linear](https://linear.app)
- [Vercel](https://vercel.com)
- [Raycast](https://raycast.com)

Built with ❤️ using modern web technologies.
