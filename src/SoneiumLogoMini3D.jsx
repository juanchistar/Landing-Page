import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";

let cachedSoneiumGeometry = null;
let pendingLoadPromise = null;

function getOrLoadSoneiumGeometry() {
  if (cachedSoneiumGeometry) return Promise.resolve(cachedSoneiumGeometry);
  if (pendingLoadPromise) return pendingLoadPromise;

  pendingLoadPromise = (async () => {
    try {
      const response = await fetch("/models/soneium-logo.stl");
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} al cargar /models/soneium-logo.stl`);
      }
      const buffer = await response.arrayBuffer();
      const loader = new STLLoader();
      const geom = loader.parse(buffer);
      geom.computeVertexNormals();
      geom.center();

      geom.computeBoundingBox();
      if (geom.boundingBox) {
        const sizeX = geom.boundingBox.max.x - geom.boundingBox.min.x;
        const sizeY = geom.boundingBox.max.y - geom.boundingBox.min.y;
        const sizeZ = geom.boundingBox.max.z - geom.boundingBox.min.z;
        const maxDim = Math.max(sizeX, sizeY, sizeZ);
        if (maxDim > 0) {
          const targetScale = 2.5 / maxDim;
          geom.scale(targetScale, targetScale, targetScale);
        }
      }

      cachedSoneiumGeometry = geom;
      return cachedSoneiumGeometry;
    } finally {
      pendingLoadPromise = null;
    }
  })();

  return pendingLoadPromise;
}

function MiniRotatingSoneiumMesh() {
  const meshRef = useRef();
  const [geometry, setGeometry] = useState(() => cachedSoneiumGeometry);

  useEffect(() => {
    let mounted = true;
    if (!geometry) {
      getOrLoadSoneiumGeometry()
        .then((geom) => {
          if (mounted) setGeometry(geom);
        })
        .catch((err) => {
          console.warn("[SoneiumLogoMini3D] Error cargando STL:", err);
        });
    }
    return () => {
      mounted = false;
    };
  }, [geometry]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 1.1;
    meshRef.current.rotation.x = 0.18 + Math.sin(state.clock.elapsedTime * 0.9) * 0.1;
  });

  if (!geometry) return null;

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial
        color="#a5b4fc"
        roughness={0.2}
        metalness={0.82}
        emissive="#1e1b4b"
        emissiveIntensity={0.25}
      />
    </mesh>
  );
}

/**
 * Miniatura 3D del logo oficial de Soneium girando suavemente junto al wordmark BlockMaker.
 */
export default function SoneiumLogoMini3D({ className = "" }) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) return null;

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center select-none ${className}`}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.1], fov: 38 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            "webglcontextlost",
            (e) => {
              e.preventDefault();
              setContextLost(true);
            },
            { once: true }
          );
        }}
        style={{ width: "100%", height: "100%", pointerEvents: "none" }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 5, 5]} intensity={2.2} color="#38bdf8" />
        <directionalLight position={[-4, -3, 3]} intensity={1.5} color="#a855f7" />
        <pointLight position={[0, 2, 4]} intensity={1.2} color="#ffffff" />
        <MiniRotatingSoneiumMesh />
      </Canvas>
    </span>
  );
}
