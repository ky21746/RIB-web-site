'use client';

import { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import BottomNav from '@/components/navigation/BottomNav';
import FleetConfigurator from '@/components/configurator/FleetConfigurator';
import { ConfiguratorProvider } from '@/lib/context/ConfiguratorContext';

// Dynamic import for 3D scene to avoid SSR issues
const RIBScene = dynamic(() => import('@/components/hero/RIBScene'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-canvas flex items-center justify-center">
      <div className="text-ink font-light text-xl">Loading Experience...</div>
    </div>
  ),
});

// Dynamic import for AI chat to avoid SSR issues
const MarineConcierge = dynamic(() => import('@/components/ai/MarineConcierge'), {
  ssr: false,
});

export default function Home() {
  // Use ref instead of state to avoid "Cannot update component while rendering" error
  const proactiveNudgeCallbackRef = useRef<((message: string) => void) | null>(null);

  const handleProactiveNudge = (message: string) => {
    if (proactiveNudgeCallbackRef.current) {
      proactiveNudgeCallbackRef.current(message);
    }
  };

  const registerProactiveNudgeCallback = (callback: (message: string) => void) => {
    proactiveNudgeCallbackRef.current = callback;
  };

  return (
    <ConfiguratorProvider onProactiveNudge={handleProactiveNudge}>
      <main className="relative bg-canvas">
        {/* WebGPU Hero - Fixed Background */}
        <RIBScene />

        {/* Scrollable Content Overlay - Proper Padding */}
        <div className="relative z-10 pt-32 pb-32">
          {/* Hero Section - Clean & Minimal */}
          <section className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
            <div className="max-w-3xl mx-auto space-y-12">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-light tracking-tight leading-[1.1]" style={{ color: '#ffffff', textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}>
                Maritime
                <br />
                Excellence
              </h1>
              <div className="pt-4">
                <button className="glass px-12 py-5 rounded-full font-light text-lg tracking-wide hover:bg-ocean-deep hover:text-canvas transition-all pointer-events-auto" style={{ color: '#ffffff' }}>
                  Explore Fleet
                </button>
              </div>
            </div>
          </section>

          {/* Fleet Section - Massive Whitespace */}
          <section id="fleet" className="min-h-screen py-32 px-4 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-32">
                <h2 className="text-5xl md:text-7xl font-light text-ink mb-6 tracking-tight">
                  Our Fleet
                </h2>
                <p className="text-xl text-ink/60 font-light max-w-2xl mx-auto leading-relaxed">
                  Three exceptional models. Each engineered for uncompromising performance and luxury.
                </p>
              </div>

              {/* Fleet Grid - Bento Style */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    name: 'Explorer 45',
                    tagline: 'Agile performance for coastal adventures',
                    specs: {
                      length: '45 ft / 13.7m',
                      beam: '11.5 ft / 3.5m',
                      engines: 'Twin 400HP',
                      speed: '50+ knots',
                      capacity: '12 passengers'
                    }
                  },
                  {
                    name: 'Voyager 55',
                    tagline: 'Premium comfort meets raw power',
                    specs: {
                      length: '55 ft / 16.8m',
                      beam: '13 ft / 4m',
                      engines: 'Triple 450HP',
                      speed: '55+ knots',
                      capacity: '16 passengers'
                    }
                  },
                  {
                    name: 'Sovereign 65',
                    tagline: 'Ultimate long-range expedition vessel',
                    specs: {
                      length: '65 ft / 19.8m',
                      beam: '14.5 ft / 4.4m',
                      engines: 'Quad 600HP',
                      speed: '60+ knots',
                      capacity: '20 passengers'
                    }
                  }
                ].map((model, index) => (
                  <div
                    key={model.name}
                    className="glass rounded-[32px] p-8 md:p-10 hover:bg-ocean-deep/5 transition-all cursor-pointer group h-full flex flex-col"
                  >
                    <div className="aspect-video bg-ocean-deep/10 rounded-[24px] mb-6 flex items-center justify-center">
                      <span className="text-6xl font-thin text-ocean-deep/30">{index + 1}</span>
                    </div>
                    <h3 className="text-2xl font-light text-ink mb-3">{model.name}</h3>
                    <p className="text-ink/60 font-light text-sm leading-relaxed mb-6">
                      {model.tagline}
                    </p>
                    <div className="space-y-3 mb-8 text-xs text-ink/50">
                      <p>Length: {model.specs.length}</p>
                      <p>Beam: {model.specs.beam}</p>
                      <p>Engines: {model.specs.engines}</p>
                      <p>Max Speed: {model.specs.speed}</p>
                      <p>Capacity: {model.specs.capacity}</p>
                    </div>
                    <div className="mt-auto pt-6 text-ocean-deep font-light text-sm group-hover:translate-x-2 transition-transform">
                      Learn More →
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Configurator Section */}
          <FleetConfigurator />

          {/* Technology Section - Massive Whitespace */}
          <section id="technology" className="min-h-screen py-32 px-4 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-32">
                <h2 className="text-5xl md:text-7xl font-light text-ink mb-6 tracking-tight">
                  Engineering
                </h2>
                <p className="text-xl text-ink/60 font-light max-w-2xl mx-auto leading-relaxed">
                  Every detail refined.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: 'Hypalon Construction',
                    description: 'Military-grade material with 20+ year lifespan',
                  },
                  {
                    title: 'Carbon Fiber Hull',
                    description: 'Aerospace-grade strength at minimal weight',
                  },
                  {
                    title: 'Smart Navigation',
                    description: 'Integrated AI-powered route optimization',
                  },
                  {
                    title: 'Hybrid Propulsion',
                    description: 'Electric assist for silent cruising',
                  },
                ].map((tech, index) => (
                  <div
                    key={tech.title}
                    className="glass rounded-[32px] p-12"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="text-ocean-light text-4xl font-thin mb-4">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <h3 className="text-2xl font-light text-ink mb-3">{tech.title}</h3>
                    <p className="text-ink/60 font-light leading-relaxed">
                      {tech.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="min-h-screen py-24 px-4 flex items-center justify-center">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-4xl md:text-6xl font-thin text-ink mb-6 tracking-tight">
                Begin Your Journey
              </h2>
              <p className="text-lg text-ink/70 font-light mb-12 leading-relaxed">
                Connect with our team to craft your perfect RIB.
              </p>
              <div className="glass rounded-[32px] p-10 space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-6 py-4 bg-canvas/50 rounded-[24px] text-ink font-light focus:outline-none focus:ring-2 focus:ring-ocean-light"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-6 py-4 bg-canvas/50 rounded-[24px] text-ink font-light focus:outline-none focus:ring-2 focus:ring-ocean-light"
                />
                <textarea
                  placeholder="Tell us about your vision..."
                  rows={4}
                  className="w-full px-6 py-4 bg-canvas/50 rounded-[24px] text-ink font-light focus:outline-none focus:ring-2 focus:ring-ocean-light resize-none"
                />
                <button className="w-full px-8 py-4 bg-ocean-deep text-canvas rounded-full font-light text-base tracking-wide hover:bg-ocean-accent transition-colors">
                  Send Message
                </button>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 px-4 text-center text-ink/50 font-light text-sm">
            <p>© 2026 Luxury RIB. Crafted with precision.</p>
          </footer>
        </div>

        {/* Marine Concierge AI */}
        <MarineConcierge onProactiveNudge={registerProactiveNudgeCallback} />

        {/* Bottom Navigation */}
        <BottomNav />
      </main>
    </ConfiguratorProvider>
  );
}
