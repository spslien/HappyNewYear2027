import { useEffect, useState } from "react";
import { Float, OrbitControls, Sparkles } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { RotateCcw, RotateCw, RefreshCw } from "lucide-react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BouquetFallback } from "./BouquetFallback";
import { BouquetScene } from "./BouquetScene";

const flowerAngles: Record<string, number> = {
  gerbera: 0.36,
  tulip: 0.04,
  sunflower: -0.36,
  rose: -0.04,
};

function canCreateWebGLContext(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function BouquetModel({
  animate,
  rotation,
  selectedFlower,
}: {
  animate: boolean;
  rotation: number;
  selectedFlower?: string | null;
}) {
  const scene = <BouquetScene animate={animate} rotation={rotation} selectedFlower={selectedFlower} />;

  return animate ? (
    <>
      <Float floatIntensity={0.07} floatingRange={[-0.035, 0.035]} rotationIntensity={0.025} speed={0.8}>
        {scene}
      </Float>
      <Sparkles color="#f3dfb2" count={18} opacity={0.55} scale={[4.2, 4, 2.2]} size={2} speed={0.18} />
    </>
  ) : (
    scene
  );
}

interface BouquetCanvasProps {
  isVisible: boolean;
  selectedFlower?: string | null;
}

export function BouquetCanvas({ isVisible, selectedFlower = null }: BouquetCanvasProps) {
  const [rotation, setRotation] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [webglAvailable, setWebglAvailable] = useState(() => canCreateWebGLContext());
  const [contextLost, setContextLost] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (selectedFlower && selectedFlower in flowerAngles) {
      setRotation(flowerAngles[selectedFlower]);
    }
  }, [selectedFlower]);

  function resetView() {
    setRotation(0);
    setResetKey((current) => current + 1);
  }

  function retryWebGL() {
    setContextLost(false);
    setWebglAvailable(canCreateWebGLContext());
    setResetKey((current) => current + 1);
  }

  const showInteractive = webglAvailable && !contextLost;

  return (
    <figure className="bouquet-figure">
      <div className="bouquet-visual">
        {showInteractive ? (
          <Canvas
            aria-label="Interactive three-dimensional bouquet of four flowers"
            camera={{ fov: 38, position: [0, 0.1, 6.2] }}
            dpr={[1, 1.5]}
            frameloop={isVisible ? (reducedMotion ? "demand" : "always") : "never"}
            gl={{
              alpha: true,
              antialias: true,
              powerPreference: "default",
              stencil: false,
            }}
            onCreated={({ gl }) => {
              const handleContextLost = (event: Event) => {
                event.preventDefault();
                setContextLost(true);
              };
              const handleContextRestored = () => {
                setContextLost(false);
              };
              gl.domElement.addEventListener("webglcontextlost", handleContextLost);
              gl.domElement.addEventListener("webglcontextrestored", handleContextRestored);
            }}
          >
            <ambientLight color="#fff4ea" intensity={1.45} />
            <hemisphereLight args={["#fff8f0", "#681f3d", 0.95]} />
            <directionalLight color="#fff6ec" intensity={1.9} position={[-2.8, 4.5, 5.2]} />
            <directionalLight color="#f4dce3" intensity={0.85} position={[3.2, 1.5, 3]} />
            <pointLight color="#d8b77a" intensity={2.0} position={[-2.6, -0.4, 2.8]} />
            <BouquetModel animate={!reducedMotion} rotation={rotation} selectedFlower={selectedFlower} />
            <OrbitControls
              enablePan={false}
              enableZoom={false}
              key={resetKey}
              makeDefault
              maxPolarAngle={Math.PI / 2 + 0.42}
              minPolarAngle={Math.PI / 2 - 0.42}
              target={[0, -0.1, 0]}
            />
          </Canvas>
        ) : (
          <BouquetFallback selectedFlower={selectedFlower} />
        )}
      </div>
      {showInteractive ? (
        <div aria-label="Bouquet controls" className="bouquet-controls" role="group">
          <button
            aria-label="Turn bouquet left"
            className="bouquet-control"
            onClick={() => setRotation((current) => current - Math.PI / 8)}
            type="button"
          >
            <RotateCcw aria-hidden="true" size={14} />
            <span>Turn left</span>
          </button>
          <button className="bouquet-control" onClick={resetView} type="button">
            <RefreshCw aria-hidden="true" size={14} />
            <span>Reset view</span>
          </button>
          <button
            aria-label="Turn bouquet right"
            className="bouquet-control"
            onClick={() => setRotation((current) => current + Math.PI / 8)}
            type="button"
          >
            <RotateCw aria-hidden="true" size={14} />
            <span>Turn right</span>
          </button>
        </div>
      ) : (
        <div className="bouquet-controls">
          <button className="bouquet-control" onClick={retryWebGL} type="button">
            <RefreshCw aria-hidden="true" size={14} />
            <span>Try 3D view</span>
          </button>
        </div>
      )}
      <figcaption className="bouquet-caption">
        {showInteractive
          ? "Drag or use the controls to turn your bouquet. Each bloom carries a little wish."
          : "A still bouquet of rose, gerbera, tulip, and sunflower. Each bloom carries a little wish."}
      </figcaption>
    </figure>
  );
}
