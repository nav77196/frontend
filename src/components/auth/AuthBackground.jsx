"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AuthBackground() {
  const vantaRef = useRef(null);
  const effectRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      const NET = (await import("vanta/dist/vanta.net.min")).default;

      if (!mounted || effectRef.current || !vantaRef.current) return;

      effectRef.current = NET({
        el: vantaRef.current,
        THREE,

        mouseControls: true,
        touchControls: true,
        gyroControls: false,

        minHeight: 200,
        minWidth: 200,

        scale: 1,
        scaleMobile: 1,

        // Cyber Blue Theme
        backgroundColor: 0x081120,

        color: 0x3b82f6,
        points: 12,
        maxDistance: 22,
        spacing: 18,

        showDots: true,
      });
    };

    init();

    return () => {
      mounted = false;

      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={vantaRef}
      className="fixed inset-0"
    />
  );
}