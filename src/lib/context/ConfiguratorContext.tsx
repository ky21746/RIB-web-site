'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

interface ConfiguratorState {
    selectedModel: string | null;
    selectedMaterial: string | null;
    selectedEngine: string | null;
}

interface ConfiguratorContextType {
    state: ConfiguratorState;
    setModel: (model: string) => void;
    setMaterial: (material: string) => void;
    setEngine: (engine: string) => void;
    triggerProactiveNudge: (message: string) => void;
    onProactiveNudge?: (message: string) => void;
}

const ConfiguratorContext = createContext<ConfiguratorContextType | undefined>(undefined);

export function ConfiguratorProvider({
    children,
    onProactiveNudge,
}: {
    children: React.ReactNode;
    onProactiveNudge?: (message: string) => void;
}) {
    const [state, setState] = useState<ConfiguratorState>({
        selectedModel: null,
        selectedMaterial: null,
        selectedEngine: null,
    });

    const setModel = useCallback((model: string) => {
        setState((prev) => ({ ...prev, selectedModel: model }));
    }, []);

    const setMaterial = useCallback((material: string) => {
        setState((prev) => ({ ...prev, selectedMaterial: material }));
    }, []);

    const setEngine = useCallback((engine: string) => {
        setState((prev) => ({ ...prev, selectedEngine: engine }));
    }, []);

    const triggerProactiveNudge = useCallback((message: string) => {
        if (onProactiveNudge) {
            onProactiveNudge(message);
        }
    }, [onProactiveNudge]);

    return (
        <ConfiguratorContext.Provider
            value={{
                state,
                setModel,
                setMaterial,
                setEngine,
                triggerProactiveNudge,
                onProactiveNudge,
            }}
        >
            {children}
        </ConfiguratorContext.Provider>
    );
}

export function useConfigurator() {
    const context = useContext(ConfiguratorContext);
    if (!context) {
        throw new Error('useConfigurator must be used within ConfiguratorProvider');
    }
    return context;
}

// Helper to generate context-aware nudge messages
export function getContextAwareNudge(state: ConfiguratorState): string {
    const { selectedMaterial, selectedEngine } = state;

    if (!selectedMaterial && !selectedEngine) {
        return "I notice you're exploring the configurator. Would you like me to recommend a configuration based on your intended use?";
    }

    if (selectedMaterial && !selectedEngine) {
        const materialNames: Record<string, string> = {
            hypalon: 'Hypalon',
            carbonFiber: 'Carbon Fiber',
            kevlar: 'Kevlar',
        };
        const materialName = materialNames[selectedMaterial] || selectedMaterial;
        return `Great choice on ${materialName}! Let me suggest an engine that pairs perfectly with this material for optimal performance.`;
    }

    if (!selectedMaterial && selectedEngine) {
        const engineNames: Record<string, string> = {
            'mercury-300': 'Mercury 300HP',
            'yamaha-425': 'Yamaha 425HP',
            'twin-350': 'Twin 350HP',
        };
        const engineName = engineNames[selectedEngine] || selectedEngine;
        return `The ${engineName} is an excellent choice! Would you like to see which hull materials maximize its performance potential?`;
    }

    // Both selected
    return "Your configuration looks excellent! Would you like to know the estimated pricing or schedule a sea trial to experience it firsthand?";
}
