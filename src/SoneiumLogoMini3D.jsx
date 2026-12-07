import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Color } from "three";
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

function MiniRotatingSoneiumMesh({ sweepKey = 0 }) {
  const meshRef = useRef();
  const matRef = useRef();
  const keyLightRef = useRef();
  const rimLightRef = useRef();
  const sweepStartRef = useRef(-999);
  const lastKeyRef = useRef(sweepKey);
  const [geometry, setGeometry] = useState(() => cachedSoneiumGeometry);

  const colors = useMemo(
    () => ({
      white: new Color("#ffffff"),
      violet: new Color("#a855f7"),
      cyan: new Color("#38bdf8"),
      aqua: new Color("#2dd4bf"),
      tempColor: new Color(),
      tempEmissive: new Color(),
    }),
    []
  );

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
    const now = state.clock.elapsedTime;

    if (sweepKey !== lastKeyRef.current) {
      lastKeyRef.current = sweepKey;
      if (sweepKey > 0) {
        sweepStartRef.current = now;
      }
    }

    meshRef.current.rotation.y += delta * 1.1;
    meshRef.current.rotation.x = 0.18 + Math.sin(now * 0.9) * 0.1;

    if (!matRef.current) return;

    // Secuencia sincronizada tras el llenado de "Maker" (llega al logo a ~0.95s del barrido)
    const elapsed = now - sweepStartRef.current;
    let colorMix = 0;
    let hueProgress = 0;

    if (elapsed >= 0.92 && elapsed <= 2.08) {
      if (elapsed < 1.24) {
        colorMix = (elapsed - 0.92) / 0.32;
      } else if (elapsed < 1.52) {
        colorMix = 1;
      } else {
        colorMix = 1 - (elapsed - 1.52) / 0.56;
      }
      colorMix = Math.max(0, Math.min(1, colorMix));
      hueProgress = Math.max(0, Math.min(1, (elapsed - 0.92) / 0.68));
    }

    // Color del barrido: violeta -> celeste -> aqua, luego vuelve suave a blanco #FFFFFF
    if (hueProgress < 0.5) {
      colors.tempColor.lerpColors(colors.violet, colors.cyan, hueProgress * 2);
    } else {
      colors.tempColor.lerpColors(colors.cyan, colors.aqua, (hueProgress - 0.5) * 2);
    }

    matRef.current.color.lerpColors(colors.white, colors.tempColor, colorMix);
    colors.tempEmissive.lerpColors(colors.white, colors.tempColor, colorMix);
    matRef.current.emissive.copy(colors.tempEmissive);
    matRef.current.emissiveIntensity = 0.42 + colorMix * 0.38;

    if (keyLightRef.current) {
      keyLightRef.current.color.lerpColors(colors.white, colors.cyan, colorMix);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerpColors(colors.white, colors.violet, colorMix);
    }
  });

  if (!geometry) return null;

  return (
    <>
      <ambientLight intensity={1.05} color="#ffffff" />
      <directionalLight ref={keyLightRef} position={[4, 5, 5]} intensity={1.8} color="#ffffff" />
      <directionalLight ref={rimLightRef} position={[-4, -3, 3]} intensity={1.1} color="#ffffff" />
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial
          ref={matRef}
          color="#ffffff"
          roughness={0.26}
          metalness={0.32}
          emissive="#ffffff"
          emissiveIntensity={0.42}
        />
      </mesh>
    </>
  );
}

/**
 * Miniatura 3D del logo oficial de Soneium en blanco base, sincronizada con el barrido de "BlockMaker".
 */
export default function SoneiumLogoMini3D({ className = "", sweepKey = 0 }) {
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
        <MiniRotatingSoneiumMesh sweepKey={sweepKey} />
      </Canvas>
    </span>
  );
}
