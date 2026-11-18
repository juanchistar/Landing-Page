import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, Edges } from "@react-three/drei";
import * as THREE from "three";

/**
 * "Token" 3D: un icosaedro wireframe (el modelo) con nodos en cada vértice
 * (la red/blockchain), un núcleo sólido brillante y un cubo orbital.
 */
function TokenizedModel() {
  const group = useRef();

  // Vértices únicos del icosaedro -> nodos de la red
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
    // Rotación automática lenta
    group.current.rotation.y += delta * 0.15;
    // Reacción suave al mouse (state.pointer va de -1 a 1)
    const targetX = state.pointer.y * 0.4;
    const targetZ = -state.pointer.x * 0.3;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, targetZ, 0.05);
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, state.pointer.x * 0.3, 0.05);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.6}>
      <group ref={group}>
        {/* Malla wireframe exterior */}
        <Icosahedron args={[1.6, 1]}>
          <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.35} />
        </Icosahedron>

        {/* Nodos de la red */}
        {nodes.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? "#22d3ee" : "#c084fc"}
              emissive={i % 3 === 0 ? "#22d3ee" : "#c084fc"}
              emissiveIntensity={1.5}
            />
          </mesh>
        ))}

        {/* Núcleo: el "modelo 3D" tokenizado */}
        <Icosahedron args={[0.7, 0]}>
          <meshStandardMaterial
            color="#7c3aed"
            emissive="#4c1d95"
            emissiveIntensity={0.6}
            metalness={0.6}
            roughness={0.2}
            flatShading
          />
          <Edges color="#e9d5ff" />
        </Icosahedron>
      </group>
    </Float>
  );
}

export default function HeroBackground3D() {
  // En dispositivos táctiles no conectamos eventos al #root: evita que el canvas
  // intercepte los toques (menú hamburguesa, links) en iOS Safari.
  const isTouch =
    typeof window !== "undefined" &&
    (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768);

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={isTouch ? [1, 1.5] : [1, 2]}
      gl={{ antialias: !isTouch, alpha: true, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
      {...(!isTouch && {
        // Captura el mouse en toda la ventana aunque el canvas esté detrás del contenido
        eventSource: document.getElementById("root"),
        eventPrefix: "client",
      })}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1} color="#c4b5fd" />
      <pointLight position={[-4, -2, 3]} intensity={8} color="#22d3ee" />
      <TokenizedModel />
    </Canvas>
  );
}
