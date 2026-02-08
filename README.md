# TradeIT Solutions - Accelerated Residency Landing Page

A modern, responsive landing page for TradeIT Solutions Accelerated Residency program, built with React and TypeScript.

## 🚀 Features

- **Modern Design**: Dark mode theme with vibrant gradients and glassmorphism effects
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Accessible**: Semantic HTML, ARIA labels, keyboard navigation, and WCAG AA color contrast
- **High Performance**: Built with Vite for fast development and optimized production builds
- **Smooth Animations**: Scroll-triggered animations and micro-interactions
- **Conversion Optimized**: Strategic CTA placement and clear visual hierarchy

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Setup Instructions

1. **Clone or navigate to the project directory**
   ```bash
   cd /home/biruk/tradeIt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the landing page

## 📦 Build for Production

To create a production-ready build:

```bash
npm run build
```

The optimized files will be in the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Sticky navigation with mobile menu
│   ├── Hero.tsx        # Hero section with animated background
│   ├── WhyTradeIT.tsx  # Program description section
│   ├── Results.tsx     # Benefits grid section
│   ├── Benefits.tsx    # Detailed features section
│   ├── AppDownload.tsx # App download with QR code
│   ├── Footer.tsx      # Footer with links
│   ├── Button.tsx      # Reusable button component
│   └── Card.tsx        # Reusable card component
├── styles/             # Global styles
│   ├── variables.css   # Design tokens and CSS variables
│   └── animations.css  # Animation keyframes
├── App.tsx             # Main app component
├── App.css             # App-level styles
├── index.css           # Global styles and typography
└── main.tsx            # App entry point
```

## 🎨 Design System

### Color Palette
- **Primary**: Purple (#8b5cf6) and Cyan (#06b6d4)
- **Background**: Dark theme (#0a0a0f, #13131a)
- **Accent**: Gold (#f59e0b)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Responsive sizing**: Using CSS clamp() for fluid typography

### Components
- **Button**: 3 variants (primary, secondary, outline) with hover effects
- **Card**: Glassmorphism effect with gradient borders

## ♿ Accessibility Features

- Semantic HTML5 elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators for all interactive elements
- WCAG AA color contrast compliance
- Responsive touch targets (min 44px)

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Key Sections

1. **Hero**: Eye-catching introduction with animated gradient background
2. **Why TradeIT**: Program mission and value proposition
3. **Results**: Three key benefits in card format
4. **Benefits**: Detailed feature descriptions
5. **App Download**: QR code and app store badges
6. **Footer**: Mighty branding and legal links

## 🎯 Conversion Optimization

- Primary CTA in hero section (above the fold)
- Secondary CTA in app download section
- Clear visual hierarchy with gradient text
- Smooth scroll animations to engage users
- Strategic whitespace for better readability

## 📄 License

© 2026 TradeIT Solutions. All rights reserved.

## 🙏 Credits

- Powered by Mighty
- Built with React + TypeScript + Vite
- Icons: Emoji-based for universal compatibility
