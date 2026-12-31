import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  BabysBreathCluster,
  ConnectingStem,
  FillerBlossom,
  FlowerHead,
  LavenderSprig,
  Leaf,
} from "./flowers";

interface BouquetSceneProps {
  animate?: boolean;
  rotation?: number;
  selectedFlower?: string | null;
}

const stemOrigin: [number, number, number] = [0, -0.78, 0];
const gerberaPos: [number, number, number] = [-0.62, 0.3, 0.1];
const tulipPos: [number, number, number] = [-0.08, 0.78, -0.02];
const sunflowerPos: [number, number, number] = [0.6, 0.34, 0.06];
const rosePos: [number, number, number] = [0.06, 0.12, 0.3];

/** Korean-style florist wrapping sheet with crisp champagne-gold border trim */
function WrapperSheet({
  position,
  rotation,
  width = 0.76,
  height = 1.65,
  color = "#fff5ee",
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  width?: number;
  height?: number;
  color?: string;
}) {
  const trim = 0.036;
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[width, height, 0.014]} />
        <meshStandardMaterial color={color} roughness={0.78} />
      </mesh>
      {/* Top gold border */}
      <mesh position={[0, height / 2 - trim / 2, 0.002]}>
        <boxGeometry args={[width + 0.004, trim, 0.018]} />
        <meshStandardMaterial color="#d8b77a" metalness={0.42} roughness={0.32} />
      </mesh>
      {/* Left gold border */}
      <mesh position={[-width / 2 + trim / 2, 0, 0.002]}>
        <boxGeometry args={[trim, height, 0.018]} />
        <meshStandardMaterial color="#d8b77a" metalness={0.42} roughness={0.32} />
      </mesh>
      {/* Right gold border */}
      <mesh position={[width / 2 - trim / 2, 0, 0.002]}>
        <boxGeometry args={[trim, height, 0.018]} />
        <meshStandardMaterial color="#d8b77a" metalness={0.42} roughness={0.32} />
      </mesh>
    </group>
  );
}

const FAN_SHEETS: {
  pos: [number, number, number];
  rot: [number, number, number];
  w: number;
  h: number;
  color: string;
}[] = [
  { pos: [-0.84, 0.06, -0.34], rot: [-0.08, 0.18, 0.88], w: 0.72, h: 1.56, color: "#fae9e2" },
  { pos: [-0.6, 0.34, -0.39], rot: [-0.1, 0.12, 0.56], w: 0.74, h: 1.66, color: "#fff6f0" },
  { pos: [-0.28, 0.5, -0.44], rot: [-0.1, 0.06, 0.24], w: 0.74, h: 1.72, color: "#f9ebe5" },
  { pos: [0.02, 0.54, -0.47], rot: [-0.1, 0, -0.02], w: 0.78, h: 1.76, color: "#fff8f2" },
  { pos: [0.32, 0.48, -0.43], rot: [-0.1, -0.06, -0.26], w: 0.74, h: 1.7, color: "#f9ebe5" },
  { pos: [0.62, 0.32, -0.38], rot: [-0.1, -0.12, -0.58], w: 0.74, h: 1.64, color: "#fff6f0" },
  { pos: [0.84, 0.04, -0.33], rot: [-0.08, -0.18, -0.88], w: 0.72, h: 1.54, color: "#fae9e2" },
];

export function BouquetScene({ animate = true, rotation = 0, selectedFlower = null }: BouquetSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { invalidate } = useThree();

  useEffect(() => {
    const group = groupRef.current;
    if (group && !animate) {
      group.rotation.y = rotation;
    }
    invalidate();
  }, [animate, invalidate, rotation]);

  useFrame((_state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    if (!animate) {
      group.rotation.y = rotation;
      return;
    }
    const next = THREE.MathUtils.lerp(group.rotation.y, rotation, Math.min(1, delta * 7));
    group.rotation.y = next;
  });

  return (
    <group dispose={null} position={[0, -0.08, 0]} ref={groupRef} scale={0.82}>
      {/* Korean-style pleated fan wrapping paper with champagne-gold trims */}
      {FAN_SHEETS.map((sheet, index) => (
        <WrapperSheet
          color={sheet.color}
          height={sheet.h}
          key={index}
          position={sheet.pos}
          rotation={sheet.rot}
          width={sheet.w}
        />
      ))}

      {/* Stems converging neatly into the ribbon waist inside the wrapping cone */}
      <ConnectingStem from={stemOrigin} to={gerberaPos} />
      <ConnectingStem from={stemOrigin} to={[tulipPos[0], tulipPos[1] - 0.22, tulipPos[2]]} />
      <ConnectingStem from={stemOrigin} to={sunflowerPos} />
      <ConnectingStem from={stemOrigin} to={rosePos} />

      {/* Rich layered deep-green foliage framing the outer dome like the reference photo */}
      <Leaf animate={animate} position={[-0.78, 0.04, -0.08]} rotation={[0.08, -0.15, 1.02]} scale={[0.16, 0.44, 0.03]} />
      <Leaf animate={animate} position={[0.78, 0.08, -0.08]} rotation={[0.08, 0.15, -1.0]} scale={[0.16, 0.44, 0.03]} />
      <Leaf animate={animate} position={[-0.56, 0.62, -0.18]} rotation={[0.12, -0.12, 0.46]} scale={[0.14, 0.36, 0.03]} />
      <Leaf animate={animate} position={[0.56, 0.64, -0.18]} rotation={[0.12, 0.12, -0.46]} scale={[0.14, 0.36, 0.03]} />
      <Leaf animate={animate} position={[-0.18, 0.88, -0.22]} rotation={[0.18, 0, 0.14]} scale={[0.14, 0.4, 0.03]} />
      <Leaf animate={animate} position={[0.2, 0.86, -0.22]} rotation={[0.18, 0, -0.14]} scale={[0.14, 0.4, 0.03]} />
      <Leaf animate={animate} position={[-0.36, -0.08, 0.2]} rotation={[-0.12, 0, 0.62]} scale={[0.14, 0.32, 0.03]} />
      <Leaf animate={animate} position={[0.38, -0.08, 0.2]} rotation={[-0.12, 0, -0.62]} scale={[0.14, 0.32, 0.03]} />

      {/* Airy lavender sprigs adding vertical height & softness */}
      <LavenderSprig animate={animate} position={[-0.44, 0.54, -0.14]} rotation={[0.06, 0.1, 0.36]} scale={1.08} />
      <LavenderSprig animate={animate} position={[0.36, 0.58, -0.16]} rotation={[0.06, -0.1, -0.32]} scale={1.08} />
      <LavenderSprig animate={animate} position={[0.16, 0.7, -0.22]} rotation={[0.1, 0, -0.12]} scale={0.96} />
      <LavenderSprig animate={animate} position={[-0.78, 0.24, -0.1]} rotation={[0.04, 0.1, 0.68]} scale={0.92} />
      <LavenderSprig animate={animate} position={[0.78, 0.26, -0.1]} rotation={[0.04, -0.1, -0.68]} scale={0.92} />

      {/* Lush baby's breath clusters filling every gap between blooms */}
      <BabysBreathCluster animate={animate} position={[-0.36, 0.52, 0.1]} scale={1.08} />
      <BabysBreathCluster animate={animate} position={[0.34, 0.54, 0.08]} scale={1.06} />
      <BabysBreathCluster animate={animate} position={[-0.42, 0.0, 0.24]} scale={1.0} />
      <BabysBreathCluster animate={animate} position={[0.42, 0.0, 0.24]} scale={1.0} />
      <BabysBreathCluster animate={animate} position={[-0.14, -0.06, 0.3]} scale={0.9} />
      <BabysBreathCluster animate={animate} position={[0.24, -0.06, 0.3]} scale={0.9} />
      <BabysBreathCluster animate={animate} position={[-0.78, 0.48, -0.04]} scale={0.86} />
      <BabysBreathCluster animate={animate} position={[0.78, 0.52, -0.06]} scale={0.88} />
      <BabysBreathCluster animate={animate} position={[0.02, 0.42, -0.04]} scale={0.96} />
      <BabysBreathCluster animate={animate} position={[-0.24, 0.26, 0.24]} scale={0.85} />
      <BabysBreathCluster animate={animate} position={[0.32, 0.26, 0.22]} scale={0.85} />

      {/* White daisy/chamomile & soft blush filler blossoms matching the photo's dense dome */}
      <FillerBlossom color="#fff8f0" position={[-0.34, 0.16, 0.28]} rotation={[-0.1, -0.2, 0.1]} scale={1.12} />
      <FillerBlossom color="#fff8f0" position={[0.36, 0.14, 0.28]} rotation={[-0.1, 0.2, -0.12]} scale={1.12} />
      <FillerBlossom color="#fff8f0" position={[-0.18, 0.44, 0.14]} rotation={[-0.12, -0.1, 0.15]} scale={1.05} />
      <FillerBlossom color="#fff8f0" position={[0.24, 0.46, 0.12]} rotation={[-0.12, 0.1, -0.12]} scale={1.04} />
      <FillerBlossom color="#f4dce3" position={[-0.5, 0.54, 0.06]} rotation={[-0.12, -0.18, 0.22]} scale={0.98} />
      <FillerBlossom color="#f4dce3" position={[0.48, 0.56, 0.04]} rotation={[-0.12, 0.18, -0.2]} scale={0.98} />
      <FillerBlossom color="#fff8f0" position={[-0.08, -0.08, 0.36]} rotation={[-0.18, -0.08, 0.1]} scale={0.96} />
      <FillerBlossom color="#fff8f0" position={[0.2, -0.08, 0.36]} rotation={[-0.18, 0.1, -0.1]} scale={0.94} />
      <FillerBlossom color="#d99aa9" position={[-0.46, -0.08, 0.26]} rotation={[-0.16, -0.18, 0.14]} scale={0.92} />
      <FillerBlossom color="#d99aa9" position={[0.5, -0.06, 0.24]} rotation={[-0.16, 0.18, -0.14]} scale={0.92} />

      {/* Four signature blooms (featured prominently inside the dense dome) */}
      <FlowerHead
        highlighted={selectedFlower === "gerbera"}
        kind="gerbera"
        position={gerberaPos}
        rotation={[-0.08, -0.2, 0.08]}
      />
      <FlowerHead
        highlighted={selectedFlower === "tulip"}
        kind="tulip"
        position={tulipPos}
        rotation={[-0.06, 0.04, 0.04]}
      />
      <FlowerHead
        highlighted={selectedFlower === "sunflower"}
        kind="sunflower"
        position={sunflowerPos}
        rotation={[-0.08, 0.2, -0.08]}
      />
      <FlowerHead
        highlighted={selectedFlower === "rose"}
        kind="rose"
        position={rosePos}
        rotation={[-0.06, 0.04, 0]}
      />

      {/* Side blush roses inspired by the lush pink florist bouquet */}
      <group scale={0.7}>
        <FlowerHead kind="rose" position={[-0.68, -0.04, 0.28]} rotation={[-0.08, -0.24, 0.14]} />
        <FlowerHead kind="rose" position={[0.68, -0.02, 0.26]} rotation={[-0.08, 0.24, -0.14]} />
        <FlowerHead kind="rose" position={[-0.42, 0.56, 0.02]} rotation={[-0.1, -0.18, 0.08]} />
        <FlowerHead kind="rose" position={[0.42, 0.58, 0.0]} rotation={[-0.1, 0.18, -0.08]} />
      </group>

      {/* Lower front folded wrapping cone & ruffled white tissue collar */}
      <mesh position={[0, -0.86, -0.04]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.78, 1.24, 10, 1, true]} />
        <meshStandardMaterial color="#f9ebe5" roughness={0.82} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.34, 0.12]} rotation={[Math.PI, 0, 0]} scale={[1.05, 0.56, 0.65]}>
        <coneGeometry args={[0.84, 0.68, 14, 1, true]} />
        <meshStandardMaterial color="#ffffff" opacity={0.92} roughness={0.92} side={THREE.DoubleSide} transparent />
      </mesh>
      {/* Front side wrap folds with gold trim */}
      <WrapperSheet color="#fff6f0" height={0.95} position={[-0.48, -0.66, 0.16]} rotation={[-0.14, 0.34, 0.52]} width={0.62} />
      <WrapperSheet color="#fff6f0" height={0.95} position={[0.48, -0.66, 0.16]} rotation={[-0.14, -0.34, -0.52]} width={0.62} />

      {/* Satin champagne-gold ribbon collar wrapped snugly around the waist */}
      <group position={[0, -0.96, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.38, 0.044, 10, 32]} />
          <meshStandardMaterial color="#d8b77a" metalness={0.38} roughness={0.3} />
        </mesh>
        <mesh position={[-0.15, 0.02, 0.38]} rotation={[0.15, -0.25, 0.38]} scale={[1.15, 0.68, 0.6]}>
          <torusGeometry args={[0.135, 0.034, 8, 22]} />
          <meshStandardMaterial color="#d8b77a" metalness={0.38} roughness={0.3} />
        </mesh>
        <mesh position={[0.15, 0.02, 0.38]} rotation={[0.15, 0.25, -0.38]} scale={[1.15, 0.68, 0.6]}>
          <torusGeometry args={[0.135, 0.034, 8, 22]} />
          <meshStandardMaterial color="#d8b77a" metalness={0.38} roughness={0.3} />
        </mesh>
        <mesh position={[-0.11, -0.2, 0.32]} rotation={[0.26, 0, 0.26]}>
          <boxGeometry args={[0.06, 0.4, 0.015]} />
          <meshStandardMaterial color="#d8b77a" metalness={0.36} roughness={0.32} />
        </mesh>
        <mesh position={[0.11, -0.2, 0.32]} rotation={[0.26, 0, -0.26]}>
          <boxGeometry args={[0.06, 0.4, 0.015]} />
          <meshStandardMaterial color="#d8b77a" metalness={0.36} roughness={0.32} />
        </mesh>
        <mesh position={[0, 0.01, 0.42]} scale={[0.088, 0.078, 0.052]}>
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color="#681f3d" roughness={0.42} />
        </mesh>
      </group>
    </group>
  );
}
