"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { createShieldGeometry, fibonacciSphere, palette, useDotMaterial, useWindowPointer } from "./shared";

const GLOBE_RADIUS = 1.7;
const BARRIER_RADIUS = 2.35;
const PACKET_COUNT = 34;
const { damp } = THREE.MathUtils;

function Globe() {
  const spin = useRef<THREE.Group>(null);
  const dots = useDotMaterial(palette.indigo, 40, 0.95);
  const { dotGeometry, arcs } = useMemo(() => {
    const cities = fibonacciSphere(24, GLOBE_RADIUS);
    const arcs = Array.from({ length: 11 }, (_, i) => {
      const from = cities[(i * 5) % cities.length];
      const to = cities[(i * 5 + 8) % cities.length];
      const lift = from.clone().add(to).normalize().multiplyScalar(GLOBE_RADIUS * 1.55);
      return new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(from, lift, to), 40, 0.009, 6);
    });
    return { dotGeometry: new THREE.BufferGeometry().setFromPoints(fibonacciSphere(1300, GLOBE_RADIUS)), arcs };
  }, []);

  useEffect(
    () => () => {
      dotGeometry.dispose();
      arcs.forEach((arc) => arc.dispose());
    },
    [dotGeometry, arcs]
  );

  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.y += Math.min(delta, 0.05) * 0.14;
  });

  return (
    <group ref={spin} rotation={[0.3, 0, 0.15]}>
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS * 0.97, 48, 48]} />
        <meshBasicMaterial color="#e0e7ff" transparent opacity={0.72} />
      </mesh>
      <points geometry={dotGeometry} material={dots} />
      {arcs.map((arc, i) => (
        <mesh key={i} geometry={arc}>
          <meshBasicMaterial color={i % 2 ? palette.blue : palette.violet} transparent opacity={0.55} />
        </mesh>
      ))}
    </group>
  );
}

// Traffic flies toward the globe. Clean packets turn green and pass the barrier;
// the rest stay red and dissolve against it.
function Traffic() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);
  const packets = useRef(
    Array.from({ length: PACKET_COUNT }, (_, i) => ({
      direction: new THREE.Vector3().randomDirection(),
      distance: GLOBE_RADIUS + Math.random() * 2,
      speed: 0.35 + Math.random() * 0.4,
      blocked: i % 3 === 0,
    }))
  );

  useFrame((_, rawDelta) => {
    if (!mesh.current) return;
    const delta = Math.min(rawDelta, 0.05);
    packets.current.forEach((packet, i) => {
      packet.distance -= delta * packet.speed;
      const end = packet.blocked ? BARRIER_RADIUS - 0.12 : GLOBE_RADIUS;
      if (packet.distance <= end) {
        packet.direction.randomDirection();
        packet.distance = 3.7;
      }
      const inside = packet.distance < BARRIER_RADIUS;
      const fadeIn = THREE.MathUtils.clamp((3.7 - packet.distance) * 3, 0, 1);
      dummy.position.copy(packet.direction).multiplyScalar(packet.distance);
      dummy.scale.setScalar(packet.blocked && inside ? 1 + (BARRIER_RADIUS - packet.distance) * 14 : fadeIn);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
      color.set(packet.blocked ? palette.rose : inside ? palette.emerald : palette.blue);
      mesh.current!.setColorAt(i, color);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    if (mesh.current.instanceColor) mesh.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, PACKET_COUNT]} frustumCulled={false}>
      <sphereGeometry args={[0.04, 12, 12]} />
      <meshBasicMaterial transparent opacity={0.9} />
    </instancedMesh>
  );
}

function Scene() {
  const rig = useRef<THREE.Group>(null);
  const shield = useRef<THREE.Group>(null);
  const barrier = useRef<THREE.Mesh>(null);
  const scan = useRef<THREE.Mesh>(null);
  const time = useRef(0);
  const pointer = useWindowPointer();
  const camera = useThree((state) => state.camera);
  const { body, check } = useMemo(createShieldGeometry, []);

  useEffect(
    () => () => {
      body.dispose();
      check.dispose();
    },
    [body, check]
  );

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    time.current += delta;
    camera.position.z = damp(camera.position.z, 8.6, 1.6, delta);
    if (rig.current) {
      rig.current.rotation.y = damp(rig.current.rotation.y, pointer.current.x * 0.4, 3, delta);
      rig.current.rotation.x = damp(rig.current.rotation.x, -pointer.current.y * 0.25, 3, delta);
    }
    if (shield.current) {
      shield.current.position.y = Math.sin(time.current * 1.1) * 0.07;
      shield.current.rotation.y = Math.sin(time.current * 0.6) * 0.3;
    }
    if (barrier.current) barrier.current.rotation.y -= delta * 0.08;
    if (scan.current) {
      const y = Math.sin(time.current * 0.8) * GLOBE_RADIUS;
      const radius = Math.sqrt(Math.max(GLOBE_RADIUS * GLOBE_RADIUS - y * y, 0)) * 1.04;
      scan.current.position.y = y;
      scan.current.scale.set(radius, radius, 1);
    }
  });

  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[-3, 5, 6]} intensity={2.6} />
      <group ref={rig}>
        <Globe />
        <mesh ref={barrier}>
          <icosahedronGeometry args={[BARRIER_RADIUS, 3]} />
          <meshBasicMaterial color={palette.blue} wireframe transparent opacity={0.1} depthWrite={false} />
        </mesh>
        <mesh ref={scan} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1, 0.012, 8, 120]} />
          <meshBasicMaterial color={palette.cyan} />
        </mesh>
        <Traffic />
        <group ref={shield} position={[0, 0, 2.3]} scale={1.05}>
          <mesh geometry={body}>
            <meshStandardMaterial color={palette.indigo} roughness={0.2} metalness={0.35} />
          </mesh>
          <mesh geometry={check}>
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function CyberGlobeScene({ active, onLost }: { active: boolean; onLost: () => void }) {
  return (
    <Canvas
      flat
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 13], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onLost, { once: true })}
    >
      <Scene />
    </Canvas>
  );
}
