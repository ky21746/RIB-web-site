'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavItem {
    label: string;
    href: string;
}

const navItems: NavItem[] = [
    { label: 'Fleet', href: '#fleet' },
    { label: 'Configure', href: '#configure' },
    { label: 'Technology', href: '#technology' },
    { label: 'Contact', href: '#contact' },
];

export default function BottomNav() {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleNavClick = (href: string) => {
        setIsExpanded(false);
        // Smooth scroll to section
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Haptic feedback (if supported)
    const triggerHaptic = () => {
        if ('vibrate' in navigator) {
            navigator.vibrate(10);
        }
    };

    return (
        <>
            {/* Bottom-Anchor Navigation - Mobile First */}
            <motion.nav
                className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-6 md:pb-8"
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
                <div className="max-w-md mx-auto w-full">
                    {/* Main Nav Container - Glassmorphism */}
                    <div className="glass rounded-[32px] px-8 py-6 flex items-center justify-between w-full">
                        {/* Logo/Brand */}
                        <button
                            onClick={() => {
                                triggerHaptic();
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="text-ink font-light text-lg tracking-wide"
                        >
                            RIB
                        </button>

                        {/* Nav Toggle */}
                        <button
                            onClick={() => {
                                triggerHaptic();
                                setIsExpanded(!isExpanded);
                            }}
                            className="w-12 h-12 rounded-full bg-ocean-deep flex items-center justify-center"
                            aria-label="Toggle navigation"
                        >
                            <motion.div
                                animate={{ rotate: isExpanded ? 45 : 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <svg
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    className="text-canvas"
                                >
                                    <line x1="12" y1="5" x2="12" y2="19" />
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                </svg>
                            </motion.div>
                        </button>

                        {/* Primary CTA */}
                        <button
                            onClick={() => {
                                triggerHaptic();
                                handleNavClick('#configure');
                            }}
                            className="px-6 py-3 bg-ocean-deep text-canvas rounded-full font-light text-sm tracking-wide hover:bg-ocean-accent transition-colors"
                        >
                            Configure
                        </button>
                    </div>

                    {/* Expanded Menu */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 20, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                                className="glass rounded-[32px] mt-3 p-4 space-y-2"
                            >
                                {navItems.map((item, index) => (
                                    <motion.button
                                        key={item.href}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        onClick={() => {
                                            triggerHaptic();
                                            handleNavClick(item.href);
                                        }}
                                        className="w-full text-left px-6 py-4 rounded-[24px] text-ink font-light text-lg hover:bg-ocean-deep/10 transition-colors"
                                    >
                                        {item.label}
                                    </motion.button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.nav>

            {/* Backdrop */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsExpanded(false)}
                        className="fixed inset-0 bg-ink/20 backdrop-blur-sm z-40"
                    />
                )}
            </AnimatePresence>
        </>
    );
}
