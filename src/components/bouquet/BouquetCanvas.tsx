import { useCallback, useEffect, useState } from "react";
import { AdaptiveDpr, ContactShadows, Environment, Float, Lightformer, OrbitControls, Sparkles } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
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
      <Float floatIntensity={0.08} floatingRange={[-0.04, 0.04]} rotationIntensity={0.03} speed={0.85}>
        {scene}
      </Float>
      <Sparkles color="#f3dfb2" count={26} opacity={0.5} scale={[4.4, 4.2, 2.5]} size={1.9} speed={0.2} />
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
  const [webglAvailable, setWebglAvailable] = useState(true);
  const reducedMotion = useReducedMotion();

  const showFallback = useCallback(() => setWebglAvailable(false), []);

  useEffect(() => {
    if (selectedFlower && selectedFlower in flowerAngles) {
      setRotation(flowerAngles[selectedFlower]);
    }
  }, [selectedFlower]);

  function resetView() {
    setRotation(0);
    setResetKey((current) => current + 1);
  }

  return (
    <figure className="bouquet-figure">
      <div className="bouquet-visual">
        <Canvas
          aria-label="Interactive three-dimensional bouquet of four flowers"
          camera={{ fov: 38, position: [0, 0.1, 6.2] }}
          dpr={[1, 1.5]}
          fallback={<BouquetFallback onFallback={showFallback} selectedFlower={selectedFlower} />}
          frameloop={isVisible ? (reducedMotion ? "demand" : "always") : "never"}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <ambientLight intensity={0.95} />
          <directionalLight color="#fff4e8" intensity={2.2} position={[-3, 5, 5]} />
          <pointLight color="#d99aa9" intensity={2.4} position={[3.2, 1.4, 2.6]} />
          <pointLight color="#d8b77a" intensity={1.8} position={[-2.8, -0.6, 2.4]} />
          <Environment resolution={128} frames={1}>
            <Lightformer color="#fff4e8" form="circle" intensity={1.8} position={[0, 4, 4]} scale={4} />
            <Lightformer color="#d8b77a" form="ring" intensity={1.2} position={[-4, 1, 2]} scale={3} />
            <Lightformer color="#d99aa9" form="circle" intensity={1.1} position={[4, 0, -2]} scale={4} />
          </Environment>
          <BouquetModel animate={!reducedMotion} rotation={rotation} selectedFlower={selectedFlower} />
          <ContactShadows blur={2.4} color="#160914" far={3} opacity={0.42} position={[0, -1.62, 0]} scale={4.2} />
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            key={resetKey}
            makeDefault
            maxPolarAngle={Math.PI / 2 + 0.45}
            minPolarAngle={Math.PI / 2 - 0.45}
            target={[0, -0.1, 0]}
          />
          <AdaptiveDpr pixelated />
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.28} luminanceThreshold={0.86} mipmapBlur />
            <Vignette darkness={0.22} eskil={false} offset={0.25} />
          </EffectComposer>
        </Canvas>
      </div>
      {webglAvailable && (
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
      )}
      <figcaption className="bouquet-caption">
        {webglAvailable
          ? "Drag or use the controls to turn your bouquet. Each bloom carries a little wish."
          : "A still bouquet of rose, gerbera, tulip, and sunflower. Each bloom carries a little wish."}
      </figcaption>
    </figure>
  );
}
