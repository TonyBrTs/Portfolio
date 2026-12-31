'use client';

import { Environment, Float, Lightformer, Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';

interface EngineeringCoreProps {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  reducedDetail: boolean;
}

function EngineeringCoreSculpture({ pointerRef, reducedDetail }: EngineeringCoreProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const fragmentsRef = useRef<THREE.Group>(null);

  const fragments = useMemo(
    () => [
      { pos: [2.25, 1.15, 0.45] as [number, number, number], scale: 0.24, rot: [0.6, 0.3, 0.8] as [number, number, number] },
      { pos: [-2.1, -0.95, 0.55] as [number, number, number], scale: 0.21, rot: [0.2, 1.1, 0.4] as [number, number, number] },
      { pos: [1.8, -1.55, -0.35] as [number, number, number], scale: 0.19, rot: [1.0, 0.4, 0.2] as [number, number, number] },
      { pos: [-1.85, 1.45, -0.4] as [number, number, number], scale: 0.17, rot: [0.5, 0.7, 1.2] as [number, number, number] },
      { pos: [0.35, 2.2, -0.5] as [number, number, number], scale: 0.14, rot: [0.9, 0.2, 0.5] as [number, number, number] },
      { pos: [-0.45, -2.15, 0.35] as [number, number, number], scale: 0.15, rot: [0.3, 0.9, 0.7] as [number, number, number] },
    ],
    [],
  );

  const ringNotches = useMemo(() => {
    const items: Array<{ pos: [number, number, number]; rotZ: number }> = [];
    const count = 12;
    const radius = 1.92;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      items.push({
        pos: [Math.cos(angle) * radius, Math.sin(angle) * radius, 0],
        rotZ: angle,
      });
    }
    return items;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef.current?.x ?? 0;
    const py = pointerRef.current?.y ?? 0;

    if (rootRef.current) {
      // Subtle, damped cursor parallax - never aggressive
      const targetRotY = px * 0.22 + Math.sin(t * 0.22) * 0.08;
      const targetRotX = -py * 0.16 + Math.cos(t * 0.18) * 0.05;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, dt * 2.4);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, dt * 2.4);
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += dt * 0.12;
      outerRingRef.current.rotation.x = 0.42 + Math.sin(t * 0.25) * 0.08;
    }

    if (midRingRef.current) {
      midRingRef.current.rotation.y -= dt * 0.18;
      midRingRef.current.rotation.z = 0.78 + Math.cos(t * 0.3) * 0.07;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.24;
      innerRingRef.current.rotation.y += dt * 0.14;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.22;
      coreRef.current.rotation.x += dt * 0.1;
    }

    if (fragmentsRef.current) {
      fragmentsRef.current.rotation.y = t * 0.09;
    }
  });

  const torusSegs = reducedDetail ? 48 : 88;
  const radialSegs = reducedDetail ? 16 : 28;

  return (
    <group ref={rootRef} scale={reducedDetail ? 0.88 : 1.02}>
      <Float speed={1.4} rotationIntensity={0.14} floatIntensity={0.32}>
        {/* Ring 1: Outer Brushed Titanium Gimbal Ring with Precision Notches */}
        <group ref={outerRingRef} rotation={[0.42, 0.28, 0]}>
          <mesh>
            <torusGeometry args={[1.92, 0.095, radialSegs, torusSegs]} />
            <meshStandardMaterial
              color="#9ba7c2"
              metalness={0.94}
              roughness={0.22}
              envMapIntensity={1.6}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[1.79, 0.018, 12, torusSegs]} />
            <meshStandardMaterial
              color="#477BFF"
              emissive="#477BFF"
              emissiveIntensity={1.2}
              metalness={0.6}
              roughness={0.2}
            />
          </mesh>
          {ringNotches.map((notch, idx) => (
            <mesh key={idx} position={notch.pos} rotation={[0, 0, notch.rotZ]}>
              <boxGeometry args={[0.14, 0.045, 0.21]} />
              <meshStandardMaterial
                color="#cfd6e6"
                metalness={0.96}
                roughness={0.14}
              />
            </mesh>
          ))}
        </group>

        {/* Ring 2: Middle Polished Chrome Interlocking Ring */}
        <group ref={midRingRef} rotation={[1.18, -0.45, 0.78]}>
          <mesh>
            <torusGeometry args={[1.48, 0.08, radialSegs, torusSegs]} />
            <meshStandardMaterial
              color="#dbe3f5"
              metalness={0.98}
              roughness={0.1}
              envMapIntensity={1.9}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[1.36, 0.015, 12, torusSegs]} />
            <meshStandardMaterial
              color="#9565FF"
              emissive="#9565FF"
              emissiveIntensity={1.35}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
        </group>

        {/* Ring 3: Inner Smoked-Glass & Cyan Rim Ring */}
        <group ref={innerRingRef} rotation={[-0.65, 0.9, 0.35]}>
          <mesh>
            <torusGeometry args={[1.05, 0.055, radialSegs, torusSegs]} />
            <meshPhysicalMaterial
              color="#1b294a"
              metalness={0.35}
              roughness={0.12}
              transmission={0.52}
              thickness={0.5}
              ior={1.45}
              iridescence={0.65}
              iridescenceIOR={1.3}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[1.05, 0.012, 10, torusSegs]} />
            <meshStandardMaterial
              color="#55E6FF"
              emissive="#55E6FF"
              emissiveIntensity={1.6}
            />
          </mesh>
        </group>

        {/* Core: Suspended Translucent Smoked-Glass Octahedron Prism */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.62, 0]} />
          <meshPhysicalMaterial
            color="#101a35"
            metalness={0.18}
            roughness={0.08}
            transmission={0.72}
            thickness={1.1}
            ior={1.52}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.85}
            iridescenceIOR={1.38}
          />
        </mesh>

        {/* Inner Core Wireframe Specular Facets */}
        <mesh scale={0.44}>
          <octahedronGeometry args={[0.62, 0]} />
          <meshStandardMaterial
            color="#55E6FF"
            emissive="#477BFF"
            emissiveIntensity={1.4}
            wireframe
          />
        </mesh>
      </Float>

      {/* Orbiting Machined Geometric Fragments */}
      <group ref={fragmentsRef}>
        {fragments.map((frag, idx) => (
          <Float
            key={idx}
            speed={1.2 + idx * 0.18}
            rotationIntensity={0.35}
            floatIntensity={0.4}
          >
            <mesh position={frag.pos} rotation={frag.rot} scale={frag.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshPhysicalMaterial
                color={idx % 2 === 0 ? '#8fa4d8' : '#212d4a'}
                metalness={idx % 2 === 0 ? 0.92 : 0.35}
                roughness={0.14}
                clearcoat={0.9}
                iridescence={0.5}
              />
            </mesh>
          </Float>
        ))}
      </group>

      {/* Depth-based Micro-Particles */}
      <Sparkles
        count={reducedDetail ? 18 : 34}
        scale={[6, 5, 4]}
        size={1.6}
        speed={0.22}
        opacity={0.45}
        color="#55E6FF"
      />
    </group>
  );
}

interface HeroSceneCanvasProps {
  pointerRef: React.RefObject<{ x: number; y: number }>;
  reducedDetail?: boolean;
  onReady?: () => void;
}

export default function HeroScene({
  pointerRef,
  reducedDetail = false,
  onReady,
}: HeroSceneCanvasProps) {
  return (
    <Canvas
      dpr={reducedDetail ? [1, 1.25] : [1, 1.75]}
      camera={{ position: [0, 0, 6.2], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      onCreated={() => onReady?.()}
      className="h-full w-full"
    >
      {/* Calibrated Studio Lighting: Electric Blue Key, Violet Rim, Cyan Specular */}
      <ambientLight intensity={0.35} color="#a4b6e0" />
      <directionalLight position={[4.5, 4, 5]} intensity={2.6} color="#477BFF" />
      <directionalLight position={[-5, 2.2, -3]} intensity={2.2} color="#9565FF" />
      <pointLight position={[2.2, -2.5, 3.2]} intensity={1.8} color="#55E6FF" distance={11} />
      <pointLight position={[-2.5, 3, 2]} intensity={1.1} color="#E9ECF5" distance={10} />

      {/* Procedural Studio Reflections (zero external HDR network fetches!) */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#477BFF"
          position={[4, 3, 4]}
          scale={[6, 2, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.8}
          color="#9565FF"
          position={[-5, 1, -2]}
          scale={5}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#55E6FF"
          position={[0, -4, 3]}
          scale={[8, 1.5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#E9ECF5"
          position={[0, 5, 1]}
          scale={[6, 1.5, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <EngineeringCoreSculpture
        pointerRef={pointerRef}
        reducedDetail={reducedDetail}
      />
    </Canvas>
  );
}
