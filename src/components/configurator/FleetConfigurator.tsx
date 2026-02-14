'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useConfigurator, getContextAwareNudge } from '@/lib/context/ConfiguratorContext';
import { useActivityTracker } from '@/lib/hooks/useActivityTracker';

interface ConfigOption {
    id: string;
    name: string;
    description: string;
    image?: string;
}

const materials: ConfigOption[] = [
    {
        id: 'hypalon',
        name: 'Hypalon',
        description: 'Military-grade durability with UV resistance',
    },
    {
        id: 'carbon',
        name: 'Carbon Fiber',
        description: 'Lightweight performance with premium aesthetics',
    },
    {
        id: 'kevlar',
        name: 'Kevlar Composite',
        description: 'Ultimate strength-to-weight ratio',
    },
];

const engines: ConfigOption[] = [
    {
        id: 'mercury-300',
        name: 'Mercury 300HP',
        description: 'Balanced power and efficiency',
    },
    {
        id: 'yamaha-425',
        name: 'Yamaha 425HP',
        description: 'High-performance marine engine',
    },
    {
        id: 'twin-350',
        name: 'Twin 350HP',
        description: 'Maximum power configuration',
    },
];

export default function FleetConfigurator() {
    const { state, setMaterial, setEngine, triggerProactiveNudge } = useConfigurator();
    const [selectedMaterial, setSelectedMaterial] = useState('hypalon');
    const [selectedEngine, setSelectedEngine] = useState('mercury-300');

    // Sync local state with context
    useEffect(() => {
        setMaterial(selectedMaterial);
    }, [selectedMaterial, setMaterial]);

    useEffect(() => {
        setEngine(selectedEngine);
    }, [selectedEngine, setEngine]);

    // Activity tracking for proactive nudges
    const { resetTimer } = useActivityTracker({
        idleThreshold: 15000, // 15 seconds
        onIdle: () => {
            const nudgeMessage = getContextAwareNudge(state);
            triggerProactiveNudge(nudgeMessage);
        },
    });

    const triggerHaptic = () => {
        if ('vibrate' in navigator) {
            navigator.vibrate(15);
        }
    };

    const handleSelection = (type: 'material' | 'engine', id: string) => {
        triggerHaptic();
        resetTimer(); // Reset idle timer on user interaction
        if (type === 'material') {
            setSelectedMaterial(id);
        } else {
            setSelectedEngine(id);
        }
    };

    return (
        <section id="configure" className="min-h-screen py-32 px-4 relative z-10">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-32"
                >
                    <h2 className="text-5xl md:text-7xl font-light text-ink mb-6 tracking-tight">
                        Configure
                    </h2>
                    <p className="text-xl text-ink/60 font-light max-w-2xl mx-auto leading-relaxed">
                        Tailor every detail to your vision.
                    </p>
                </motion.div>

                {/* Bento Grid Configuration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Materials Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="glass rounded-[32px] p-12"
                    >
                        <h3 className="text-2xl font-light text-ink mb-8">Material</h3>
                        <div className="space-y-4">
                            {materials.map((material) => (
                                <button
                                    key={material.id}
                                    onClick={() => handleSelection('material', material.id)}
                                    className={`w-full text-left p-6 rounded-[24px] transition-all ${selectedMaterial === material.id
                                        ? 'bg-ocean-deep text-canvas'
                                        : 'bg-canvas/50 text-ink hover:bg-ocean-deep/10'
                                        }`}
                                >
                                    <div className="font-light text-lg mb-2">{material.name}</div>
                                    <div className={`text-sm font-light ${selectedMaterial === material.id ? 'text-canvas/80' : 'text-ink/60'
                                        }`}>
                                        {material.description}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Engines Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="glass rounded-[32px] p-12"
                    >
                        <h3 className="text-2xl font-light text-ink mb-8">Engine</h3>
                        <div className="space-y-4">
                            {engines.map((engine) => (
                                <button
                                    key={engine.id}
                                    onClick={() => handleSelection('engine', engine.id)}
                                    className={`w-full text-left p-6 rounded-[24px] transition-all ${selectedEngine === engine.id
                                        ? 'bg-ocean-deep text-canvas'
                                        : 'bg-canvas/50 text-ink hover:bg-ocean-deep/10'
                                        }`}
                                >
                                    <div className="font-light text-lg mb-2">{engine.name}</div>
                                    <div className={`text-sm font-light ${selectedEngine === engine.id ? 'text-canvas/80' : 'text-ink/60'
                                        }`}>
                                        {engine.description}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Summary Card - Full Width */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="md:col-span-2 glass rounded-[32px] p-8"
                    >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div>
                                <h4 className="text-xl font-light text-ink mb-2">Your Configuration</h4>
                                <p className="text-ink/70 font-light">
                                    {materials.find(m => m.id === selectedMaterial)?.name} •{' '}
                                    {engines.find(e => e.id === selectedEngine)?.name}
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => {
                                        triggerHaptic();
                                        resetTimer();
                                        // TODO: Implement share functionality
                                    }}
                                    className="px-6 py-4 bg-canvas border border-ink/10 text-ink rounded-full font-light text-base tracking-wide hover:bg-ink/5 transition-colors"
                                >
                                    Share Config
                                </button>
                                <button
                                    onClick={() => {
                                        triggerHaptic();
                                        resetTimer();
                                    }}
                                    className="px-8 py-4 bg-ocean-deep text-canvas rounded-full font-light text-base tracking-wide hover:bg-ocean-accent transition-colors"
                                >
                                    Request Quote
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
