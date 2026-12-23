"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { createShieldGeometry, palette, useDotMaterial, useWindowPointer } from "./shared";

const SHELL_RADIUS = 1.75;
const PULSE_COUNT = 22;
const PARTICLE_COUNT = 260;
const { damp } = THREE.MathUtils;

const coreVertex = /* glsl */ `
  uniform float uTime;
  uniform float uBurst;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vWave;

  void main() {
    vec3 p = normalize(position);
    float wave = sin(p.x * 4.0 + uTime * 1.1) * sin(p.y * 5.0 - uTime * 0.9) * sin(p.z * 4.0 + uTime * 0.7);
    wave += 0.5 * sin(p.y * 9.0 + p.x * 6.0 + uTime * 1.6);
    vWave = wave;
    vec3 displaced = position * (1.0 + wave * (0.045 + uBurst * 0.07));
    vec4 view = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-view.xyz);
    gl_Position = projectionMatrix * view;
  }
`;

const coreFragment = /* glsl */ `
  uniform vec3 uDeep;
  uniform vec3 uMid;
  uniform vec3 uBright;
  uniform float uBurst;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vWave;

  void main() {
    float facing = max(dot(normalize(vNormal), normalize(vView)), 0.0);
    float rim = pow(1.0 - facing, 2.2);
    float light = max(dot(normalize(vNormal), normalize(vec3(-0.5, 0.8, 0.6))), 0.0);
    float band = smoothstep(0.35, 0.75, abs(fract(vWave * 1.6) - 0.5) * 2.0);

    vec3 color = mix(uDeep, uMid, smoothstep(-0.9, 0.9, vWave) * 0.7 + light * 0.4);
    color = mix(color, uBright, band * 0.28 + rim * 0.65 + uBurst * 0.25);
    color += pow(light, 22.0) * 0.65;
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

type Edge = [number, number];

function buildNetwork() {
  const geometry = new THREE.IcosahedronGeometry(SHELL_RADIUS, 1);
  const positions = geometry.getAttribute("position");
  const nodes: THREE.Vector3[] = [];
  const lookup = new Map<string, number>();
  const edges = new Map<string, Edge>();

  const nodeAt = (i: number) => {
    const point = new THREE.Vector3().fromBufferAttribute(positions, i);
    const key = point.toArray().map((n) => n.toFixed(3)).join();
    if (!lookup.has(key)) {
      lookup.set(key, nodes.length);
      nodes.push(point);
    }
    return lookup.get(key)!;
  };

  for (let i = 0; i < positions.count; i += 3) {
    const face = [nodeAt(i), nodeAt(i + 1), nodeAt(i + 2)];
    face.forEach((a, k) => {
      const b = face[(k + 1) % 3];
      edges.set(`${Math.min(a, b)}-${Math.max(a, b)}`, [a, b]);
    });
  }
  geometry.dispose();

  const neighbours: number[][] = nodes.map(() => []);
  const linePoints: THREE.Vector3[] = [];
  edges.forEach(([a, b]) => {
    neighbours[a].push(b);
    neighbours[b].push(a);
    linePoints.push(nodes[a], nodes[b]);
  });

  return { nodes, neighbours, lines: new THREE.BufferGeometry().setFromPoints(linePoints) };
}

function Network() {
  const { nodes, neighbours, lines } = useMemo(buildNetwork, []);
  const nodeMesh = useRef<THREE.InstancedMesh>(null);
  const pulseMesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pulses = useRef(
    Array.from({ length: PULSE_COUNT }, (_, i) => {
      const from = i % nodes.length;
      return { from, to: neighbours[from][0], progress: Math.random(), speed: 0.45 + Math.random() * 0.5 };
    })
  );

  useEffect(() => {
    const mesh = nodeMesh.current;
    if (!mesh) return;
    nodes.forEach((node, i) => {
      dummy.position.copy(node);
      dummy.scale.setScalar(i % 4 === 0 ? 1.55 : 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, new THREE.Color(i % 4 === 0 ? palette.blue : palette.indigo));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [nodes, dummy]);

  useEffect(() => () => lines.dispose(), [lines]);

  useFrame((_, rawDelta) => {
    const mesh = pulseMesh.current;
    if (!mesh) return;
    const delta = Math.min(rawDelta, 0.05);
    pulses.current.forEach((pulse, i) => {
      pulse.progress += delta * pulse.speed;
      if (pulse.progress >= 1) {
        const options = neighbours[pulse.to].filter((n) => n !== pulse.from);
        pulse.from = pulse.to;
        pulse.to = options[Math.floor(Math.random() * options.length)];
        pulse.progress = 0;
      }
      dummy.position.lerpVectors(nodes[pulse.from], nodes[pulse.to], pulse.progress);
      dummy.scale.setScalar(0.4 + Math.sin(pulse.progress * Math.PI) * 0.8);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <lineSegments geometry={lines}>
        <lineBasicMaterial color={palette.indigo} transparent opacity={0.24} depthWrite={false} />
      </lineSegments>
      <instancedMesh ref={nodeMesh} args={[undefined, undefined, nodes.length]}>
        <sphereGeometry args={[0.042, 14, 14]} />
        <meshBasicMaterial />
      </instancedMesh>
      <instancedMesh ref={pulseMesh} args={[undefined, undefined, PULSE_COUNT]} frustumCulled={false}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshBasicMaterial color={palette.cyan} />
      </instancedMesh>
    </>
  );
}

const rings = [
  { radius: 2.2, tilt: [1.25, 0.25, 0], speed: 0.5, color: palette.blue },
  { radius: 2.45, tilt: [1.75, -0.5, 0], speed: -0.36, color: palette.indigo },
  { radius: 2.7, tilt: [1.5, 0.75, 0], speed: 0.26, color: palette.violet },
] as const;

function OrbitRing({ radius, tilt, speed, color }: (typeof rings)[number]) {
  const spin = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.z += Math.min(delta, 0.05) * speed;
  });

  return (
    <group rotation={[tilt[0], tilt[1], tilt[2]]}>
      <mesh>
        <torusGeometry args={[radius, 0.009, 8, 160]} />
        <meshBasicMaterial color={color} transparent opacity={0.38} />
      </mesh>
      <group ref={spin}>
        {/* Bright comet arc that travels around the ring. */}
        <mesh>
          <torusGeometry args={[radius, 0.02, 8, 60, 0.9]} />
          <meshBasicMaterial color={color} transparent opacity={0.85} />
        </mesh>
        <mesh position={[radius * Math.cos(0.9), radius * Math.sin(0.9), 0]}>
          <sphereGeometry args={[0.075, 18, 18]} />
          <meshStandardMaterial color={color} roughness={0.2} metalness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

function Shield() {
  const group = useRef<THREE.Group>(null);
  const time = useRef(0);
  const { body, check } = useMemo(createShieldGeometry, []);

  useEffect(
    () => () => {
      body.dispose();
      check.dispose();
    },
    [body, check]
  );

  useFrame((_, delta) => {
    if (!group.current) return;
    time.current += Math.min(delta, 0.05);
    group.current.position.y = -1.5 + Math.sin(time.current * 1.1) * 0.09;
    group.current.rotation.y = -0.25 + Math.sin(time.current * 0.7) * 0.35;
  });

  return (
    <group ref={group} position={[1.65, -1.5, 1.5]} scale={0.66}>
      <mesh geometry={body}>
        <meshStandardMaterial color={palette.blue} roughness={0.22} metalness={0.35} />
      </mesh>
      <mesh geometry={check}>
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function Particles() {
  const points = useRef<THREE.Points>(null);
  const material = useDotMaterial(palette.indigo, 34, 0.6);
  const geometry = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const point = new THREE.Vector3();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      point.randomDirection().multiplyScalar(2.1 + Math.random() * 1.5).toArray(positions, i * 3);
    }
    return new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(positions, 3));
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);
  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y -= Math.min(delta, 0.05) * 0.05;
  });

  return <points ref={points} geometry={geometry} material={material} />;
}

function Scene() {
  const rig = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Group>(null);
  const wave = useRef<THREE.Mesh>(null);
  const burst = useRef(0);
  const pointer = useWindowPointer();
  const camera = useThree((state) => state.camera);
  const [hovered, setHovered] = useState(false);

  const coreMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: coreVertex,
        fragmentShader: coreFragment,
        uniforms: {
          uTime: { value: 0 },
          uBurst: { value: 0 },
          uDeep: { value: new THREE.Color("#312e81") },
          uMid: { value: new THREE.Color(palette.blue) },
          uBright: { value: new THREE.Color("#67e8f9") },
        },
      }),
    []
  );
  useEffect(() => () => coreMaterial.dispose(), [coreMaterial]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    burst.current = damp(burst.current, 0, 1.8, delta);
    coreMaterial.uniforms.uTime.value += delta * (hovered ? 2 : 1);
    coreMaterial.uniforms.uBurst.value = burst.current;

    // Opening move: the camera glides in from further away.
    camera.position.z = damp(camera.position.z, 8.6, 1.6, delta);

    if (rig.current) {
      rig.current.rotation.y = damp(rig.current.rotation.y, pointer.current.x * 0.4, 3, delta);
      rig.current.rotation.x = damp(rig.current.rotation.x, -pointer.current.y * 0.26, 3, delta);
    }
    if (shell.current) {
      shell.current.rotation.y += delta * (0.13 + burst.current * 1.2);
      shell.current.rotation.x += delta * 0.04;
      shell.current.scale.setScalar(1 + burst.current * 0.1);
    }
    if (wave.current) {
      const material = wave.current.material as THREE.MeshBasicMaterial;
      wave.current.scale.setScalar(1 + (1 - burst.current) * 2);
      material.opacity = burst.current * 0.3;
      wave.current.visible = burst.current > 0.02;
    }
  });

  return (
    <>
      <ambientLight intensity={1.4} />
      <directionalLight position={[-3, 5, 6]} intensity={2.6} />
      <group ref={rig}>
        <mesh
          material={coreMaterial}
          onClick={() => {
            burst.current = 1;
          }}
          onPointerOver={() => {
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = "";
          }}
        >
          <icosahedronGeometry args={[0.95, 24]} />
        </mesh>
        <mesh ref={wave} visible={false}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color={palette.cyan} transparent opacity={0} depthWrite={false} side={THREE.BackSide} />
        </mesh>
        <group ref={shell}>
          <Network />
        </group>
        {rings.map((ring) => (
          <OrbitRing key={ring.radius} {...ring} />
        ))}
        <Particles />
        <Shield />
      </group>
    </>
  );
}

export default function AiCoreScene({ active, onLost }: { active: boolean; onLost: () => void }) {
  useEffect(
    () => () => {
      document.body.style.cursor = "";
    },
    []
  );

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
