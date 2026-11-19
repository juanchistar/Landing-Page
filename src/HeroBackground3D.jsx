import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

// Desactiva el gestor de eventos internos de R3F en el DOM para que nunca capture
// ni bloquee el scroll táctil ni los toques en mobile.
const NOOP_EVENTS = () => ({
  enabled: false,
  priority: 0,
  compute: () => {},
  connected: undefined,
});

/**
 * "Token" 3D: un icosaedro wireframe con nodos en cada vértice,
 * un núcleo sólido brillante y un cubo orbital.
 * Reacciona suavemente al cursor en desktop mediante lerp, y mantiene rotación continua fluida en mobile.
 */
function TokenizedModel({ mouseRef }) {
  const group = useRef();
  const baseRot = useRef(0);

  // Vértices del icosaedro -> nodos de la red
  const nodes = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.6, 1);
    const pos = geo.attributes.position;
    const seen = new Map();
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      const key = v.toArray().map((n) => n.toFixed(3)).join(",");
      if (!seen.has(key)) seen.set(key, v);
    }
    geo.dispose();
    return [...seen.values()];
  }, []);

  useFrame((_, delta) => {
    if (!group.current) return;
    // Rotación suave continua (con delta acotado para evitar saltos tras pausar el loop)
    const dt = Math.min(delta, 0.05);
    baseRot.current += dt * 0.22;

    const mx = mouseRef?.current?.x ?? 0;
    const my = mouseRef?.current?.y ?? 0;

    // Rotación continua base + inclinación suave proporcional al mouse en desktop (lerp)
    const targetRotY = baseRot.current + mx * 0.55;
    const targetRotX = Math.sin(baseRot.current * 0.7) * 0.12 - my * 0.38;

    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRotY, 0.08);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRotX, 0.08);
  });

  return (
    <Float speed={1.4} rotationIntensity={0.16} floatIntensity={0.4}>
      <group ref={group}>
        {/* Malla wireframe exterior: opacidad calibrada para máximo contraste de textos */}
        <Icosahedron args={[1.6, 1]}>
          <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.24} />
        </Icosahedron>

        {/* Nodos de la red */}
        {nodes.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.85} />
          </mesh>
        ))}

        {/* Núcleo sólido brillante */}
        <Icosahedron args={[0.9, 0]}>
          <meshStandardMaterial
            color="#7c3aed"
            emissive="#4c1d95"
            emissiveIntensity={0.55}
            roughness={0.25}
            metalness={0.75}
            wireframe={false}
          />
        </Icosahedron>

        {/* Cubo orbital exterior */}
        <group rotation={[0.4, 0, 0.6]}>
          <mesh position={[2.3, 0, 0]}>
            <boxGeometry args={[0.28, 0.28, 0.28]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.8}
              roughness={0.3}
              metalness={0.7}
            />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function HeroBackground3D() {
  const wrapperRef = useRef(null);
  const canvasElRef = useRef(null);
  const [isInView, setIsInView] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  // Mouse normalizado (-1 a 1) para interacción sutil en desktop sin bloquear eventos táctiles
  const mouseRef = useRef({ x: 0, y: 0 });

  // Detección de dispositivo móvil / táctil
  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth < 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  // Escuchar mousemove a nivel de window SOLO en desktop (puntero fino)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hasFinePointer =
      typeof window.matchMedia === "function" && window.matchMedia("(pointer: fine)").matches;

    if (!hasFinePointer) return;

    const handleMouseMove = (e) => {
      // Coordenadas normalizadas [-1, 1]
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Pausar loop de renderizado WebGL cuando el Hero sale del viewport al scrollear
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.01, rootMargin: "120px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pausar loop si la pestaña pasa a segundo plano en el teléfono
  useEffect(() => {
    const onVisibilityChange = () => {
      setIsPageVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange, { passive: true });
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Limpieza de listeners de WebGL context lost / restored al desmontar
  useEffect(() => {
    return () => {
      const canvas = canvasElRef.current;
      if (canvas && canvas.__bmCleanup) {
        canvas.__bmCleanup();
      }
    };
  }, []);

  const shouldRender = isInView && isPageVisible && !contextLost;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="hero-canvas-wrapper pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      style={{ pointerEvents: "none", touchAction: "pan-y" }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        // En móviles limitamos el DPR a [1, 1.5] para nunca saturar la GPU / VRAM
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        shadows={false}
        // Pausamos completamente el loop de WebGL cuando el usuario scrollea fuera del Hero
        frameloop={shouldRender ? "always" : "never"}
        // Evita que ocultar/mostrar la barra de direcciones móvil dispare resize en cada frame de scroll
        resize={{ scroll: false, debounce: { scroll: 150, resize: 250 } }}
        // Desactivamos los listeners de puntero internos de R3F para no interferir con el scroll táctil
        events={NOOP_EVENTS}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "low-power",
          preserveDrawingBuffer: false,
          failIfMajorPerformanceCaveat: false,
          depth: true,
          stencil: false,
        }}
        style={{ pointerEvents: "none", touchAction: "pan-y", width: "100%", height: "100%" }}
        onCreated={({ gl }) => {
          const domElement = gl.domElement;
          canvasElRef.current = domElement;
          domElement.style.pointerEvents = "none";
          domElement.style.touchAction = "pan-y";

          const handleContextLost = (e) => {
            e.preventDefault();
            setContextLost(true);
          };

          const handleContextRestored = () => {
            setContextLost(false);
          };

          domElement.addEventListener("webglcontextlost", handleContextLost, false);
          domElement.addEventListener("webglcontextrestored", handleContextRestored, false);

          domElement.__bmCleanup = () => {
            domElement.removeEventListener("webglcontextlost", handleContextLost, false);
            domElement.removeEventListener("webglcontextrestored", handleContextRestored, false);
          };
        }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 4, 5]} intensity={1.1} color="#c4b5fd" />
        <pointLight position={[-4, -2, 3]} intensity={7} color="#22d3ee" />
        <TokenizedModel mouseRef={mouseRef} />
      </Canvas>
    </div>
  );
}