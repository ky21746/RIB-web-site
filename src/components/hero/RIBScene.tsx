'use client';

import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useScroll } from '@/lib/hooks/useScroll';

// Loading placeholder for 3D components
function LoadingPlaceholder() {
    return (
        <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color="#1E3A5F" opacity={0.3} transparent />
        </mesh>
    );
}

// Clean Glassy Sphere - Elegant placeholder until real GLB model loads
function RIBBoat() {
    const meshRef = useRef<THREE.Mesh>(null);
    const { scrollProgress } = useScroll();

    useFrame((state) => {
        if (meshRef.current) {
            // Gentle floating animation
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
            meshRef.current.rotation.y = scrollProgress * Math.PI * 0.3;
        }
    });

    return (
        <mesh ref={meshRef} position={[0, 0, 0]} castShadow>
            <sphereGeometry args={[1.5, 64, 64]} />
            <meshPhysicalMaterial
                color="#1E3A5F"
                metalness={0.1}
                roughness={0.05}
                transmission={0.9}
                thickness={0.5}
                envMapIntensity={2}
                clearcoat={1}
                clearcoatRoughness={0.1}
            />
        </mesh>
    );
}

// Scrollytelling Camera Controller
function ScrollCamera() {
    const { camera } = useThree();
    const { scrollProgress } = useScroll();

    useFrame(() => {
        // Cinematic camera movement: Hull → Cockpit fly-through
        const progress = scrollProgress;

        // Camera position interpolation
        const startPos = new THREE.Vector3(8, 3, 8);
        const midPos = new THREE.Vector3(4, 2, 4);
        const endPos = new THREE.Vector3(-2, 1.5, 0);

        let targetPos: THREE.Vector3;

        if (progress < 0.5) {
            // First half: Hull to mid-ship
            const t = progress * 2;
            targetPos = new THREE.Vector3().lerpVectors(startPos, midPos, t);
        } else {
            // Second half: Mid-ship to cockpit
            const t = (progress - 0.5) * 2;
            targetPos = new THREE.Vector3().lerpVectors(midPos, endPos, t);
        }

        camera.position.lerp(targetPos, 0.1);

        // Look at target interpolation
        const lookAtStart = new THREE.Vector3(0, 0, 0);
        const lookAtEnd = new THREE.Vector3(-1, 1.2, 0);
        const lookAtTarget = new THREE.Vector3().lerpVectors(lookAtStart, lookAtEnd, progress);

        camera.lookAt(lookAtTarget);
    });

    return null;
}

// Ocean Environment
function Ocean() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame(({ clock }) => {
        if (meshRef.current) {
            // Gentle wave animation
            const time = clock.getElapsedTime();
            meshRef.current.position.y = Math.sin(time * 0.5) * 0.1;
        }
    });

    return (
        <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
            <planeGeometry args={[100, 100, 50, 50]} />
            <meshStandardMaterial
                color="#0A2540"
                metalness={0.8}
                roughness={0.2}
                envMapIntensity={0.5}
            />
        </mesh>
    );
}

export default function RIBScene() {
    return (
        <div className="fixed top-0 left-0 w-full h-screen z-0">
            <Canvas
                shadows
                camera={{ position: [0, 2, 8], fov: 50 }}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <ScrollCamera />

                {/* Lighting */}
                <ambientLight intensity={0.4} />
                <directionalLight
                    position={[10, 10, 5]}
                    intensity={1}
                    castShadow
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4A90E2" />

                {/* Ocean Plane */}
                <Suspense fallback={<LoadingPlaceholder />}>
                    <Ocean />
                </Suspense>

                {/* RIB Boat with Suspense */}
                <Suspense fallback={<LoadingPlaceholder />}>
                    <RIBBoat />
                </Suspense>

                {/* Environment Map */}
                <Suspense fallback={null}>
                    <Environment preset="sunset" />
                </Suspense>
            </Canvas>
        </div>
    );
}
