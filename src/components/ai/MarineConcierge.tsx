'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ChatMessage from './ChatMessage';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    isProactive?: boolean; // Flag for AI-initiated messages
}

interface MarineConciergeProps {
    onProactiveNudge?: (callback: (message: string) => void) => void;
}

export default function MarineConcierge({ onProactiveNudge }: MarineConciergeProps = {}) {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const triggerHaptic = () => {
        if (typeof window !== 'undefined' && 'vibrate' in navigator) {
            navigator.vibrate(10);
        }
    };

    const handleOpen = () => {
        setIsOpen(true);
        triggerHaptic();
    };

    const handleClose = () => {
        setIsOpen(false);
        triggerHaptic();
    };

    // Handle proactive nudges from configurator
    useEffect(() => {
        if (onProactiveNudge) {
            // Register callback with parent (using ref, so no re-render triggered)
            onProactiveNudge((message: string) => {
                // Add proactive message
                const proactiveMessage: Message = {
                    id: Date.now().toString(),
                    role: 'assistant',
                    content: message,
                    isProactive: true,
                };
                setMessages((prev) => [...prev, proactiveMessage]);

                // Auto-open chat with subtle animation
                setIsOpen(true);
                triggerHaptic();
            });
        }
    }, [onProactiveNudge]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input.trim(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [...messages, userMessage].map((m) => ({
                        role: m.role,
                        content: m.content,
                    })),
                }),
            });

            if (!response.ok) throw new Error('Failed to get response');

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();
            let assistantMessage = '';

            const assistantId = (Date.now() + 1).toString();
            setMessages((prev) => [
                ...prev,
                { id: assistantId, role: 'assistant', content: '' },
            ]);

            if (reader) {
                while (true) {
                    const { done, value } = await reader.read();
                    if (done) break;

                    const chunk = decoder.decode(value);
                    const lines = chunk.split('\n');

                    for (const line of lines) {
                        if (line.startsWith('0:')) {
                            const text = line.substring(2).replace(/^"|"$/g, '');
                            assistantMessage += text;
                            setMessages((prev) =>
                                prev.map((m) =>
                                    m.id === assistantId ? { ...m, content: assistantMessage } : m
                                )
                            );
                        }
                    }
                }
            }
        } catch (error) {
            console.error('Chat error:', error);
            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now().toString(),
                    role: 'assistant',
                    content: 'Sorry, I encountered an error. Please try again.',
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Floating Action Button */}
            <motion.button
                onClick={handleOpen}
                className="fixed bottom-24 right-6 z-40 w-16 h-16 rounded-full bg-ocean-deep text-canvas shadow-lg flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1, type: 'spring', stiffness: 300, damping: 20 }}
            >
                {/* Wave icon */}
                <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M2 12c.6-2.5 2.5-4 5-4s4.4 1.5 5 4c.6-2.5 2.5-4 5-4s4.4 1.5 5 4" />
                    <path d="M2 17c.6-2.5 2.5-4 5-4s4.4 1.5 5 4c.6-2.5 2.5-4 5-4s4.4 1.5 5 4" />
                </svg>
            </motion.button>

            {/* Chat Overlay - Only When Open */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* No full-screen backdrop - chat window only */}
                        <motion.div
                            initial={{ opacity: 0, y: 100, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 100, scale: 0.9 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                            className="fixed bottom-6 right-6 w-[420px] h-[600px] z-50"
                        >
                            <div className="glass rounded-[32px] h-full flex flex-col overflow-hidden">
                                {/* Header - Generous Padding */}
                                <div className="px-8 py-6 border-b border-ink/10 flex items-center justify-between">
                                    <div>
                                        <h3 className="text-xl font-light text-ink">Marine Concierge</h3>
                                        <p className="text-sm text-ink/60 font-light">Your RIB specialist</p>
                                    </div>
                                    <button
                                        onClick={handleClose}
                                        className="w-8 h-8 rounded-full bg-ink/5 hover:bg-ink/10 flex items-center justify-center transition-colors"
                                    >
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                        >
                                            <path d="M18 6L6 18M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Messages - Generous Padding */}
                                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                    {messages.length === 0 && (
                                        <div className="text-center py-12">
                                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-ocean-deep/10 flex items-center justify-center">
                                                <svg
                                                    width="32"
                                                    height="32"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.5"
                                                    className="text-ocean-deep"
                                                >
                                                    <path d="M2 12c.6-2.5 2.5-4 5-4s4.4 1.5 5 4c.6-2.5 2.5-4 5-4s4.4 1.5 5 4" />
                                                    <path d="M2 17c.6-2.5 2.5-4 5-4s4.4 1.5 5 4c.6-2.5 2.5-4 5-4s4.4 1.5 5 4" />
                                                </svg>
                                            </div>
                                            <p className="text-ink/60 font-light text-sm">
                                                Welcome aboard. How can I help you explore our fleet today?
                                            </p>
                                        </div>
                                    )}

                                    {messages.map((message) => (
                                        <ChatMessage key={message.id} message={message} />
                                    ))}

                                    {isLoading && (
                                        <div className="flex items-center gap-2 text-ink/60">
                                            <div className="flex gap-1">
                                                <motion.div
                                                    className="w-2 h-2 rounded-full bg-ocean-deep/60"
                                                    animate={{ scale: [1, 1.2, 1] }}
                                                    transition={{ repeat: Infinity, duration: 1, delay: 0 }}
                                                />
                                                <motion.div
                                                    className="w-2 h-2 rounded-full bg-ocean-deep/60"
                                                    animate={{ scale: [1, 1.2, 1] }}
                                                    transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                                                />
                                                <motion.div
                                                    className="w-2 h-2 rounded-full bg-ocean-deep/60"
                                                    animate={{ scale: [1, 1.2, 1] }}
                                                    transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                                                />
                                            </div>
                                            <span className="text-sm font-light">Thinking...</span>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Input */}
                                <form onSubmit={handleSubmit} className="px-6 py-4 border-t border-ink/10">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={input}
                                            onChange={(e) => setInput(e.target.value)}
                                            placeholder="Ask about our RIBs..."
                                            className="flex-1 px-4 py-3 rounded-[24px] bg-canvas border border-ink/10 focus:border-ocean-light focus:outline-none text-ink placeholder:text-ink/40 font-light"
                                            disabled={isLoading}
                                        />
                                        <button
                                            type="submit"
                                            disabled={isLoading || !input.trim()}
                                            className="px-6 py-3 rounded-[24px] bg-ocean-deep text-canvas font-light disabled:opacity-50 disabled:cursor-not-allowed hover:bg-ocean-accent transition-colors"
                                        >
                                            Send
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
