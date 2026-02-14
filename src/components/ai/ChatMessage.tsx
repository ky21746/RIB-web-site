'use client';

import { motion } from 'framer-motion';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
}

interface ChatMessageProps {
    message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
    const isUser = message.role === 'user';

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
        >
            <div
                className={`max-w-[80%] px-4 py-3 rounded-[20px] ${isUser
                        ? 'bg-ocean-deep text-canvas'
                        : 'bg-canvas border border-ink/10 text-ink'
                    }`}
            >
                <p className="text-sm font-light leading-relaxed whitespace-pre-wrap">
                    {message.content}
                </p>
            </div>
        </motion.div>
    );
}
