import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const SONEIUM_MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 36">
<path d="M20.323 27.735a9.99 9.99 0 0 1-9.388-2.642 9.686 9.686 0 0 1-1.57-12.062 16.8 16.8 0 0 1 2.72-3.354c3.322-3.31 9.422-9.333 9.422-9.333A18 18 0 0 0 .536 13.648 18.014 18.014 0 0 0 12.797 35.25z"/>
<path d="M15.69 8.272a9.98 9.98 0 0 1 9.387 2.642c3.292 3.293 3.935 8.18 1.558 12.044a17 17 0 0 1-2.72 3.36c-3.323 3.305-9.423 9.332-9.423 9.332a18 18 0 0 0 21.002-13.3A18.013 18.013 0 0 0 23.198.74z"/>
</svg>`;

function buildSoneiumCoreGeometry() {
  const data = new SVGLoader().parse(SONEIUM_MARK_SVG);
  const geos = [];
  data.paths.forEach((path) => {
    SVGLoader.createShapes(path).forEach((shape) => {
      geos.push(
        new THREE.ExtrudeGeometry(shape, {
          depth: 3.4,
          bevelEnabled: true,
          bevelThickness: 0.55,
          bevelSize: 0.42,
          bevelSegments: 3,
          curveSegments: 24,
        })
      );
    });
  });
  const merged = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());
  merged.scale(1, -1, 1);
  merged.computeBoundingBox();
  merged.center();
  // Normalizar tamaño para que a scale=1.0 mida ~1.18 unidades y nunca salga del cubo exterior (1.95)
  const size = new THREE.Vector3();
  merged.boundingBox.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  merged.scale(1.18 / maxDim, 1.18 / maxDim, 1.18 / maxDim);
  merged.computeVertexNormals();
  return merged;
}

// Desactiva eventos DOM internos del Canvas para nunca bloquear el scroll táctil ni clics
const NOOP_EVENTS = () => ({
  enabled: false,
  priority: 0,
  compute: () => {},
  connected: undefined,
});

/**
 * Núcleo 3D futurista de BlockMaker sincronizado con el scroll (0.0 -> 1.0),
 * encuadrado limpio dentro del panel derecho (55%) sin invadir la columna de texto:
 *  - 0.00 - 0.25: Malla técnica CAD wireframe (STL / 3MF) con ejes de calibración.
 *  - 0.25 - 0.50: Partículas IPFS convergen y se ensambla el núcleo sólido facetado.
 *  - 0.50 - 0.75: Se activa el escudo energético criptográfico cian/violeta (ERC-1155 / ERC-2981).
 *  - 0.75 - 1.00: Acercamiento cinematográfico final contenido en el panel derecho.
 */
function BlockMakerScrollCore({ progressRef, mouseRef, isMobile }) {
  const rootGroup = useRef();
  const wireframeGroup = useRef();
  const coreGroup = useRef();
  const coreSolidMatRef = useRef();
  const coreWireMatRef = useRef();
  const shieldGroup = useRef();
  const shieldMeshMatRef = useRef();
  const ring1MatRef = useRef();
  const ring2MatRef = useRef();
  const particlesRef = useRef();
  const particlesMatRef = useRef();
  const cadEdgesMatRef = useRef();
  const bracketsMatRef = useRef();
  const rimLightRef = useRef();

  const smoothProgress = useRef(0);
  const idleTime = useRef(0);

  // Aristas del cubo técnico CAD
  const cadBoxEdges = useMemo(() => {
    const box = new THREE.BoxGeometry(1.95, 1.95, 1.95);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  // Sub-cubo interno de calibración CAD
  const innerCadEdges = useMemo(() => {
    const box = new THREE.BoxGeometry(1.3, 1.3, 1.3);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  // Nube de partículas IPFS determinística (pura para React Compiler)
  const particleData = useMemo(() => {
    const count = isMobile ? 110 : 180;
    const startPos = new Float32Array(count * 3);
    const targetPos = new Float32Array(count * 3);
    const currentPos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const cyan = new THREE.Color("#00F0FF");
    const violet = new THREE.Color("#8B5CF6");
    const blue = new THREE.Color("#2563EB");

    const pseudoRand = (seed) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };

    for (let i = 0; i < count; i++) {
      const theta = pseudoRand(i * 4 + 1) * Math.PI * 2;
      const phi = Math.acos(2 * pseudoRand(i * 4 + 2) - 1);
      const rStart = 2.6 + pseudoRand(i * 4 + 3) * 1.5;

      startPos[i * 3] = rStart * Math.sin(phi) * Math.cos(theta);
      startPos[i * 3 + 1] = rStart * Math.sin(phi) * Math.sin(theta);
      startPos[i * 3 + 2] = rStart * Math.cos(phi);

      const rTarget = 0.95 + pseudoRand(i * 4 + 4) * 0.42;
      targetPos[i * 3] = rTarget * Math.sin(phi) * Math.cos(theta + 1.2);
      targetPos[i * 3 + 1] = rTarget * Math.sin(phi) * Math.sin(theta + 1.2);
      targetPos[i * 3 + 2] = rTarget * Math.cos(phi);

      currentPos[i * 3] = startPos[i * 3];
      currentPos[i * 3 + 1] = startPos[i * 3 + 1];
      currentPos[i * 3 + 2] = startPos[i * 3 + 2];

      const c = i % 3 === 0 ? cyan : i % 3 === 1 ? violet : blue;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return { count, startPos, targetPos, currentPos, colors };
  }, [isMobile]);

  // Vértices del escudo geodésico
  const shieldNodes = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.58, 1);
    const pos = geo.attributes.position;
    const seen = new Map();
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i);
      const key = v.toArray().map((n) => n.toFixed(2)).join(",");
      if (!seen.has(key)) seen.set(key, v);
    }
    geo.dispose();
    return [...seen.values()];
  }, []);

  // Geometría 3D extruida del logo oficial de Soneium para el núcleo central
  const soneiumCoreGeo = useMemo(() => buildSoneiumCoreGeometry(), []);

  useEffect(() => {
    return () => {
      cadBoxEdges.dispose();
      innerCadEdges.dispose();
      soneiumCoreGeo.dispose();
    };
  }, [cadBoxEdges, innerCadEdges, soneiumCoreGeo]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    idleTime.current += dt;

    const targetP = THREE.MathUtils.clamp(progressRef.current ?? 0, 0, 1);
    smoothProgress.current = THREE.MathUtils.lerp(smoothProgress.current, targetP, 0.085);
    const p = smoothProgress.current;

    const mx = mouseRef?.current?.x ?? 0;
    const my = mouseRef?.current?.y ?? 0;

    // 1. Cámara centrada en el panel derecho (55%), distancia calibrada para cero clipping en Fase 4
    const baseZ = isMobile ? 7.2 : 7.0;
    const closeZ = isMobile ? 6.2 : 6.25;
    const camZ = THREE.MathUtils.lerp(baseZ, closeZ, THREE.MathUtils.smoothstep(p, 0.0, 1.0));
    const camY = Math.sin(p * Math.PI) * 0.22 - my * 0.18;
    const camX = mx * 0.24;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, camX, 0.06);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, camY, 0.06);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, camZ, 0.06);
    state.camera.lookAt(0, 0, 0);

    // 2. Rotación y levitación contenida del núcleo
    if (rootGroup.current) {
      const targetRotY = idleTime.current * 0.22 + p * Math.PI * 2.4 + mx * 0.4;
      const targetRotX = 0.36 + Math.sin(idleTime.current * 0.5) * 0.08 + p * 0.42 - my * 0.25;
      rootGroup.current.rotation.y = THREE.MathUtils.lerp(rootGroup.current.rotation.y, targetRotY, 0.08);
      rootGroup.current.rotation.x = THREE.MathUtils.lerp(rootGroup.current.rotation.x, targetRotX, 0.08);
      rootGroup.current.position.y = Math.sin(idleTime.current * 1.1) * 0.06;
    }

    // 3. Fase 1 -> 4: Malla CAD Wireframe
    if (cadEdgesMatRef.current) {
      cadEdgesMatRef.current.opacity = THREE.MathUtils.lerp(0.85, 0.28, THREE.MathUtils.smoothstep(p, 0.2, 0.65));
    }
    if (bracketsMatRef.current) {
      bracketsMatRef.current.opacity = THREE.MathUtils.lerp(0.92, 0.35, THREE.MathUtils.smoothstep(p, 0.25, 0.7));
    }
    if (wireframeGroup.current) {
      wireframeGroup.current.scale.setScalar(THREE.MathUtils.lerp(1.0, 1.06, THREE.MathUtils.smoothstep(p, 0.5, 0.9)));
    }

    // 4. Núcleo central (logo 3D Soneium): empieza pequeño en wireframe (0.15) y crece hasta 1.0 solidificándose y encendiendo su brillo interior
    const coreScale = THREE.MathUtils.lerp(0.15, 1.0, THREE.MathUtils.smoothstep(p, 0.05, 0.92));
    const coreSolid = THREE.MathUtils.smoothstep(p, 0.18, 0.68);
    if (coreGroup.current) {
      coreGroup.current.scale.setScalar(coreScale);
      coreGroup.current.rotation.y = -idleTime.current * 0.32 + p * 1.4;
      coreGroup.current.rotation.x = Math.sin(idleTime.current * 0.45) * 0.12;
    }
    if (coreWireMatRef.current) {
      coreWireMatRef.current.opacity = THREE.MathUtils.lerp(0.85, 0.18, coreSolid);
    }
    if (coreSolidMatRef.current) {
      coreSolidMatRef.current.opacity = THREE.MathUtils.lerp(0.0, 0.92, coreSolid);
      coreSolidMatRef.current.emissiveIntensity = THREE.MathUtils.lerp(0.3, 1.45, THREE.MathUtils.smoothstep(p, 0.35, 0.95));
    }

    // 5. Fase 2 (20% - 55%): Convergencia de partículas IPFS hacia el núcleo
    const converge = THREE.MathUtils.smoothstep(p, 0.15, 0.52);
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position;
      const arr = posAttr.array;
      const { count, startPos, targetPos } = particleData;
      for (let i = 0; i < count * 3; i++) {
        arr[i] = THREE.MathUtils.lerp(startPos[i], targetPos[i], converge);
      }
      posAttr.needsUpdate = true;
      particlesRef.current.rotation.y = idleTime.current * 0.18 + p * 1.5;
    }
    if (particlesMatRef.current) {
      const pAlpha = THREE.MathUtils.smoothstep(p, 0.08, 0.3) * (1 - THREE.MathUtils.smoothstep(p, 0.72, 0.95) * 0.45);
      particlesMatRef.current.opacity = Math.max(0.2, pAlpha);
    }

    // 6. Fase 3 (48% - 75%): Activación del escudo criptográfico ERC-1155 / ERC-2981
    const shieldBuild = THREE.MathUtils.smoothstep(p, 0.44, 0.72);
    if (shieldGroup.current) {
      shieldGroup.current.scale.setScalar(THREE.MathUtils.lerp(0.65, 1.0, shieldBuild));
      shieldGroup.current.rotation.y = -idleTime.current * 0.28;
      shieldGroup.current.rotation.z = idleTime.current * 0.15;
    }
    if (shieldMeshMatRef.current) {
      shieldMeshMatRef.current.opacity = shieldBuild * 0.32;
    }
    if (ring1MatRef.current) {
      ring1MatRef.current.opacity = shieldBuild * 0.88;
    }
    if (ring2MatRef.current) {
      ring2MatRef.current.opacity = shieldBuild * 0.75;
    }

    // 7. Fase 4 (75% - 100%): Pulso lumínico cinematográfico final
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(2.2, 5.0, THREE.MathUtils.smoothstep(p, 0.65, 1.0));
    }
  });

  return (
    <group ref={rootGroup}>
      {/* Capa 1: Malla CAD Técnica Wireframe */}
      <group ref={wireframeGroup}>
        <lineSegments geometry={cadBoxEdges}>
          <lineBasicMaterial ref={cadEdgesMatRef} color="#00F0FF" transparent opacity={0.85} />
        </lineSegments>

        <lineSegments geometry={innerCadEdges} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
          <lineBasicMaterial ref={bracketsMatRef} color="#8B5CF6" transparent opacity={0.9} />
        </lineSegments>

        {/* Ejes de calibración geométrica */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.005, 0.005, 2.75, 8]} />
          <meshBasicMaterial color="#2563EB" transparent opacity={0.45} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.005, 0.005, 2.75, 8]} />
          <meshBasicMaterial color="#00F0FF" transparent opacity={0.45} />
        </mesh>
      </group>

      {/* Capa 2: Núcleo Central — Logo Oficial 3D Extruido de Soneium */}
      <group ref={coreGroup} scale={0.15}>
        {/* Caras sólidas PBR translúcidas/emisivas en azul eléctrico, cian y acento violeta */}
        <mesh geometry={soneiumCoreGeo}>
          <meshPhysicalMaterial
            ref={coreSolidMatRef}
            color="#2563EB"
            emissive="#00F0FF"
            emissiveIntensity={0.45}
            roughness={0.18}
            metalness={0.62}
            clearcoat={0.85}
            clearcoatRoughness={0.15}
            transmission={0.15}
            transparent
            opacity={0}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Malla wireframe inicial del símbolo Soneium */}
        <mesh geometry={soneiumCoreGeo} scale={1.01}>
          <meshBasicMaterial ref={coreWireMatRef} color="#8B5CF6" wireframe transparent opacity={0.85} />
        </mesh>
      </group>

      {/* Capa 3: Partículas IPFS */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleData.count}
            array={particleData.currentPos}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={particleData.count}
            array={particleData.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          ref={particlesMatRef}
          size={isMobile ? 0.06 : 0.05}
          vertexColors
          transparent
          opacity={0.75}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Capa 4: Escudo Criptográfico Soneium (ERC-1155 + ERC-2981) */}
      <group ref={shieldGroup} scale={0.65}>
        <mesh>
          <icosahedronGeometry args={[1.58, 1]} />
          <meshBasicMaterial ref={shieldMeshMatRef} color="#8B5CF6" wireframe transparent opacity={0} />
        </mesh>

        {shieldNodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshBasicMaterial color={idx % 2 === 0 ? "#00F0FF" : "#d946ef"} transparent opacity={0.75} />
          </mesh>
        ))}

        <mesh rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.82, 0.013, 12, 96]} />
          <meshBasicMaterial ref={ring1MatRef} color="#00F0FF" transparent opacity={0} />
        </mesh>
        <mesh rotation={[-Math.PI / 3.2, -0.4, 0.5]}>
          <torusGeometry args={[1.96, 0.011, 12, 96]} />
          <meshBasicMaterial ref={ring2MatRef} color="#8B5CF6" transparent opacity={0} />
        </mesh>
      </group>

      <pointLight ref={rimLightRef} position={[2.5, 2.2, 2.8]} intensity={2.4} color="#00F0FF" distance={10} />
    </group>
  );
}

export default function PreviewScrollScene3D({ progressRef }) {
  const mouseRef = useRef({ x: 0, y: 0 });
  const [contextLost, setContextLost] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);

  const isMobile = useMemo(() => {
    if (typeof window === "undefined") return false;
    return (
      window.innerWidth < 768 ||
      (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches)
    );
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const onMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [isMobile]);

  useEffect(() => {
    const onVis = () => setIsPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (contextLost) {
    return (
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.22),transparent_70%)]" />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="hero-canvas-wrapper pointer-events-none absolute inset-0 z-0 select-none"
      style={{ pointerEvents: "none", touchAction: "pan-y" }}
    >
      <Canvas
        events={NOOP_EVENTS}
        frameloop={isPageVisible ? "always" : "never"}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 6.7], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none", touchAction: "pan-y" }}
        onCreated={({ gl }) => {
          gl.domElement.style.pointerEvents = "none";
          gl.domElement.style.touchAction = "pan-y";
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          gl.domElement.addEventListener("webglcontextrestored", () => setContextLost(false));
        }}
      >
        <ambientLight intensity={0.45} color="#0f172a" />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#00F0FF" />
        <directionalLight position={[-5, -3, 2]} intensity={1.6} color="#8B5CF6" />
        <pointLight position={[0, -3.5, 3]} intensity={2.2} color="#2563EB" distance={12} />

        <BlockMakerScrollCore progressRef={progressRef} mouseRef={mouseRef} isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
