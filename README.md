# Luxury RIB Landing Page

A high-performance, luxury RIB (Rigid Inflatable Boat) landing page built with Next.js 15, featuring WebGPU 3D rendering, scrollytelling animations, and mobile-first design.

## Features

- 🚀 **Next.js 15** with React Compiler for 120fps performance
- 🎨 **3D WebGPU Scene** with Three.js and realistic boat rendering
- 📱 **Mobile-First Design** with bottom-anchor navigation
- ✨ **Glassmorphism UI** with Apple-standard aesthetics
- 🎬 **Scrollytelling** camera animations
- 📳 **Haptic Feedback** for enhanced mobile UX
- 🎯 **Bento-Style Configurator** for real-time customization

## Tech Stack

- **Framework**: Next.js 15 with Turbopack
- **3D**: Three.js, @react-three/fiber, @react-three/drei
- **Animation**: GSAP, Framer Motion
- **Styling**: Tailwind CSS with custom design tokens
- **Language**: TypeScript

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm run start
```

## Design System

### Colors
- **Canvas**: `#FBFBFD` - Primary background
- **Ink**: `#1D1D1F` - Primary text
- **Ocean Deep**: `#0A2540` - Primary accent
- **Ocean Accent**: `#1E3A5F` - Secondary accent
- **Ocean Light**: `#4A90E2` - Highlights

### Typography
- **Font**: SF Pro-style system fonts
- **Weights**: Thin (300), Light (400)
- **Line Heights**: 1.5-2.0 for generous spacing

### Spacing
- **Border Radius**: 32px (standard), 24px (small), 48px (large)
- **Scale**: 8px, 16px, 24px, 32px, 48px, 64px

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Design system & tokens
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main landing page
├── components/
│   ├── hero/
│   │   └── RIBScene.tsx     # 3D WebGPU scene
│   ├── navigation/
│   │   └── BottomNav.tsx    # Mobile navigation
│   └── configurator/
│       └── FleetConfigurator.tsx
└── lib/
    └── hooks/
        └── useScroll.ts     # Scroll tracking
```

## Key Components

### RIBScene
3D boat visualization with:
- Realistic materials (Hypalon, Carbon Fiber)
- HDR environment lighting
- Animated ocean surface
- Scrollytelling camera

### BottomNav
Mobile-optimized navigation with:
- Glassmorphism effect
- Haptic feedback
- Expandable menu
- Smooth animations

### FleetConfigurator
Bento-style configurator with:
- Material selection
- Engine options
- Real-time updates
- Configuration summary

## Browser Support

- Chrome/Edge 113+ (WebGPU)
- Safari 16.4+ (WebGL fallback)
- Firefox 113+ (WebGL fallback)

## Performance

- Target: 120fps UI with React Compiler
- Optimized 3D rendering with LOD
- Hardware-accelerated animations
- Lazy loading for 3D assets

## License

MIT

## Credits

Built with ❤️ using cutting-edge web technologies.
