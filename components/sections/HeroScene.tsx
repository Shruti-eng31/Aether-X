"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useMousePosition } from "@/components/hooks/useMousePosition";

function ProductMonolith() {
  const group = useRef<THREE.Group>(null);
  const glass = useRef<THREE.Mesh>(null);
  const mouse = useMousePosition();

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, (mouse.x - 0.5) * 0.65, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, (mouse.y - 0.5) * -0.42, 0.05);
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.85) * 0.08;
    if (glass.current) {
      glass.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.55) * 0.04;
    }
  });

  return (
    <group ref={group} rotation={[0.05, -0.32, -0.04]}>
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[2.25, 3.85, 0.22, 18, 28, 4]} />
        <meshPhysicalMaterial
          color="#0b0d10"
          metalness={0.72}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.16}
        />
      </mesh>
      <mesh ref={glass} position={[0, 0.02, 0.126]}>
        <planeGeometry args={[2.08, 3.68, 18, 28]} />
        <meshPhysicalMaterial
          color="#101820"
          transparent
          opacity={0.82}
          roughness={0.05}
          metalness={0.18}
          clearcoat={1}
          transmission={0.2}
        />
      </mesh>
      <mesh position={[0.58, 1.15, 0.154]}>
        <circleGeometry args={[0.34, 48]} />
        <meshStandardMaterial color="#06111f" emissive="#0071e3" emissiveIntensity={0.42} />
      </mesh>
      <mesh position={[-0.45, -0.72, 0.158]}>
        <ringGeometry args={[0.58, 0.6, 96]} />
        <meshStandardMaterial color="#f5f5f7" emissive="#88c8ff" emissiveIntensity={0.55} transparent opacity={0.82} />
      </mesh>
      <mesh rotation={[0.15, 0.12, -0.18]} position={[0.1, -0.1, 0.18]}>
        <torusGeometry args={[1.48, 0.008, 12, 160]} />
        <meshStandardMaterial color="#0071e3" emissive="#0071e3" emissiveIntensity={1.2} />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const array = new Float32Array(260 * 3);
    for (let i = 0; i < 260; i += 1) {
      array[i * 3] = (Math.random() - 0.5) * 9;
      array[i * 3 + 1] = (Math.random() - 0.5) * 7;
      array[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return array;
  }, []);

  useFrame((state) => {
    if (!points.current) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.025;
    points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.06;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#f5f5f7" transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 6.4], fov: 38 }}
      className="h-full w-full"
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#000000"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 3, 4]} intensity={2.8} color="#ffffff" castShadow />
      <pointLight position={[-3, 1.8, 2]} intensity={4} color="#0071e3" />
      <pointLight position={[2, -2, 3]} intensity={2.2} color="#f5f5f7" />
      <ParticleField />
      <ProductMonolith />
    </Canvas>
  );
}
