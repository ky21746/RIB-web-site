'use client';

import { useEffect, useRef, useCallback } from 'react';

interface UseActivityTrackerOptions {
    idleThreshold?: number; // milliseconds
    onIdle?: () => void;
    onActive?: () => void;
}

export function useActivityTracker({
    idleThreshold = 15000, // 15 seconds default
    onIdle,
    onActive,
}: UseActivityTrackerOptions) {
    const lastActivityRef = useRef<number>(Date.now());
    const isIdleRef = useRef<boolean>(false);
    const timerRef = useRef<NodeJS.Timeout>();

    const resetTimer = useCallback(() => {
        const wasIdle = isIdleRef.current;
        lastActivityRef.current = Date.now();
        isIdleRef.current = false;

        if (wasIdle && onActive) {
            onActive();
        }

        // Clear existing timer
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }

        // Set new idle timer
        timerRef.current = setTimeout(() => {
            isIdleRef.current = true;
            if (onIdle) {
                onIdle();
            }
        }, idleThreshold);
    }, [idleThreshold, onIdle, onActive]);

    useEffect(() => {
        // Start initial timer
        resetTimer();

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, [resetTimer]);

    return {
        resetTimer,
        isIdle: isIdleRef.current,
        lastActivity: lastActivityRef.current,
    };
}
