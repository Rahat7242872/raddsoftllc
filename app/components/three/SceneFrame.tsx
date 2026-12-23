"use client";

import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

const scenes = {
  core: dynamic(() => import("./AiCoreScene"), { ssr: false }),
  globe: dynamic(() => import("./CyberGlobeScene"), { ssr: false }),
};

type SceneFrameProps = {
  scene: keyof typeof scenes;
  /** Text alternative for the 3D scene. */
  label: string;
  /** Shown on phones, without WebGL, with reduced motion, or if the scene fails. */
  fallback: ReactNode;
};

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function supports3d() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return false;
  try {
    // Devices that would render in software get the light fallback instead.
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function SceneFrame({ scene, label, fallback }: SceneFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"pending" | "3d" | "static">("pending");
  const [active, setActive] = useState(true);
  const Scene = scenes[scene];
  const showStatic = useCallback(() => setMode("static"), []);

  // Load the scene only after the page is idle, so it never delays the hero text.
  useEffect(() => {
    const allowed = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let cancel = () => {};

    const choose = () => {
      cancel();
      if (!allowed.matches) {
        setMode("static");
        return;
      }
      const start = () => setMode(supports3d() ? "3d" : "static");
      if ("requestIdleCallback" in window) {
        const id = window.requestIdleCallback(start, { timeout: 1500 });
        cancel = () => window.cancelIdleCallback(id);
      } else {
        const id = setTimeout(start, 300);
        cancel = () => clearTimeout(id);
      }
    };

    choose();
    allowed.addEventListener("change", choose);
    return () => {
      cancel();
      allowed.removeEventListener("change", choose);
    };
  }, []);

  // Stop rendering while the scene is scrolled out of view.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative aspect-square w-full">
      {mode !== "static" && (
        <div
          aria-hidden="true"
          className="absolute inset-[18%] rounded-full bg-linear-to-br from-blue-300/40 to-indigo-400/40 blur-3xl"
        />
      )}
      {mode === "3d" && (
        <div role="img" aria-label={label} className="absolute -inset-[8%] animate-fade-up">
          <SceneBoundary onError={showStatic}>
            <Scene active={active} onLost={showStatic} />
          </SceneBoundary>
        </div>
      )}
      {mode === "static" && fallback}
    </div>
  );
}
