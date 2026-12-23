import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export const palette = {
  navy: "#1e1b4b",
  blue: "#2563eb",
  indigo: "#4f46e5",
  violet: "#7c3aed",
  cyan: "#22d3ee",
  rose: "#f43f5e",
  emerald: "#10b981",
} as const;

/** Pointer position over the whole window, from -1 to 1 on both axes. */
export function useWindowPointer() {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return pointer;
}

/** Evenly spread points on a sphere. */
export function fibonacciSphere(count: number, radius: number) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    return new THREE.Vector3(Math.cos(golden * i) * r, y, Math.sin(golden * i) * r).multiplyScalar(radius);
  });
}

/** Round, soft dots that shrink with distance and fade on the far side of the scene. */
export function useDotMaterial(color: string, size: number, opacity: number) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          uColor: { value: new THREE.Color(color) },
          uSize: { value: size },
          uOpacity: { value: opacity },
        },
        vertexShader: /* glsl */ `
          uniform float uSize;
          varying float vFade;
          void main() {
            vec4 view = modelViewMatrix * vec4(position, 1.0);
            float centerDepth = -(modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
            vFade = smoothstep(-2.4, 2.0, centerDepth + view.z);
            gl_PointSize = uSize / -view.z;
            gl_Position = projectionMatrix * view;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor;
          uniform float uOpacity;
          varying float vFade;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float alpha = smoothstep(0.5, 0.3, d) * uOpacity * mix(0.12, 1.0, vFade);
            if (alpha < 0.01) discard;
            gl_FragColor = vec4(uColor, alpha);
            #include <colorspace_fragment>
          }
        `,
      }),
    [color, size, opacity]
  );

  useEffect(() => () => material.dispose(), [material]);
  return material;
}

/** Shield body and check mark, centred on the origin and about one unit wide. */
export function createShieldGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.62);
  shape.bezierCurveTo(0.18, 0.5, 0.34, 0.45, 0.5, 0.44);
  shape.bezierCurveTo(0.53, 0, 0.42, -0.42, 0, -0.64);
  shape.bezierCurveTo(-0.42, -0.42, -0.53, 0, -0.5, 0.44);
  shape.bezierCurveTo(-0.34, 0.45, -0.18, 0.5, 0, 0.62);

  const body = new THREE.ExtrudeGeometry(shape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelSize: 0.05,
    bevelThickness: 0.05,
    bevelSegments: 5,
    curveSegments: 24,
  });
  body.translate(0, 0, -0.05);

  const path = new THREE.CurvePath<THREE.Vector3>();
  const start = new THREE.Vector3(-0.2, 0.0, 0.13);
  const corner = new THREE.Vector3(-0.05, -0.16, 0.13);
  const end = new THREE.Vector3(0.23, 0.18, 0.13);
  path.add(new THREE.LineCurve3(start, corner));
  path.add(new THREE.LineCurve3(corner, end));
  const check = new THREE.TubeGeometry(path as unknown as THREE.Curve<THREE.Vector3>, 48, 0.038, 10, false);

  return { body, check };
}
