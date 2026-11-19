import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron } from "@react-three/drei";
import * as THREE from "three";

/**
 * "Token" 3D: un icosaedro wireframe con nodos en cada vértice,
 * un núcleo sólido brillante y un cubo orbital.
 */
function TokenizedModel() {
  const group = useRef();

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

  useFrame((state, delta) => {
    if (!group.current) return;
    // Rotación suave continua (con delta acotado para evitar saltos de frame)
    group.current.rotation.y += Math.min(delta, 0.1) * 0.18;

    // Reacción sutil al mouse en desktop
    if (state.pointer) {
      const targetX = state.pointer.y * 0.25;
      const targetZ = -state.pointer.x * 0.2;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.05);
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, targetZ, 0.05);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={group}>
        {/* Malla wireframe exterior */}
        <Icosahedron args={[1.6, 1]}>
          <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.35} />
        </Icosahedron>

        {/* Nodos de la red */}
        {nodes.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshBasicMaterial color="#22d3ee" />
          </mesh>
        ))}

        {/* Núcleo sólido brillante */}
        <Icosahedron args={[0.9, 0]}>
          <meshStandardMaterial
            color="#7c3aed"
            emissive="#4c1d95"
            emissiveIntensity={0.6}
            roughness={0.25}
            metalness={0.75}
            wireframe={false}
          />
        </Icosahedron>

        {/* Cubo orbital exterior */}
        <group rotation={[0.4, 0, 0.6]}>
          <mesh position={[2.3, 0, 0]}>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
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
  // Detección de móvil para limitar DPR a [1, 1.5] y apagar antialias en teléfonos
  const isMobile =
    typeof window !== "undefined" &&
    (window.innerWidth < 768 || (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0));

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      // En móviles limitamos el DPR a 1.5 máximo para evitar saturar la memoria VRAM de iOS Safari
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: "low-power",
        preserveDrawingBuffer: false,
        failIfMajorPerformanceCaveat: false,
      }}
      style={{ pointerEvents: "none", width: "100%", height: "100%" }}
      onCreated={({ gl }) => {
        // Manejo silencioso de pérdida de contexto WebGL
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => {
            e.preventDefault();
            console.warn("WebGL context lost handled gracefully");
          },
          false
        );
      }}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 5]} intensity={1} color="#c4b5fd" />
      <pointLight position={[-4, -2, 3]} intensity={8} color="#22d3ee" />
      <TokenizedModel />
    </Canvas>
  );
}
